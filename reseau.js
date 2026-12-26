/* Liaison entre les joueurs quand le jeu est hébergé hors de Claude (Vercel, par exemple).
   Chaque salon a un code secret, placé dans le lien d'invitation. Les messages passent par des
   relais MQTT publics et gratuits ; ils sont chiffrés (AES-GCM) avec une clé tirée du code. */
(() => {
if (window.claude?.use) return;
const RELAIS = window.RELAIS || ['wss://broker.emqx.io:8084/mqtt', 'wss://mqtt-dashboard.com:8884/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
const ALPHA = 'abcdefghjkmnpqrstuvwxyz23456789';
const code = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => ALPHA[x % 31]).join('');
const range = { lire(k) { try { return localStorage.getItem(k) } catch { return null } }, ecrire(k, v) { try { localStorage.setItem(k, v) } catch {} } };

/* Salon : l'adresse seule ouvre mon propre salon (j'en suis l'admin) ;
   le lien d'invitation ouvre celui d'un autre (je suis invité, sans aucun réglage) */
const duLien = /^#salon=([a-z0-9]{12})$/.exec(location.hash)?.[1];
let mien = range.lire('kcMien');
if (duLien && !mien) range.ecrire('kcSalon', ''); // ancien stockage : ce salon venait d'un lien
if (!duLien && !mien) { mien = range.lire('kcSalon') || code(12); range.ecrire('kcMien', mien) }
const salon = duLien || mien;
window.INVITE = salon !== mien;
window.SALON = salon.slice(0, 4).toUpperCase(); // repère à comparer entre joueurs

/* Une page restée ouverte se met à jour seule quand le site change, jamais pendant une partie */
let empreinte = null;
async function version() {
  try {
    const e = await Promise.all(['index.html', 'questions.js', 'phrases.js', 'reseau.js'].map(f => fetch(f, { method: 'HEAD', cache: 'no-store' }).then(r => r.ok ? r.headers.get('etag') : null)));
    if (e.some(x => !x)) return; const v = e.join();
    if (empreinte && empreinte != v && window.auRepos?.()) location.reload(); else empreinte ??= v;
  } catch {}
}
version(); setInterval(version, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) version() });
window.INVITATION = location.origin + location.pathname + '#salon=' + salon;
addEventListener('hashchange', () => location.reload());

const octets = s => new TextEncoder().encode(s);
async function ouvrirSalon() {
  if (!window.mqtt || !crypto.subtle) return null;
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', octets('sujet:' + salon)));
  const sujet = 'message-a-deux/' + [...h.slice(0, 16)].map(x => x.toString(16).padStart(2, '0')).join('');
  const cle = await crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', octets('cle:' + salon)), 'AES-GCM', false, ['encrypt', 'decrypt']);
  const peer = code(12), pairs = {}, ecouteurs = [], liaisons = [];
  let moi = {}, seq = 0, enLigne = false, prevu = 0, rappel = 0;
  const liste = () => [{ peer, isMe: true, sameTab: true, kind: 'viewer', guest: false, by: null, presence: moi, updatedAt: 0 }, ...Object.values(pairs).map(p => p.vue)];
  const avertir = () => ecouteurs.forEach(f => f({ peers: liste(), joined: [], left: [], updated: [] }));
  const clients = RELAIS.map(u => mqtt.connect(u, { clean: true, reconnectPeriod: 3000, connectTimeout: 8000, keepalive: 30 }));
  async function envoyer() {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const m = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cle, octets(JSON.stringify({ peer, s: ++seq, p: moi }))));
    const tout = new Uint8Array(12 + m.length); tout.set(iv); tout.set(m, 12);
    clients.forEach(c => { if (c.connected) c.publish(sujet, tout) });
  }
  const bientot = () => { // envoyé tout de suite, puis répété une fois au cas où un message se perd
    prevu ||= setTimeout(() => { prevu = 0; envoyer() }, 25);
    clearTimeout(rappel); rappel = setTimeout(envoyer, 450);
  };
  async function recevoir(brut) {
    let d; try { d = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: brut.slice(0, 12) }, cle, brut.slice(12)))) } catch { return }
    if (!d || typeof d.peer != 'string' || d.peer == peer || !d.p || typeof d.p != 'object') return;
    const a = pairs[d.peer]; if (a && !(d.s > a.s)) return;

    const txt = JSON.stringify(d.p), change = !a || a.txt != txt;
    pairs[d.peer] = { s: d.s, txt, vu: Date.now(), vue: change ? { peer: d.peer, isMe: false, sameTab: false, kind: 'viewer', guest: true, by: null, presence: Object.freeze(d.p), updatedAt: Date.now() } : a.vue };
    if (!a) bientot(); // un nouveau venu : se présenter à lui
    if (change) avertir();
  }
  const etat = () => { const e = clients.some(c => c.connected); if (e != enLigne) { enLigne = e; liaisons.forEach(f => f(e)) } };
  clients.forEach(c => {
    c.on('connect', () => c.subscribe(sujet, () => { etat(); envoyer() }));
    c.on('message', (_, brut) => recevoir(new Uint8Array(brut)));
    c.on('close', etat); c.on('error', () => {});
  });
  setInterval(() => {
    if (enLigne) envoyer();
    let parti = false; for (const k in pairs) if (Date.now() - pairs[k].vu > 10000) { delete pairs[k]; parti = true }
    if (parti) avertir();
  }, 2500);
  addEventListener('pageshow', () => bientot());
  document.addEventListener('visibilitychange', () => { if (!document.hidden) bientot() });
  return {
    peers: liste, connected: () => enLigne,
    async presence(p) { const m = { ...moi }; for (const k in p) if (p[k] == null) delete m[k]; else m[k] = p[k]; moi = JSON.parse(JSON.stringify(m)); bientot() },
    onPeers(f) { ecouteurs.push(f); setTimeout(avertir) },
    onConnection(f) { liaisons.push(f); setTimeout(() => f(enLigne)) },
  };
}

/* Questions ajoutées : gardées dans ce navigateur ; l'hôte les transmet pendant la partie */
function carnet() {
  let q = {}; try { q = JSON.parse(range.lire('kcQuestions')) || {} } catch {}
  const abonnes = [], dire = () => { range.ecrire('kcQuestions', JSON.stringify(q)); abonnes.forEach(f => f({ docs: Object.entries(q).map(([id, d]) => ({ id, data: () => d })) })) };
  const col = { limit: () => col, onSnapshot(f) { abonnes.push(f); setTimeout(dire) }, async add(d) { q[code(10)] = d; dire() } };
  return { collection: () => col, doc: c => ({ async delete() { delete q[c.split('/')[1]]; dire() } }) };
}
const promesses = {};
window.claude = { use: n => promesses[n] ??= n == 'room' ? ouvrirSalon() : Promise.resolve(n == 'db' ? carnet() : null) };
})();
