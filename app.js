'use strict';
const APP_VERSION = '1.2.2';

/* =========================================================
   Hilfsfunktionen
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const z2 = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${z2(d.getMonth() + 1)}-${z2(d.getDate())}`;
const today = () => iso(new Date());
const parseISO = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parseISO(s); d.setDate(d.getDate() + n); return iso(d); };
const daysBetween = (a, b) => Math.round((parseISO(b) - parseISO(a)) / 864e5);
const fmtDate = s => { if (!s) return '–'; const [y, m, d] = s.split('-'); return `${+d}.${+m}.${y}`; };
const nf2 = new Intl.NumberFormat('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const nf0 = new Intl.NumberFormat('de-CH', { maximumFractionDigits: 0 });
const chf = (n, dec = true) => 'CHF ' + (dec ? nf2 : nf0).format(Math.round((n || 0) * 100) / 100);
const kfmt = v => v >= 10000 ? Math.round(v / 1000) + 'k' : v >= 1000 ? (v / 1000).toFixed(1).replace('.', ',') + 'k' : String(Math.round(v));
const num = s => {
  const v = parseFloat(String(s ?? '').replace(/['’\s]/g, '').replace(',', '.'));
  return isFinite(v) ? v : NaN;
};
const round2 = n => Math.round(n * 100) / 100;

/* Datum aus «19.7.2017» oder «1.11.26» → ISO */
function parseDE(s) {
  const m = String(s || '').trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{2,4})$/);
  if (!m) return '';
  let y = +m[3]; if (y < 100) y += 2000;
  return `${y}-${z2(+m[2])}-${z2(+m[1])}`;
}
/* «CHF\t46'416» / «CHF (1'200.00)» → Zahl */
function parseMoney(s) {
  let t = String(s ?? '').replace(/CHF|\s|'|’/g, '');
  const neg = /^\(.*\)$/.test(t) || t.startsWith('-');
  t = t.replace(/[()\-]/g, '');
  const v = parseFloat(t);
  return isFinite(v) ? (neg ? -v : v) : NaN;
}

function parseCSV(text) {
  text = text.replace(/^\uFEFF/, '');
  const first = text.split(/\r?\n/)[0] || '';
  const delim = first.split(';').length > first.split(',').length ? ';' : ',';
  const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c;
    } else if (c === '"') q = true;
    else if (c === delim) { row.push(cur); cur = ''; }
    else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
    else if (c !== '\r') cur += c;
  }
  if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
  return rows;
}
const csvCell = v => { const s = String(v ?? ''); return /[";\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };

/* =========================================================
   Speicher (IndexedDB, Fallback localStorage)
   ========================================================= */
const DB = {
  db: null, fallback: false,
  open() {
    return new Promise(res => {
      try {
        const r = indexedDB.open('ferienbudget', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('kv');
        r.onsuccess = () => { this.db = r.result; res(); };
        r.onerror = () => { this.fallback = true; res(); };
      } catch { this.fallback = true; res(); }
    });
  },
  get(k) {
    if (this.fallback) return Promise.resolve(JSON.parse(localStorage.getItem('fb_' + k) || 'null'));
    return new Promise((res, rej) => {
      const q = this.db.transaction('kv').objectStore('kv').get(k);
      q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error);
    });
  },
  set(k, v) {
    if (this.fallback) { localStorage.setItem('fb_' + k, JSON.stringify(v)); return Promise.resolve(); }
    return new Promise((res, rej) => {
      const t = this.db.transaction('kv', 'readwrite');
      t.objectStore('kv').put(v, k); t.oncomplete = res; t.onerror = () => rej(t.error);
    });
  }
};

const DEFAULT_CATEGORIES = ['Unterkunft', 'Flug', 'Transfer', 'Verpflegung', 'Aktivitäten', 'Tauchen', 'Mietwagen / Wohnmobil', 'Trinkgelder', 'Gebühren / Visa', 'Versicherung', 'Einkäufe', 'Diverses'];
const DEFAULT_METHODS = ['Bar / TWINT', 'VISA Debit', 'VISA Claude', 'VISA Bea', 'Rechnung / Überweisung'];
/* Umbenannte Zahlungsarten (alt → neu); gilt auch für spätere Vorlage-Importe */
const METHOD_RENAMES = { 'Kreditkarte Claude': 'VISA Claude', 'Kreditkarte Bea': 'VISA Bea' };
const DEFAULT_CURRENCIES = ['EUR', 'USD', 'GBP', 'CAD', 'AUD', 'NZD', 'EGP', 'OMR', 'MVR', 'IDR', 'PHP', 'THB', 'JPY'];

function defaults() {
  return {
    schema: 1,
    settings: { categories: [...DEFAULT_CATEGORIES], methods: [...DEFAULT_METHODS], currencies: [...DEFAULT_CURRENCIES], rates: {}, lastBackup: null, theme: 'auto' },
    trips: [], entries: []
  };
}
function migrate(s) {
  const d = defaults();
  if (!s || typeof s !== 'object') return d;
  s.settings = { ...d.settings, ...(s.settings || {}) };
  s.trips = Array.isArray(s.trips) ? s.trips : [];
  s.entries = Array.isArray(s.entries) ? s.entries : [];
  return s;
}

let S = defaults();
let saveTimer;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => DB.set('state', S).catch(e => toast('Speichern fehlgeschlagen: ' + e.message)), 120);
}

/* =========================================================
   Berechnungen
   ========================================================= */
const tripById = id => S.trips.find(t => t.id === id);
const tripEntries = id => S.entries.filter(e => e.tripId === id);

function tripStats(t) {
  const es = tripEntries(t.id);
  let paid = 0, planned = 0, inc = 0, incPlanned = 0;
  for (const e of es) {
    if (e.type === 'eingang') { if (e.status === 'geplant') incPlanned += e.chf; else inc += e.chf; }
    else if (e.status === 'geplant') planned += e.chf; else paid += e.chf;
  }
  let legacy = false;
  if (!es.some(e => e.type === 'ausgabe') && t.legacyTotal > 0) { paid = t.legacyTotal; legacy = true; }
  const paidNet = paid - inc; // Eingänge (Anteile, Rückzahlungen) senken die Kosten wie in der Vorlage
  const cost = paidNet + planned;
  const days = t.start && t.end ? Math.max(daysBetween(t.start, t.end), 0) : 0;
  const p = t.persons || 0;
  const perPers = p ? cost / p : 0;
  const perDay = p && days ? perPers / days : 0;
  return { paid, paidNet, planned, inc, incPlanned, cost, days, persons: p, perPers, perDay, perWeek: perDay * 7, legacy, count: es.length, saldo: inc - paid };
}

function tripPhase(t) {
  const d = today();
  if (t.start && d < t.start) return 'upcoming';
  if (t.end && d > t.end) return 'past';
  return t.start ? 'live' : 'upcoming';
}
function focusTrip() {
  const live = S.trips.filter(t => tripPhase(t) === 'live');
  if (live.length) return live[0];
  const up = S.trips.filter(t => tripPhase(t) === 'upcoming').sort((a, b) => (a.start || '9').localeCompare(b.start || '9'));
  if (up.length) return up[0];
  return [...S.trips].sort((a, b) => (b.end || '').localeCompare(a.end || ''))[0] || null;
}
const sortedTrips = () => [...S.trips].sort((a, b) => (b.start || '').localeCompare(a.start || ''));

const catColor = c => { const i = S.settings.categories.indexOf(c); return i >= 0 && i < 8 ? `var(--c${i + 1})` : 'var(--c-other)'; };
const M_COLOR = { claude: '#7ed957', bea: '#6ec1ff', visa: '#ffd60a', bar: '#ff9f0a', rech: '#2ec4b6' }; // wie Farbbalken in der Liste
const methColor = m => { const k = methodKey(m); if (k) return M_COLOR[k]; const i = S.settings.methods.indexOf(m); return i >= 0 && i < 8 ? `var(--c${i + 1})` : 'var(--c-other)'; };

function groupSum(es, keyFn, emptyLabel) {
  const m = new Map();
  for (const e of es) { const k = keyFn(e) || emptyLabel; m.set(k, (m.get(k) || 0) + e.chf); }
  return [...m.entries()].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
}

const segById = (t, id) => (t?.segments || []).find(s => s.id === id);
function segStats(t) {
  const es = tripEntries(t.id), p = t.persons || 1;
  const mk = (id, name, start, end) => ({ id, name, start: start || '', end: end || '', cost: 0, paid: 0, planned: 0, inc: 0, count: 0 });
  const list = (t.segments || []).map(s => mk(s.id, s.name, s.start, s.end));
  const none = mk('-', 'Ohne Abschnitt');
  for (const e of es) {
    const x = list.find(s => s.id === e.segId) || none;
    x.count++;
    if (e.type === 'eingang') { if (e.status !== 'geplant') { x.inc += e.chf; x.cost -= e.chf; x.paid -= e.chf; } continue; }
    x.cost += e.chf; if (e.status === 'geplant') x.planned += e.chf; else x.paid += e.chf;
  }
  if (none.count && list.length) list.push(none);
  list.forEach(x => { x.days = x.start && x.end ? Math.max(daysBetween(x.start, x.end), 0) : 0; x.perDay = x.days ? x.cost / p / x.days : 0; });
  return list;
}

/* Drei Arten: bezahlt; gebucht = offen, aber fest gebucht (status 'geplant'); geplant = weder gebucht noch bezahlt (status 'geplant' + plan) */
const kind = e => e.status !== 'geplant' ? 'bezahlt' : e.plan ? 'geplant' : 'gebucht';
const KINDS = [['geplant', 'Geplant'], ['gebucht', 'Gebucht'], ['bezahlt', 'Bezahlt']];
function dueEntries() {
  return S.entries.filter(e => kind(e) === 'gebucht').sort((a, b) => a.date.localeCompare(b.date));
}
/* Zahlungsfrist gebuchter Positionen gelb hervorheben */
const dueDate = e => kind(e) === 'gebucht' ? `<span class="duedate" title="Zahlungsfrist">${fmtDate(e.date)}</span>` : fmtDate(e.date);
function dueTag(e) {
  const d = today();
  if (e.plan) return '<span class="tag plan">Geplant</span>';
  if (e.date < d) return '<span class="tag late">Überfällig</span>';
  if (e.date <= addDays(d, 7)) return '<span class="tag soon">Bald fällig</span>';
  return '<span class="tag plan">Gebucht</span>';
}
function updateBadge() {
  const d = today(), lim = addDays(d, 7);
  const n = S.entries.filter(e => kind(e) === 'gebucht' && e.type === 'ausgabe' && e.date <= lim).length;
  const b = $('#due-badge');
  b.textContent = n; b.hidden = !n;
  try { n ? navigator.setAppBadge?.(n) : navigator.clearAppBadge?.(); } catch { /* optional */ }
}

/* =========================================================
   UI-Bausteine
   ========================================================= */
let toastT;
function toast(msg, action) {
  const t = $('#toast');
  t.textContent = msg; t.className = 'show' + (action ? ' action' : '');
  t.onclick = action || null;
  clearTimeout(toastT);
  toastT = setTimeout(() => { t.className = ''; }, action ? 12000 : 2600);
}

function sheet(html, ready) {
  closeSheet();
  const bg = document.createElement('div');
  bg.className = 'sheet-bg';
  bg.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  bg.addEventListener('click', ev => { if (ev.target === bg) closeSheet(); });
  document.body.appendChild(bg);
  document.body.classList.add('noscroll');
  ready?.($('.sheet', bg));
}
function closeSheet() { $('.sheet-bg')?.remove(); document.body.classList.remove('noscroll'); }

const opts = (list, sel, blank) => (blank != null ? `<option value="">${esc(blank)}</option>` : '') +
  list.map(v => { const [val, lab] = Array.isArray(v) ? v : [v, v]; return `<option value="${esc(val)}"${val === sel ? ' selected' : ''}>${esc(lab)}</option>`; }).join('');
const seg = (name, items, cur) => `<div class="seg">${items.map(([v, l]) => `<label><input type="radio" name="${name}" value="${v}"${v === cur ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div>`;
const kpi = (k, v, cls = '') => `<div class="kpi"><div class="k">${k}</div><div class="v ${cls}">${v}</div></div>`;

function budgetBar(t, st) {
  if (!t.budget) return '';
  const b = t.budget, pp = Math.min(Math.max(st.paidNet, 0) / b, 1) * 100;
  const pl = Math.max(Math.min(Math.max(st.cost, 0) / b, 1) * 100 - pp, 0);
  const over = st.cost > b;
  return `<div class="bar${over ? ' over' : ''}" role="img" aria-label="Budget"><i class="paid" style="width:${pp}%"></i><i class="plan" style="width:${pl}%"></i></div>
    <div class="row-flex small"><span>${chf(st.cost, false)} von ${chf(b, false)} (${Math.round(st.cost / b * 100)} %)</span>
    <span class="${over ? 'neg' : 'muted'}">${over ? '▲ Über Budget: ' + chf(st.cost - b, false) : 'Rest ' + chf(b - st.cost, false)}</span></div>`;
}

/* Zahlungsart-Farbe (nur Ausgaben): iPhone = Balken links, iPad/Mac = Punkt vor der Bezeichnung */
const methodKey = m => { const x = (m || '').toLowerCase(); return /rechnung|überweis/.test(x) ? 'rech' : /twint|\bbar\b/.test(x) ? 'bar' : /\bbea\b/.test(x) ? 'bea' : /claude/.test(x) ? 'claude' : /visa/.test(x) ? 'visa' : ''; };
const mCls = e => { const k = e.type === 'ausgabe' ? methodKey(e.method) : ''; return k ? ' m-' + k : ''; };
/* iPad/Mac: kleines Emoji der Zahlungsart auf einem Plättchen in deren Farbe */
const M_EMOJI = { claude: '💳', bea: '💳', visa: '💳', bar: '💸', rech: '✉️' };
const mIcon = e => { const k = e.type === 'ausgabe' ? methodKey(e.method) : ''; return k ? `<span class="micon" aria-hidden="true">${M_EMOJI[k]}</span>` : ''; };
/* Zeile 2: Teilabschnitt rot hervorgehoben */
/* Buchungsplattform aus Bezeichnung/Notiz erkennen (nur Ausgaben) */
const PLATFORM_RULES = [
  [/\bbooking\b/i, 'Booking.com'], [/lastminute/i, 'lastminute.com'], [/ebookers/i, 'ebookers'], [/expedia/i, 'Expedia'],
  [/agoda/i, 'Agoda'], [/airbnb/i, 'Airbnb'], [/hotels\.com/i, 'Hotels.com'], [/trip\.com/i, 'Trip.com'], [/opodo/i, 'Opodo'], [/edreams/i, 'eDreams'],
  [/get ?your ?guide/i, 'GetYourGuide'], [/viator/i, 'Viator'], [/klook/i, 'Klook'], [/let.?s go/i, "Let's go Tours"], [/go vacation/i, 'Go Vacation'],
  [/ocean w(indows|\.)/i, 'Ocean Windows'], [/denomades/i, 'Denomades'], [/hertz/i, 'Hertz'], [/goldcar/i, 'Goldcar'], [/cruise america/i, 'Cruise America'],
];
/* Fluggesellschaften mit IATA-Code: [Name, Code, Suchmuster im Text] */
const AIRLINES = [
  ['SWISS', 'LX', /\bswiss\b(?!-)/i], ['Edelweiss', 'WK', /edelweiss/i], ['Helvetic', '2L', /helvetic/i], ['Lufthansa', 'LH', /lufthansa/i], ['Austrian', 'OS', /austrian/i],
  ['Condor', 'DE', /condor/i], ['Eurowings', 'EW', /eurowings/i], ['easyJet', 'U2', /easy ?jet/i], ['Vueling', 'VY', /vueling/i], ['Iberia', 'IB', /iberia/i],
  ['TAP Air Portugal', 'TP', /\btap\b/i], ['Aegean', 'A3', /aegean/i], ['KLM', 'KL', /\bklm\b/i], ['Air France', 'AF', /air ?france/i], ['British Airways', 'BA', /british airways/i],
  ['Turkish Airlines', 'TK', /turkish/i], ['Emirates', 'EK', /emirates/i], ['Qatar Airways', 'QR', /qatar/i], ['Etihad', 'EY', /etihad/i], ['Oman Air', 'WY', /oman air/i],
  ['EgyptAir', 'MS', /egypt ?air/i], ['Ethiopian', 'ET', /ethiopian/i], ['Air Tanzania', 'TC', /air tanzania/i], ['Precision Air', 'PW', /precision air/i],
  ['Singapore Airlines', 'SQ', /singapore airlines/i], ['Scoot', 'TR', /\bscoot\b/i], ['Garuda Indonesia', 'GA', /garuda/i], ['Lion Air', 'JT', /lion ?air/i], ['Batik Air', 'ID', /batik/i],
  ['Wings Air', 'IW', /wings air/i], ['AirAsia', 'AK', /air ?asia/i], ['Philippine Airlines', 'PR', /philippine airlines/i], ['Cebu Pacific', '5J', /cebu pacific/i],
  ['Qantas', 'QF', /qantas/i], ['Jetstar', 'JQ', /jetstar/i], ['Virgin Australia', 'VA', /virgin australia/i], ['Cathay Pacific', 'CX', /cathay/i], ['Thai Airways', 'TG', /thai airways/i],
  ['LATAM', 'LA', /latam/i], ['Aerolíneas Argentinas', 'AR', /aerol[ií]neas/i], ['Sky Airline', 'H2', /sky airline/i],
  ['United', 'UA', /\bunited\b/i], ['American Airlines', 'AA', /american airlines/i], ['Delta', 'DL', /\bdelta\b/i], ['Alaska Airlines', 'AS', /alaska airlines/i], ['Air Canada', 'AC', /air canada/i]
];
const airlineLabel = a => `${a[0]} (${a[1]})`;
const DEFAULT_PLATFORMS = ['Booking.com', 'Airbnb', 'Expedia', 'lastminute.com', 'ebookers', 'Agoda', 'Hotels.com', 'Trip.com', 'GetYourGuide', 'Viator', 'direkt beim Anbieter', ...AIRLINES.map(airlineLabel)];
function guessPlatform(e) {
  if (e.type && e.type !== 'ausgabe') return '';
  const txt = `${e.text || ''} ${e.note || ''}`;
  if (/\b(bier|film\w*|duty free)\b/i.test(txt)) return ''; // Ausgaben an Bord / im Flughafen
  for (const [re, name, cat] of PLATFORM_RULES) if (re.test(txt) && (!cat || e.cat === cat)) return name;
  if (e.cat === 'Flug' || /\bfl[uü]g/i.test(txt)) {
    for (const a of AIRLINES) if (a[2].test(txt)) return airlineLabel(a);
    const m = txt.match(/\b([A-Z0-9]{2}) ?\d{2,4}\b/); // Flugnummer, z. B. LX 180
    const a = m && AIRLINES.find(x => x[1] === m[1]); if (a) return airlineLabel(a);
  }
  return '';
}
const evtText = e => e.evt ? fmtDate(e.evt) + (e.evtEnd && e.evtEnd !== e.evt ? ' – ' + fmtDate(e.evtEnd) + ` (${daysBetween(e.evt, e.evtEnd) + 1} T.)` : '') : '';
const metaHTML = (e, t, showTrip) => [e.evt ? `<span class="evt">📅 ${evtText(e)}</span>` : '', showTrip && t ? esc(t.name) : '', segById(t, e.segId) ? `<span class="segn">${esc(segById(t, e.segId).name)}</span>` : '', esc(e.cat || ''), esc(e.method || ''), esc(e.party || ''), e.platform ? 'via ' + esc(e.platform) : ''].filter(Boolean).join(' · ');
/* Eine Liste: bezahlt grün, gebucht rot, geplant weiss hinterlegt */
const stCls = e => S.settings.oneList || groupBy() ? { bezahlt: ' st-paid', gebucht: ' st-open', geplant: ' st-idea' }[kind(e)] : '';
function entryRow(e, showTrip = true) {
  const t = tripById(e.tripId);
  const meta = metaHTML(e, t, showTrip);
  const fx = e.cur && e.cur !== 'CHF' && e.fx ? `${esc(e.cur)} ${nf2.format(e.fx)} · ` : '';
  const tag = e.status === 'geplant' ? ' ' + dueTag(e) : '';
  return `<li class="row${stCls(e)}${mCls(e)}" data-act="edit-entry" data-id="${e.id}">
    <div class="row-main"><div class="row-title">${mIcon(e)}${esc(e.text || e.cat || 'Buchung')}</div><div class="row-sub">${meta || '&nbsp;'}</div></div>
    <div class="row-side"><div class="amt ${e.type === 'eingang' ? 'in' : ''}">${e.type === 'eingang' ? '+' : ''}${chf(e.chf)}</div>
    <div class="row-sub">${fx}${fmtDate(e.date)}${tag}</div></div></li>`;
}

/* Manuelle Reihenfolge: Schlüssel = e.ord, sonst Tagesnummer des Datums (neue Buchungen reihen sich nach Datum ein) */
/* Neue Buchung oben oder unten in ihrer Liste einreihen (Einstellung «Neue Buchungen»); 'date' = nach Datum */
function placeNew(e) {
  const pos = S.settings.newPos || 'date';
  if (pos === 'date') return;
  const { idea, plan, done, all } = splitLists(S.entries.filter(x => x.tripId === e.tripId && x !== e));
  const L = S.settings.oneList ? all : { geplant: idea, gebucht: plan, bezahlt: done }[kind(e)];
  if (!L.length) return;
  const asc = (L === plan || L === idea) !== !!S.settings.rev, ks = L.map(ordKey), lo = Math.min(...ks), hi = Math.max(...ks);
  const top = pos === 'top';
  e.ord = asc ? (top ? lo - 1 : hi + 1) : (top ? hi + 1 : lo - 1);
}
/* Sortierdatum: Zahlungsdatum oder (Einstellung) Ereignisdatum, falls erfasst */
/* Sortierung: Datumsarten (mit manueller Reihenfolge) oder Werte (Preis, Bezeichnung, Währung) */
const SORTS = [['chf', 'Preis'], ['pay', 'Zahlungsfrist / Zahlungsdatum'], ['evt', 'Datum von (Ereignis)'], ['evtEnd', 'Datum bis (Ereignis)'], ['text', 'Bezeichnung'], ['cur', 'Währung']];
const sortBy = () => SORTS.some(x => x[0] === S.settings.sortBy) ? S.settings.sortBy : 'pay';
const valueSort = () => ['chf', 'text', 'cur'].includes(sortBy());
/* Gruppierung der Liste: '' (keine), 'platform' (Buchungsplattform), 'cat' (Kategorie) */
const GROUPS = [['', 'Keine', 'Keine'], ['platform', 'Buchungsplattform', 'Plattform'], ['cat', 'Kategorie', 'Kategorie'], ['method', 'Zahlungsmittel', 'Zahlungsmittel']];
const GROUP_NONE = { platform: 'Ohne Buchungsplattform', cat: 'Ohne Kategorie', method: 'Ohne Zahlungsmittel' };
const groupBy = () => GROUPS.some(x => x[0] && x[0] === S.settings.groupBy) ? S.settings.groupBy : '';
const noManual = () => valueSort() || !!groupBy();
function groupLists(all) {
  const g = groupBy(), m = new Map();
  all.forEach(e => { const k = e[g] || ''; if (!m.has(k)) m.set(k, []); m.get(k).push(e); });
  const ref = { cat: S.settings.categories, method: S.settings.methods }[g], rank = k => !k ? 1e9 : ref ? (ref.indexOf(k) < 0 ? 1e8 : ref.indexOf(k)) : 0;
  return [...m.entries()].sort((a, b) => rank(a[0]) - rank(b[0]) || a[0].localeCompare(b[0], 'de'))
    .map(([k, l]) => ({ name: k || GROUP_NONE[g], list: l }));
}
const sortDate = e => { const k = sortBy(); return (k === 'evtEnd' && (e.evtEnd || e.evt)) || ((k === 'evt' || k === 'evtEnd') && e.evt) || e.date; };
function setSortBy(v) {
  S.settings.sortBy = v;
  const n = S.entries.filter(e => typeof e.ord === 'number').length;
  S.entries.forEach(e => delete e.ord); // manuelle Reihenfolge bezog sich auf die alte Sortierung
  F.order = false; save();
  return n;
}
function openSortMenu() {
  const cur = sortBy(), one = S.settings.oneList, rev = !!S.settings.rev, vs = valueSort();
  const opt = (act, ico, title, sub, extra = '') => `<li class="row" data-act="${act}"${extra}><span class="sm-ico">${ico}</span><div class="row-main"><div class="row-title">${title}</div><div class="row-sub">${sub}</div></div></li>`;
  sheet(`<h2>Sortieren</h2>
    <div class="muted small sm-h">Sortieren nach</div>
    <ul class="list sortmenu">${SORTS.map(([v, l]) => `<li class="row${v === cur ? ' on' : ''}" data-act="sortby" data-v="${v}"><div class="row-main"><div class="row-title">${l}</div></div><span class="chkmark">${v === cur ? '✓' : ''}</span></li>`).join('')}</ul>
    <div class="muted small sm-h">Weitere</div>
    <ul class="list sortmenu">
      <li class="row${rev ? ' on' : ''}" data-act="m-rev"><span class="sm-ico">🔀</span><div class="row-main"><div class="row-title">Umkehren</div><div class="row-sub">${rev ? 'Ein' : 'Aus'} · ${cur === 'chf' ? (rev ? 'tiefster Preis zuerst' : 'höchster Preis zuerst') : ['text', 'cur'].includes(cur) ? (rev ? 'Z–A' : 'A–Z') : 'Reihenfolge der Daten umdrehen'}</div></div><span class="sw${rev ? ' on' : ''}"></span></li>
      <li class="row grprow"><span class="sm-ico">🗂️</span><div class="row-main"><div class="row-title">Gruppiert nach</div><div class="segc">${GROUPS.map(([v, , l]) => `<button type="button" class="${v === groupBy() ? 'on' : ''}" data-act="m-group" data-v="${v}">${l}</button>`).join('')}</div></div></li>
      ${opt('m-order', '↕️', 'Reihenfolge von Hand ändern', vs ? 'nur bei Sortierung nach Datum' : groupBy() ? 'nicht bei Gruppierung' : 'Einträge mit ▲ ▼ verschieben', vs || groupBy() ? ' aria-disabled="true" style="opacity:.45"' : '')}
      ${opt('m-sel', '☑️', 'Mehrere auswählen', 'gemeinsam bearbeiten oder löschen')}
      ${opt('m-one', one ? '⏫' : '🔼', one ? 'Getrennt anzeigen' : 'Als eine Liste anzeigen', groupBy() ? 'nicht bei Gruppierung' : one ? 'Geplant, Gebucht, Bezahlt einzeln' : 'alle Einträge farbig in einer Liste', groupBy() ? ' aria-disabled="true" style="opacity:.45"' : '')}
    </ul>
    <div class="btns"><button type="button" class="btn sec block" data-act="close">Schliessen</button></div>`);
}
const ordKey = e => (typeof e.ord === 'number' ? e.ord : parseISO(sortDate(e)) / 864e5);
function splitLists(es) {
  if (valueSort()) { // Werte: alle Listen gleich gerichtet, bei Gleichstand nach Datum
    const k = sortBy(), by = { chf: (a, b) => b.chf - a.chf, text: (a, b) => (a.text || '').localeCompare(b.text || '', 'de'), cur: (a, b) => (a.cur || 'CHF').localeCompare(b.cur || 'CHF') }[k];
    const c = (a, b) => by(a, b) || a.date.localeCompare(b.date), srt = l => { l.sort(c); return S.settings.rev ? l.reverse() : l; };
    return { idea: srt(es.filter(e => kind(e) === 'geplant')), plan: srt(es.filter(e => kind(e) === 'gebucht')), done: srt(es.filter(e => kind(e) === 'bezahlt')), all: srt(es.slice()) };
  }
  const cmp = (a, b) => ordKey(a) - ordKey(b); // stabil: gleiche Daten bleiben in Erfassungsreihenfolge
  const rv = l => (S.settings.rev ? l.reverse() : l); // Umkehren der bestehenden Sortierung (auch bei gleichem Datum)
  return { idea: rv(es.filter(e => kind(e) === 'geplant').sort(cmp)), plan: rv(es.filter(e => kind(e) === 'gebucht').sort(cmp)), done: rv(es.filter(e => e.status !== 'geplant').sort((a, b) => cmp(b, a))), all: rv(es.slice().sort((a, b) => cmp(b, a))) };
}
function moveEntry(id, dir) {
  const e = S.entries.find(x => x.id === id); if (!e) return;
  if (noManual()) return;
  const { idea, plan, done, all } = splitLists(filteredEntries());
  const L = S.settings.oneList ? all : { geplant: idea, gebucht: plan, bezahlt: done }[kind(e)], asc = (L === plan || L === idea) !== !!S.settings.rev, i = L.indexOf(e), j = i + dir;
  if (i < 0 || j < 0 || j >= L.length) return;
  // Schlüssel eindeutig machen (gleiche Daten), Reihenfolge bleibt erhalten
  let prev = null;
  for (const x of L) {
    let k = ordKey(x);
    if (prev !== null && (asc ? k <= prev : k >= prev)) k = prev + (asc ? 1e-4 : -1e-4);
    if (k !== ordKey(x)) x.ord = k;
    prev = k;
  }
  const o = L[j], ka = ordKey(e), kb = ordKey(o);
  e.ord = kb; o.ord = ka;
  save(); render();
}
function orderRow(e, showTrip, i, n) {
  const t = tripById(e.tripId);
  const meta = [showTrip && t ? t.name : '', fmtDate(e.date)].filter(Boolean).map(esc).join(' · ');
  return `<li class="row ordrow${stCls(e)}${mCls(e)}"><div class="row-main"><div class="row-title">${mIcon(e)}${esc(e.text || e.cat || 'Buchung')}</div><div class="row-sub">${meta}</div></div>
    <div class="ordbtns"><button class="btn sec small" data-act="mv" data-dir="-1" data-id="${e.id}" aria-label="Nach oben"${i ? '' : ' disabled'}>▲</button><button class="btn sec small" data-act="mv" data-dir="1" data-id="${e.id}" aria-label="Nach unten"${i < n - 1 ? '' : ' disabled'}>▼</button></div></li>`;
}
function selRow(e, showTrip) {
  const t = tripById(e.tripId), on = F.sel.has(e.id);
  return `<li class="row selrow${on ? ' on' : ''}${stCls(e)}${mCls(e)}" data-act="sel-toggle" data-id="${e.id}"><span class="chk" aria-hidden="true">${on ? '✓' : ''}</span>
    <div class="row-main"><div class="row-title">${mIcon(e)}${esc(e.text || e.cat || 'Buchung')}</div><div class="row-sub">${[dueDate(e), metaHTML(e, t, showTrip)].filter(Boolean).join(' · ')}</div></div>
    <div class="row-side"><div class="amt ${e.type === 'eingang' ? 'in' : ''}">${e.chf ? (e.type === 'eingang' ? '+' : '') + chf(e.chf) : '<span class="muted">offen</span>'}</div></div></li>`;
}
function dueRow(e, showTrip = true) {
  const t = tripById(e.tripId);
  const meta = metaHTML(e, t, showTrip);
  const fx = e.cur && e.cur !== 'CHF' && e.fx ? `${esc(e.cur)} ${nf2.format(e.fx)} · ` : '';
  return `<li class="row${stCls(e)}${mCls(e)}" data-act="edit-entry" data-id="${e.id}">
    <div class="row-main"><div class="row-title">${mIcon(e)}${esc(e.text || e.cat || 'Zahlung')}</div>
    <div class="row-sub">${dueDate(e)} ${dueTag(e)}${calTag(e)}</div><div class="row-sub">${meta || '&nbsp;'}</div></div>
    <div class="row-side"><div class="amt ${e.type === 'eingang' ? 'in' : ''}">${e.chf ? (e.type === 'eingang' ? '+' : '') + chf(e.chf) : '<span class="muted">Preis offen</span>'}</div>
    <div class="row-sub">${fx}</div>
    ${kind(e) === 'geplant' ? '' : `<button class="btn small ${e.type === 'eingang' ? 'recv' : 'paybtn'}" data-act="pay" data-id="${e.id}">${e.type === 'eingang' ? 'erhalten' : 'bezahlen'}</button>`}</div></li>`;
}

/* ---------- Diagramme (SVG/HTML, ohne Bibliothek) ---------- */
const DONUT_MAX = 8; // Sektoren; der Rest wird zu «Übrige»
function donut(items, centerLabel, act, sel, centerVal) {
  const total = items.reduce((a, b) => a + b.value, 0);
  if (!total) return '<p class="muted">Keine Daten.</p>';
  let main = items.slice(0, DONUT_MAX), rest = items.slice(DONUT_MAX);
  main = main.map(i => ({ ...i }));
  if (rest.length) main.push({ label: 'Übrige', value: rest.reduce((a, b) => a + b.value, 0), color: 'var(--c-other)' });
  const one = sel ? main.find(i => i.label === sel) : null;
  const R = 56, C = 2 * Math.PI * R, gap = main.length > 1 && !one ? 2 : 0;
  const da = i => act ? ` data-act="${act}" data-id="${esc(i.label)}"` : '';
  let off = 0, circles = '';
  if (one) circles = `<circle r="${R}" cx="70" cy="70" fill="none" stroke="${one.color}" stroke-width="24"${da(one)}><title>${esc(one.label)}: ${chf(one.value, false)}</title></circle>`;
  else for (const i of main) {
    const len = i.value / total * C;
    circles += `<circle r="${R}" cx="70" cy="70" fill="none" stroke="${i.color}" stroke-width="20" stroke-dasharray="${Math.max(len - gap, 0.5)} ${C}" stroke-dashoffset="${-off}" transform="rotate(-90 70 70)"${da(i)}><title>${esc(i.label)}: ${chf(i.value, false)}</title></circle>`;
    off += len;
  }
  const legend = main.map(i => `<li class="${act ? 'tap' : ''}${one && i !== one ? ' dim' : ''}${i === one ? ' on' : ''}"${da(i)}><span class="sw" style="background:${i.color}"></span><span class="nm">${esc(i.label)}</span><span class="vl">${chf(i.value, false)}</span><span class="pc">${Math.round(i.value / total * 100)}%</span></li>`).join('');
  const mid = one ? `<text class="mid" x="70" y="62">${esc(one.label.length > 12 ? one.label.slice(0, 11).trim() + "…" : one.label)}</text><text class="mid2" x="70" y="80">${chf(one.value, false).replace('CHF ', '')}</text><text class="mid" x="70" y="96">${Math.round(one.value / total * 100)}%</text>`
    : `<text class="mid" x="70" y="66">${esc(centerLabel || 'Total')}</text><text class="mid2" x="70" y="84">${chf(centerVal ?? total, false).replace('CHF ', '')}</text>`;
  return `<div class="donut-wrap"><svg class="donut${act ? ' tap' : ''}" viewBox="0 0 140 140" role="img" aria-label="Verteilung">${circles}${mid}</svg>
    <ul class="legend">${legend}</ul></div>`;
}
/* Kategorien-Donut mit Auswahl: zeigt bei gewählter Kategorie nur diesen Sektor und seine Buchungen */
/* Donut mit Auswahl: bei gewähltem Sektor nur dieser, darunter seine Buchungen (antippbar) */
/* Fluss für die Diagramme: Ausgaben, Eingänge oder Netto (Ausgaben − erhaltene Eingänge) */
const FLOWS = [['aus', 'Ausgaben'], ['ein', 'Eingänge'], ['netto', 'Netto']];
const flowSel = () => `<div class="seg" style="margin:0 0 12px">${FLOWS.map(([v, l]) => `<label><input type="radio" name="sflow" data-ch="flow" value="${v}"${ST.flow === v ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div>`;
const flowLabel = () => (FLOWS.find(f => f[0] === ST.flow) || FLOWS[0])[1];
/* Buchungen und Vorzeichen je Fluss; paidOnly = nur bezahlte/erhaltene (Zahlungsmittel) */
function flowEntries(es, paidOnly) {
  const f = ST.flow;
  return es.filter(e => {
    if (f === 'aus' && e.type !== 'ausgabe') return false;
    if (f === 'ein' && e.type !== 'eingang') return false;
    if (f === 'netto' && e.type === 'eingang' && e.status === 'geplant') return false; // wie Kosten: nur erhaltene Eingänge
    return !paidOnly || e.status !== 'geplant';
  });
}
const flowVal = e => ST.flow === 'netto' && e.type === 'eingang' ? -e.chf : e.chf;
/* Donut mit Auswahl: bei gewähltem Sektor nur dieser, darunter seine Buchungen (antippbar) */
function selDonut(list, { key, empty, color, center, st, act, all, extra }, showTrip) {
  const k = e => e[key] || empty, m = new Map();
  for (const e of list) m.set(k(e), (m.get(k(e)) || 0) + flowVal(e));
  const sums = [...m.entries()].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
  const items = sums.filter(i => i.value > 0.004).map(i => ({ ...i, color: color(i.label) })), neg = sums.filter(i => i.value < -0.004);
  if (!items.length) return `<p class="muted">Keine ${ST.flow === 'ein' ? 'Eingänge' : 'Daten'}.</p>`;
  const labels = items.map(i => i.label), restSet = labels.slice(DONUT_MAX);
  if (ST[st] && !labels.includes(ST[st]) && !(ST[st] === 'Übrige' && restSet.length)) ST[st] = '';
  const sel = ST[st];
  let h = donut(items, center, act, sel, neg.length ? sums.reduce((a, i) => a + i.value, 0) : undefined);
  if (neg.length && !sel) h += `<p class="muted small" style="margin:8px 0 0">Mehr Eingänge als Ausgaben (nicht im Diagramm): ${neg.map(i => `${esc(i.label)} ${chf(-i.value, false)}`).join(' · ')}</p>`;
  if (sel) {
    const es = list.filter(e => sel === 'Übrige' ? restSet.includes(k(e)) : k(e) === sel).sort((a, b) => b.chf - a.chf), max = 40;
    F.vis.push(...es.slice(0, max).map(e => e.id));
    h += `<ul class="list catlist">${es.slice(0, max).map(e => F.sel ? selRow(e, showTrip) : `<li class="row" data-act="edit-entry" data-id="${e.id}"><div class="row-main"><div class="row-title">${esc(e.text || '–')}</div><div class="row-sub">${[fmtDate(e.date), showTrip ? esc(tripById(e.tripId)?.name || '') : '', sel === 'Übrige' ? esc(k(e)) : '', esc(e[extra] || ''), e.status === 'geplant' ? (e.type === 'eingang' ? 'erwartet' : 'geplant') : ''].filter(Boolean).join(' · ')}</div></div><div class="row-side"><div class="amt${e.type === 'eingang' ? ' in' : ''}">${e.type === 'eingang' ? '+' : ''}${chf(e.chf)}</div></div></li>`).join('')}</ul>
      ${es.length > max ? `<p class="muted small">… und ${es.length - max} weitere</p>` : ''}
      <div class="btns" style="margin-top:8px"><button class="btn sec small" data-act="${act}" data-id="${esc(sel)}">${all}</button><button class="btn ${F.sel ? '' : 'sec '}small" data-act="sel-mode">${F.sel ? '☑️ Fertig' : '☑️ Mehrere'}</button></div>`;
  }
  return h;
}
const catDonut = (es, showTrip) => selDonut(flowEntries(es, false), { key: 'cat', empty: 'Ohne Kategorie', color: catColor, center: flowLabel(), st: 'cat', act: 'st-cat', all: 'Alle Kategorien zeigen', extra: 'method' }, showTrip);
const methDonut = (es, showTrip) => selDonut(flowEntries(es, true), { key: 'method', empty: 'Ohne Angabe', color: methColor, center: ST.flow === 'ein' ? 'Erhalten' : ST.flow === 'netto' ? 'Netto' : 'Bezahlt', st: 'meth', act: 'st-meth', all: 'Alle Zahlungsmittel zeigen', extra: 'cat' }, showTrip);
const methTitle = () => ST.flow === 'ein' ? 'Erhalten über' : ST.flow === 'netto' ? 'Zahlungsmittel netto' : 'Bezahlt mit';

function hbars(items, fmt, colorFn, act, sel) {
  const max = Math.max(...items.map(i => i.value), 1);
  return items.map(i => `<div class="hb${act ? ' tap' : ''}${act && sel && i.id !== sel ? ' dim' : ''}${act && sel === i.id ? ' on' : ''}"${act ? ` data-act="${act}" data-id="${esc(i.id)}"` : ''}><span class="nm" title="${esc(i.label)}">${esc(i.label)}</span>
    <span class="tr"><i style="width:${Math.max(i.value / max * 100, 1)}%;${colorFn ? 'background:' + colorFn(i) : ''}"></i></span><span class="vl">${fmt(i)}</span></div>`).join('');
}

function vbars(data) {
  const n = data.length;
  if (!n) return '';
  const bw = n > 8 ? 16 : 24, gap = n > 8 ? 8 : 16, pad = 6, H = 160, top = 16, bot = 20, ch = H - top - bot;
  const W = pad * 2 + n * (bw + gap) - gap, max = Math.max(...data.map(d => d.value), 1);
  let g = `<line class="axis" x1="0" x2="${W}" y1="${top + ch}" y2="${top + ch}"/>`;
  data.forEach((d, i) => {
    const x = pad + i * (bw + gap), h = Math.max(d.value / max * ch, 1), y = top + ch - h, r = Math.min(4, h);
    g += `<path d="M${x},${y + h} L${x},${y + r} Q${x},${y} ${x + r},${y} L${x + bw - r},${y} Q${x + bw},${y} ${x + bw},${y + r} L${x + bw},${y + h} Z" fill="var(--c1)"><title>${esc(d.label)}: ${chf(d.value, false)}</title></path>
      <text x="${x + bw / 2}" y="${y - 4}" text-anchor="middle">${kfmt(d.value)}</text>
      <text x="${x + bw / 2}" y="${H - 6}" text-anchor="middle">${n > 8 ? '’' + String(d.label).slice(2) : d.label}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Kosten pro Jahr">${g}</svg>`;
}

function lineChart(es) {
  const ex = es.filter(e => e.type === 'ausgabe').sort((a, b) => a.date.localeCompare(b.date));
  if (ex.length < 2) return '';
  const d0 = ex[0].date, d1 = ex[ex.length - 1].date;
  const span = Math.max(daysBetween(d0, d1), 1);
  const W = 340, H = 170, L = 44, R = 10, T = 12, B = 22;
  let cum = 0; const pts = ex.map(e => { cum += e.chf; return { d: e.date, v: cum }; });
  const max = cum;
  const X = d => L + daysBetween(d0, d) / span * (W - L - R);
  const Y = v => T + (1 - v / max) * (H - T - B);
  const td = today();
  const solid = pts.filter(p => p.d <= td), fut = pts.filter(p => p.d > td);
  const path = a => a.map((p, i) => `${i ? 'L' : 'M'}${X(p.d).toFixed(1)},${Y(p.v).toFixed(1)}`).join(' ');
  let g = '';
  [0, .5, 1].forEach(f => { const y = Y(max * f); g += `<line class="axis" x1="${L}" x2="${W - R}" y1="${y}" y2="${y}"/><text x="${L - 5}" y="${y + 3}" text-anchor="end">${kfmt(max * f)}</text>`; });
  g += `<text x="${L}" y="${H - 6}">${fmtDate(d0)}</text><text x="${W - R}" y="${H - 6}" text-anchor="end">${fmtDate(d1)}</text>`;
  if (solid.length) g += `<path d="${path(solid)}" fill="none" stroke="var(--c1)" stroke-width="2" stroke-linejoin="round"/>`;
  if (fut.length) {
    const startPt = solid.length ? [solid[solid.length - 1], ...fut] : fut;
    g += `<path d="${path(startPt)}" fill="none" stroke="var(--c1)" stroke-width="2" stroke-dasharray="5 4" stroke-linejoin="round"/>`;
  }
  const last = pts[pts.length - 1];
  g += `<circle cx="${X(last.d)}" cy="${Y(last.v)}" r="4" fill="var(--c1)" stroke="var(--surface)" stroke-width="2"/>`;
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Kumulierte Ausgaben">${g}</svg>
    <p class="muted small">Kumulierte Ausgaben, gestrichelt = noch geplant.</p>`;
}

/* =========================================================
   Ansichten
   ========================================================= */
const F = { q: '', type: '', status: '', cat: '', method: '', seg: '', limit: 100, sel: null, selView: '', vis: [] }; // sel = Set der gewählten Buchungen (Mehrfachauswahl)   // Reise = S.settings.currentTrip ('' = alle)
const ST = { mode: 'total', scope: '', group: '', sort: 'perDay', dir: -1, metric: 'perDay', seg: '', cat: '', meth: '', flow: 'aus' };
const METRICS = [['perDay', 'Preis / Pers. und Tag', 'Tag/P.'], ['perWeek', 'Preis / Pers. und Woche', 'Woche/P.'], ['perPers', 'Preis / Pers. total', 'Total/P.'], ['cost', 'Kosten total', 'Total']];

const curTrip = () => S.settings.currentTrip || '';
function setCurrentTrip(id) { if ((id || '') !== curTrip()) F.seg = ''; S.settings.currentTrip = id || ''; save(); }
const autoGroup = name => String(name).replace(/\s*['’]?\d{1,4}(?:[\/\-]\d{1,4})?\s*$/, '').trim() || String(name);
const tripGroup = t => (t.group || '').trim() || autoGroup(t.name);

/* ---------- 1. Reisen ---------- */
function viewTrips() {
  let h = '';
  if (!S.trips.length) {
    return { title: 'Reisen', html: `<div class="card empty"><div class="big">🧳</div><h3>Willkommen</h3>
      <p>Lege deine erste Reise an oder übernimm die ${SEED_TRIPS.length} Reisen aus deiner Vorlage-Tabelle.</p>
      <button class="btn block" data-act="new-trip">Neue Reise anlegen</button>
      <button class="btn sec block" data-act="load-seed">Reisen aus Vorlage laden (${SEED_TRIPS.length})</button>
      <button class="btn sec block" data-act="import-json">Backup wiederherstellen</button></div>` };
  }
  const days = S.settings.lastBackup ? daysBetween(S.settings.lastBackup.slice(0, 10), today()) : null;
  if (S.entries.length && (days === null || days > 30)) {
    h += `<div class="banner"><b>Backup empfohlen.</b> ${days === null ? 'Noch nie gesichert.' : `Letztes Backup vor ${days} Tagen.`} Die Daten liegen nur auf diesem Gerät. <a href="#/settings" style="color:inherit;font-weight:600">Jetzt sichern</a></div>`;
  }
  const due = dueEntries().filter(e => e.type === 'ausgabe');
  if (due.length) {
    h += `<div class="card" data-act="open-due" style="cursor:pointer"><div class="row-flex"><div><div class="muted small">Anstehende Zahlungen</div>
      <div class="amt" style="font-size:19px">${chf(due.reduce((a, e) => a + e.chf, 0), false)}</div></div>
      <div class="muted small" style="text-align:right">${due.length} offen<br>nächste: ${fmtDate(due[0].date)} ${dueTag(due[0])}</div></div></div>`;
  }
  const groups = { live: [], upcoming: [], past: [] };
  sortedTrips().forEach(t => groups[tripPhase(t)].push(t));
  groups.upcoming.reverse();
  const sec = (title, list) => !list.length ? '' : `<h2>${title}</h2><div class="card tight"><ul class="list">${list.map(t => {
    const st = tripStats(t);
    return `<li class="row" data-act="go" data-href="#/details/${t.id}"><div class="row-main"><div class="row-title">${esc(t.name)}</div>
      <div class="row-sub">${fmtDate(t.start)} – ${fmtDate(t.end)} · ${st.persons} Pers.${st.planned > 0 ? ' · <b>' + chf(st.planned, false) + ' offen</b>' : ''}</div></div>
      <div class="row-side"><div class="amt">${chf(st.cost, false)}</div><div class="row-sub">${st.perDay ? chf(st.perDay, false) + ' / Pers. · Tag' : '&nbsp;'}</div></div><span class="chev">›</span></li>`;
  }).join('')}</ul></div>`;
  h += `<button class="btn block" data-act="new-trip" style="margin:0 0 4px">+ Neue Reise</button>`;
  h += sec('Unterwegs', groups.live) + sec('Geplant', groups.upcoming) + sec('Vergangen', groups.past);
  return { title: 'Reisen', html: h };
}

/* ---------- 2. Details ---------- */
function filteredEntries() {
  const q = F.q.trim().toLowerCase(), trip = curTrip();
  return S.entries.filter(e => {
    if (trip && e.tripId !== trip) return false;
    if (trip && F.seg && (F.seg === '-' ? (e.segId && segById(tripById(trip), e.segId)) : e.segId !== F.seg)) return false;
    if (F.type && e.type !== F.type) return false;
    if (F.status && kind(e) !== F.status) return false;
    if (F.cat && e.cat !== F.cat) return false;
    if (F.method && e.method !== F.method) return false;
    if (q && !`${e.text} ${e.party} ${e.note} ${e.cat} ${e.method} ${e.platform || ''}`.toLowerCase().includes(q)) return false;
    return true;
  });
}
function entriesListHTML() {
  const es = filteredEntries(), showTrip = !curTrip();
  F.vis = es.map(e => e.id);
  if (!es.length) return '<div class="card empty">Keine Buchungen gefunden.</div>';
  const { idea, plan, done, all } = splitLists(es);
  const sum = l => l.filter(e => e.type === 'ausgabe').reduce((a, e) => a + e.chf, 0);
  const inc = l => l.filter(e => e.type === 'eingang').reduce((a, e) => a + e.chf, 0);
  // ein einziger Knopf: öffnet das Sortier-Menü; im Modus «Reihenfolge» bzw. «Auswahl» beendet er diesen
  const orderBtn = F.order ? `<button class="btn small sortbtn" data-act="order">✓ Fertig</button>`
    : F.sel ? `<button class="btn small sortbtn" data-act="sel-mode">✕ Auswahl beenden</button>`
    : `<button class="btn sec small sortbtn" data-act="sort-menu" aria-label="Sortieren: ${SORTS.find(x => x[0] === sortBy())[1]}${S.settings.rev ? ', umgekehrt' : ''}">⇅ Sortieren${S.settings.rev ? ' ↺' : ''}</button>`;
  let h = '';
  const keys = '<span class="keys small"><span class="key st-idea">geplant</span><span class="key st-open">gebucht</span><span class="key st-paid">bezahlt</span></span>';
  if (groupBy()) { // gruppiert: je Plattform bzw. Kategorie ein Abschnitt, farbig wie in der einen Liste
    const row = e => F.sel ? selRow(e, showTrip) : kind(e) !== 'bezahlt' ? dueRow(e, showTrip) : entryRow(e, showTrip);
    const gs = groupLists(all), allShut = gs.every(g => S.settings.grpClosed?.[groupBy() + ':' + g.name]);
    return `<h2 class="grph2">Buchungen (${all.length}) · nach ${GROUPS.find(x => x[0] === groupBy())[1]}<button type="button" class="linkbtn" data-act="grp-all" data-open="${allShut ? 1 : 0}">${allShut ? 'alle aufklappen' : 'alle zuklappen'}</button></h2><div class="lhead"><span class="muted small lsum">Ausgaben ${chf(sum(all))} · Eingänge ${chf(inc(all))}</span>${keys}<span class="ordgrp">${orderBtn}</span></div>`
      + groupLists(all).map(g => { const key = groupBy() + ':' + g.name, shut = !!S.settings.grpClosed?.[key];
        return `<h3 class="grph${shut ? ' shut' : ''}" data-act="grp-toggle" data-k="${esc(key)}" role="button" aria-expanded="${!shut}"><span class="chev"></span>${esc(g.name)} <span class="muted">(${g.list.length})</span><span class="grpsum">${chf(sum(g.list) - inc(g.list))}</span></h3>${shut ? '' : `<div class="card tight"><ul class="list">${g.list.map(row).join('')}</ul></div>`}`; }).join('');
  }
  if (S.settings.oneList) {
    const n = Math.min(all.length, F.limit);
    return `<h2>Buchungen (${all.length})</h2><div class="lhead"><span class="muted small lsum">Ausgaben ${chf(sum(all))} · Eingänge ${chf(inc(all))}</span><span class="keys small"><span class="key st-idea">geplant</span><span class="key st-open">gebucht</span><span class="key st-paid">bezahlt</span></span><span class="ordgrp">${orderBtn}</span></div>
      <div class="card tight"><ul class="list">${all.slice(0, F.limit).map((e, i) => F.sel ? selRow(e, showTrip) : F.order ? orderRow(e, showTrip, i, n) : kind(e) !== 'bezahlt' ? dueRow(e, showTrip) : entryRow(e, showTrip)).join('')}</ul></div>
      ${all.length > F.limit ? `<button class="btn sec block" data-act="more">Mehr anzeigen (${all.length - F.limit})</button>` : ''}`;
  }
  if (idea.length) {
    h += `<h2>Geplant (${idea.length})</h2><div class="lhead"><span class="muted small lsum">Ausgaben ${chf(sum(idea))} · Eingänge ${chf(inc(idea))} · noch nicht gebucht</span><span class="ordgrp">${orderBtn}</span></div>
      <div class="card tight"><ul class="list">${idea.map((e, i) => F.sel ? selRow(e, showTrip) : F.order ? orderRow(e, showTrip, i, idea.length) : dueRow(e, showTrip)).join('')}</ul></div>`;
  }
  if (plan.length) {
    h += `<h2>Gebucht (${plan.length})</h2><div class="lhead"><span class="muted small lsum">Ausgaben ${chf(sum(plan))} · Eingänge ${chf(inc(plan))}</span><span class="ordgrp">${orderBtn}</span></div>
      <div class="card tight"><ul class="list">${plan.map((e, i) => F.sel ? selRow(e, showTrip) : F.order ? orderRow(e, showTrip, i, plan.length) : dueRow(e, showTrip)).join('')}</ul></div>`;
  }
  if (done.length) {
    h += `<h2>Bezahlt (${done.length})</h2><div class="lhead"><span class="muted small lsum">Ausgaben ${chf(sum(done))} · Eingänge ${chf(inc(done))}</span><span class="ordgrp">${orderBtn}</span></div>
      <div class="card tight"><ul class="list">${done.slice(0, F.limit).map((e, i) => F.sel ? selRow(e, showTrip) : F.order ? orderRow(e, showTrip, i, Math.min(done.length, F.limit)) : entryRow(e, showTrip)).join('')}</ul></div>
      ${done.length > F.limit ? `<button class="btn sec block" data-act="more">Mehr anzeigen (${done.length - F.limit})</button>` : ''}`;
  }
  return h;
}
function viewDetails() {
  if (!S.trips.length) return { title: 'Details', html: '<div class="card empty">Noch keine Reisen.<button class="btn block" data-act="new-trip">Neue Reise anlegen</button></div>' };
  let id = curTrip(), t = id ? tripById(id) : null;
  if (id && !t) { setCurrentTrip(''); id = ''; }
  let h = `<select data-f="trip" style="margin:0 0 12px">${opts([['', 'Alle Reisen'], ...sortedTrips().map(x => [x.id, x.name])], id)}</select>`;
  if (t) {
    const st = tripStats(t);
    h += `<div class="card"><div class="muted">${fmtDate(t.start)} – ${fmtDate(t.end)} · ${st.days} Tage · ${st.persons} Pers. · Gruppe: ${esc(tripGroup(t))}</div>
      ${budgetBar(t, st)}
      <div class="kpis compact">${kpi('Kosten total', chf(st.cost))}${kpi('Bezahlt', chf(st.paidNet))}${kpi('Noch offen', chf(st.planned))}${kpi('Eingänge', chf(st.inc + st.incPlanned))}</div>
      ${t.notes ? `<p class="muted" style="white-space:pre-wrap;margin-bottom:0">${esc(t.notes)}</p>` : ''}
      <div class="btns"><button class="btn" data-act="new-entry" data-trip="${t.id}">+ Buchung</button><button class="btn sec" data-act="edit-trip" data-id="${t.id}">Reise bearbeiten</button></div></div>`;
    if (st.legacy) h += `<div class="banner">Für diese Reise ist nur der Gesamtbetrag aus der Vorlage hinterlegt. Sobald du Ausgaben erfasst, ersetzen diese den Gesamtbetrag.</div>`;
    if ((t.segments || []).length) {
      const segs = segStats(t), seg = (id, name, sub, amt, sub2) => `<li class="row${F.seg === id ? ' active' : ''}" data-act="seg-filter" data-id="${id}"><div class="row-main"><div class="row-title">${esc(name)}</div><div class="row-sub">${sub || '&nbsp;'}</div></div><div class="row-side"><div class="amt">${amt}</div><div class="row-sub">${sub2 || '&nbsp;'}</div></div></li>`;
      const hid = !!S.settings.segsHidden, act = F.seg ? segs.find(x => x.id === F.seg) : null;
      h += `<h2 class="fold" data-act="toggle-segs" role="button" aria-expanded="${!hid}"><span class="chev-f">${hid ? '▸' : '▾'}</span> Teilabschnitte (${segs.length})${hid && act ? ` · <span class="fold-act">${esc(act.name)}</span>` : ''}</h2>`;
      if (!hid) h += `<div class="card tight"><ul class="list">${seg('', 'Alle Abschnitte', '', chf(st.cost, false), '')}${segs.map(x => seg(x.id, x.name, x.start && x.end ? `${fmtDate(x.start)} – ${fmtDate(x.end)} · ${x.days} Tage` : '', chf(x.cost, false), x.perDay ? chf(x.perDay, false) + ' / Pers. · Tag' : '')).join('')}</ul></div>`;
    }
  } else {
    const all = S.trips.map(tripStats);
    const sum = k => all.reduce((a, s) => a + s[k], 0);
    h += `<div class="card"><div class="muted">Alle ${S.trips.length} Reisen</div><div class="kpis compact">${kpi('Kosten total', chf(sum('cost'), false))}${kpi('Bezahlt', chf(sum('paidNet'), false))}${kpi('Noch offen', chf(sum('planned'), false))}${kpi('Eingänge', chf(sum('inc') + sum('incPlanned'), false))}</div></div>`;
  }
  h += `<div class="dfilt"><div class="seg" style="margin:0 0 var(--fgap)">${[['', 'Alle'], ...KINDS].map(([v, l]) => `<label><input type="radio" name="fstatus" data-f="status" value="${v}"${F.status === v ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div>
    <div class="filters">
    <input class="wide" type="search" placeholder="Suchen …" data-f="q" value="${esc(F.q)}">
    <div class="f3"><select data-f="cat" aria-label="Kategorie">${opts(S.settings.categories, F.cat, 'Kategorien')}</select>
    <select data-f="method" aria-label="Zahlungsart">${opts(S.settings.methods, F.method, 'Zahlung')}</select>
    <select data-f="type" aria-label="Ausgaben und Eingänge">${opts([['ausgabe', 'Ausgaben'], ['eingang', 'Eingänge']], F.type, 'Aus + Ein')}</select></div>
  </div></div><div id="elist">${entriesListHTML()}</div>`;
  return { title: t ? t.name : 'Details', html: h };
}

/* ---------- 3. Statistik ---------- */
function statsTotal() {
  let h = '';
  const rows = S.trips.map(t => ({ t, ...tripStats(t) })).filter(r => r.cost > 0);
  if (!rows.length) return '<div class="card muted">Noch keine Kosten erfasst.</div>';
  const tot = rows.reduce((a, r) => a + r.cost, 0), withDay = rows.filter(r => r.perDay > 0);
  h += `<div class="card"><div class="kpis" style="margin-top:0">${kpi('Reisen', rows.length)}${kpi('Gesamtkosten', chf(tot, false))}${kpi('Ø pro Reise', chf(tot / rows.length, false))}${kpi('Ø Pers. und Tag', chf(withDay.reduce((a, r) => a + r.perDay, 0) / (withDay.length || 1), false))}</div></div>`;
  const byYear = {};
  rows.forEach(r => { const y = (r.t.start || '').slice(0, 4); if (y) byYear[y] = (byYear[y] || 0) + r.cost; });
  const years = Object.keys(byYear).sort().map(y => ({ label: y, value: byYear[y] }));
  if (years.length) h += `<h2>Kosten pro Jahr</h2><div class="card">${vbars(years)}</div>`;
  const mk = METRICS.some(([k]) => k === ST.metric) ? ST.metric : 'perDay', ml = METRICS.find(([k]) => k === mk)[1];
  h += `<h2>Reisen nach ${ml}</h2><div class="card"><div class="seg" style="margin:0 0 12px">${METRICS.map(([v, , l]) => `<label><input type="radio" name="smetric" data-ch="metric" value="${v}"${mk === v ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div>
    ${hbars(rows.filter(r => r[mk] > 0).sort((a, b) => b[mk] - a[mk]).map(r => ({ label: r.t.name, value: r[mk] })), i => chf(i.value, false))}</div>`;
  const exp = S.entries.filter(e => e.type === 'ausgabe');
  if (exp.length) {
    h += `<h2>Kategorien (erfasste Buchungen)</h2>${flowSel()}<div class="card">${catDonut(S.entries, true)}</div>`;
    h += `<h2>${methTitle()}</h2><div class="card">${methDonut(S.entries, true)}</div>`;
  }
  const cols = [['name', 'Reise'], ['start', 'Beginn'], ['days', 'Tage'], ['persons', 'Pers.'], ['cost', 'Kosten'], ['perWeek', '/Pers.·Wo.'], ['perDay', '/Pers.·Tag'], ['perPers', '/Pers.']];
  const val = (r, k) => k === 'name' ? r.t.name.toLowerCase() : k === 'start' ? r.t.start || '' : r[k];
  rows.sort((a, b) => { const x = val(a, ST.sort), y = val(b, ST.sort); return (x < y ? -1 : x > y ? 1 : 0) * ST.dir; });
  h += `<h2>Zusammenfassung</h2><div class="card tight scroll-x"><table class="t"><thead><tr>${cols.map(([k, l]) => `<th data-act="sort" data-key="${k}">${l}${ST.sort === k ? (ST.dir > 0 ? ' ▲' : ' ▼') : ''}</th>`).join('')}</tr></thead><tbody>
    ${rows.map(r => `<tr><td>${esc(r.t.name)}</td><td>${fmtDate(r.t.start)}</td><td>${r.days}</td><td>${r.persons}</td><td>${nf0.format(r.cost)}</td><td>${nf0.format(r.perWeek)}</td><td>${nf0.format(r.perDay)}</td><td>${nf0.format(r.perPers)}</td></tr>`).join('')}</tbody>
    <tfoot><tr><td>Total</td><td></td><td>${rows.reduce((a, r) => a + r.days, 0)}</td><td></td><td>${nf0.format(tot)}</td><td></td><td></td><td></td></tr></tfoot></table></div>
    <p class="muted small">Beträge in CHF. Kosten = bezahlte + geplante Ausgaben abzüglich bezahlter Eingänge (Anteile, Rückzahlungen), wie in der Tabellenvorlage.</p>`;
  return h;
}

function statsGroups() {
  const rows = S.trips.map(t => ({ t, g: tripGroup(t), ...tripStats(t) })).filter(r => r.cost > 0);
  if (!rows.length) return '<div class="card muted">Noch keine Kosten erfasst.</div>';
  const map = new Map();
  for (const r of rows) {
    const g = map.get(r.g) || { name: r.g, rows: [], cost: 0, pdays: 0 };
    g.rows.push(r); g.cost += r.cost; g.pdays += r.persons * r.days; map.set(r.g, g);
  }
  const gs = [...map.values()].sort((a, b) => b.cost - a.cost);
  const ppd = g => g.pdays ? g.cost / g.pdays : 0;
  const sel = gs.find(g => g.name === ST.group);
  let h = `<select data-ch="group" style="margin-bottom:12px">${opts([['', 'Alle Gruppen (Übersicht)'], ...gs.map(g => [g.name, `${g.name} (${g.rows.length})`])], sel ? sel.name : '')}</select>`;
  if (!sel) {
    const tot = gs.reduce((a, g) => a + g.cost, 0);
    h += `<div class="card"><div class="kpis" style="margin-top:0">${kpi('Gruppen', gs.length)}${kpi('Reisen', rows.length)}${kpi('Gesamtkosten', chf(tot, false))}${kpi('Ø pro Gruppe', chf(tot / gs.length, false))}</div></div>
      <h2>Kosten pro Gruppe</h2><div class="card">${hbars(gs.map(g => ({ label: g.name, value: g.cost, n: g.rows.length })), i => `${chf(i.value, false)} · ${i.n}×`)}</div>
      <h2>Übersicht</h2><div class="card tight scroll-x"><table class="t"><thead><tr><th>Gruppe</th><th>Reisen</th><th>Kosten</th><th>Ø/Reise</th><th>/Pers.·Tag</th></tr></thead><tbody>
      ${gs.map(g => `<tr><td>${esc(g.name)}</td><td>${g.rows.length}</td><td>${nf0.format(g.cost)}</td><td>${nf0.format(g.cost / g.rows.length)}</td><td>${nf0.format(ppd(g))}</td></tr>`).join('')}</tbody>
      <tfoot><tr><td>Total</td><td>${rows.length}</td><td>${nf0.format(tot)}</td><td>${nf0.format(tot / rows.length)}</td><td></td></tr></tfoot></table></div>
      <p class="muted small">Die Gruppe ergibt sich aus dem Reisenamen ohne Jahr/Nummer (z. B. «Malediven 24» → «Malediven»). Unter «Reise bearbeiten» lässt sie sich festlegen.</p>`;
    return h;
  }
  const rs = sel.rows.slice().sort((a, b) => (a.t.start || '').localeCompare(b.t.start || ''));
  h += `<div class="card"><div class="kpis" style="margin-top:0">${kpi('Reisen', rs.length)}${kpi('Gesamtkosten', chf(sel.cost, false))}${kpi('Ø pro Reise', chf(sel.cost / rs.length, false))}${kpi('Pers. und Tag', chf(ppd(sel), false))}</div></div>
    <h2>Reisen der Gruppe</h2><div class="card">${hbars(rs.map(r => ({ label: `${r.t.name}`, value: r.cost })), i => chf(i.value, false))}</div>
    <div class="card tight scroll-x"><table class="t"><thead><tr><th>Reise</th><th>Beginn</th><th>Tage</th><th>Pers.</th><th>Kosten</th><th>/Pers.·Tag</th></tr></thead><tbody>
    ${rs.map(r => `<tr><td>${esc(r.t.name)}</td><td>${fmtDate(r.t.start)}</td><td>${r.days}</td><td>${r.persons}</td><td>${nf0.format(r.cost)}</td><td>${nf0.format(r.perDay)}</td></tr>`).join('')}</tbody>
    <tfoot><tr><td>Total</td><td></td><td></td><td></td><td>${nf0.format(sel.cost)}</td><td>${nf0.format(ppd(sel))}</td></tr></tfoot></table></div>`;
  return h;
}

function statsTrip() {
  const id = tripById(ST.scope) ? ST.scope : (tripById(curTrip()) ? curTrip() : sortedTrips()[0].id);
  const t = tripById(id), st = tripStats(t), all = tripEntries(t.id);
  const sgs = segStats(t).filter(x => x.cost > 0), sg = ST.seg ? segStats(t).find(x => x.id === ST.seg) : null;
  if (ST.seg && !sg) ST.seg = '';
  const inSeg = e => !sg || (sg.id === '-' ? !(e.segId && segById(t, e.segId)) : e.segId === sg.id);
  const es = all.filter(inSeg), exp = es.filter(e => e.type === 'ausgabe'), p = t.persons || 1;
  let h = `<select data-ch="scope" style="margin-bottom:12px">${opts(sortedTrips().map(x => [x.id, x.name]), id)}</select>`;
  if (sg) h += `<div class="card"><div class="selhead"><span>Teilabschnitt <b>${esc(sg.name)}</b>${sg.days ? ` · ${sg.days} Tage` : ''}</span><button class="btn sec small" data-act="st-seg" data-id="${esc(sg.id)}">Ganze Reise</button></div>
    <div class="kpis" style="margin-top:8px">${kpi('Kosten Abschnitt', chf(sg.cost, false))}${kpi('Pro Person', chf(sg.cost / p, false))}${kpi('Pro Pers. und Woche', sg.perDay ? chf(sg.perDay * 7, false) : '–')}${kpi('Pro Pers. und Tag', sg.perDay ? chf(sg.perDay, false) : '–')}</div></div>`;
  else h += `<div class="card"><div class="kpis" style="margin-top:0">${kpi('Kosten total', chf(st.cost, false))}${kpi('Pro Person', chf(st.perPers, false))}${kpi('Pro Pers. und Woche', chf(st.perWeek, false))}${kpi('Pro Pers. und Tag', chf(st.perDay, false))}</div>${budgetBar(t, st)}</div>`;
  if ((t.segments || []).length && sgs.length) h += `<h2>Teilabschnitte <span class="muted small">· antippen zum Filtern</span></h2><div class="card">${hbars(sgs.map(x => ({ label: x.name, value: x.cost, pd: x.perDay, id: x.id })), i => chf(i.value, false) + (i.pd ? ` · ${chf(i.pd, false)}/P·T` : ''), null, 'st-seg', ST.seg)}</div>`;
  if (!exp.length) return h + `<div class="card muted">Noch keine Ausgaben erfasst${sg ? ' in diesem Teilabschnitt' : ''}.</div>`;
  h += `<h2>Kategorien${sg ? ` · ${esc(sg.name)}` : ''}</h2>${flowSel()}<div class="card">${catDonut(es, false)}</div>`;
  h += `<h2>${methTitle()}${sg ? ` · ${esc(sg.name)}` : ''}</h2><div class="card">${methDonut(es, false)}</div>`;
  const plats = groupSum(exp.filter(e => e.platform), e => e.platform, '');
  if (plats.length) h += `<h2>Gebucht über</h2><div class="card">${hbars(plats, i => chf(i.value, false))}</div>`;
  const people = groupSum(es.filter(e => e.party), e => e.party, '');
  if (people.length) h += `<h2>Nach Person / Gegenpartei</h2><div class="card">${hbars(people, i => chf(i.value, false))}</div>`;
  const lc = lineChart(es); if (lc) h += `<h2>Verlauf</h2><div class="card">${lc}</div>`;
  return h;
}

function viewStats() {
  if (!S.trips.length) return { title: 'Statistik', html: '<div class="card empty">Noch keine Daten.</div>' };
  const modes = [['total', 'Total'], ['gruppen', 'Gruppen'], ['reise', 'Reise']];
  const body = ST.mode === 'reise' ? statsTrip() : ST.mode === 'gruppen' ? statsGroups() : statsTotal();
  return { title: 'Statistik', html: `<div class="seg" style="margin:0 0 12px">${modes.map(([v, l]) => `<label><input type="radio" name="smode" data-ch="mode" value="${v}"${ST.mode === v ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div>${body}` };
}

function viewSettings() {
  const s = S.settings, bk = s.lastBackup ? fmtDate(s.lastBackup.slice(0, 10)) : 'noch nie';
  const h = `<h2>Daten sichern</h2><div class="card">
      <p class="muted small" style="margin-top:0">Alle Daten liegen nur auf diesem Gerät. Letztes Backup: <b>${bk}</b></p>
      <button class="btn block" data-act="export-json">Backup speichern (JSON)</button>
      <button class="btn sec block" data-act="import-json">Backup wiederherstellen</button></div>
    <h2>Erinnerungen</h2><div class="card">
      <p class="muted small" style="margin-top:0">Gebuchte Zahlungen als ganztägiger Termin am Fälligkeitstag in Google Kalender eintragen (die Hinweise kommen von den Benachrichtigungen deines Google-Kalenders). Beim Öffnen der App erscheint einmal pro Tag ein Hinweis auf Zahlungen, die in den nächsten 7 Tagen fällig oder überfällig sind.</p>
      ${remindable().length ? `<ul class="list gcal">${remindable().map(e => `<li class="row"><div class="row-main"><div class="row-title">${esc(e.text || e.cat || 'Zahlung')}${calTag(e)}</div><div class="row-sub">${fmtDate(e.date)} · ${esc(tripById(e.tripId)?.name || '')} · ${e.chf ? chf(e.chf) : 'Betrag offen'}</div></div>${gcalLink(e, '📅 Google', 'btn sec small')}</li>`).join('')}</ul>` : '<p class="muted small">Keine künftigen gebuchten Zahlungen.</p>'}
      <button class="btn sec block small" data-act="ics-all"${remindable().length ? '' : ' disabled'}>Alle als Kalenderdatei (.ics) teilen</button>
      ${window.Notification ? (Notification.permission === 'granted' ? '<p class="muted small" style="margin-bottom:0">✓ Mitteilungen beim Öffnen sind erlaubt.</p>' : `<button class="btn sec block" data-act="ask-notify">🔔 Mitteilungen beim Öffnen erlauben</button>`) : '<p class="muted small" style="margin-bottom:0">iOS-Mitteilungen gibt es nur in der App vom Home-Bildschirm (ab iOS 16.4); der Hinweis in der App erscheint trotzdem.</p>'}</div>
    <h2>Export / Import (CSV)</h2><div class="card">
      <button class="btn sec block" data-act="export-csv">Buchungen exportieren</button>
      <button class="btn sec block" data-act="export-trips-csv">Zusammenfassung exportieren</button>
      <button class="btn sec block" data-act="import-summary">Zusammenfassung importieren (Vorlage-CSV)</button>
      <button class="btn sec block" data-act="load-seed">Reisen aus eingebauter Vorlage laden</button></div>
    <h2>Listen</h2><div class="card">
      <p class="muted small" style="margin-top:0">Eine Zeile pro Eintrag. Die ersten 8 Kategorien und Zahlungsmittel haben in Diagrammen eigene Farben. Umbenennen ändert bestehende Buchungen nicht.</p>
      <label>Kategorien<textarea class="lines" data-list="categories">${esc(s.categories.join('\n'))}</textarea></label>
      <label>Zahlungsmittel<textarea class="lines" data-list="methods">${esc(s.methods.join('\n'))}</textarea></label>
      <label>Währungen (Kürzel)<textarea class="lines" data-list="currencies">${esc(s.currencies.join('\n'))}</textarea></label></div>
    <h2>Darstellung</h2><div class="card"><label style="margin-top:0">Design<select data-theme>${opts([['auto', 'Automatisch (System)'], ['light', 'Hell'], ['dark', 'Dunkel']], s.theme)}</select></label>
      <label>Buchungen sortieren nach<select data-sortby>${opts(SORTS, sortBy())}</select></label>
      <label>Neue Buchungen einfügen<select data-newpos>${opts([['date', 'Nach Datum einreihen'], ['top', 'Oben in der Liste'], ['bottom', 'Unten in der Liste']], s.newPos || 'date')}</select></label></div>
    <h2>Gefahrenzone</h2><div class="card"><button class="btn danger block" data-act="wipe">Alle Daten löschen</button></div>
    <p class="ver">Ferienbudget v${APP_VERSION} · ${S.trips.length} Reisen · ${S.entries.length} Buchungen</p>`;
  return { title: 'Einstellungen', html: h, back: '#/trips' };
}

/* =========================================================
   Router
   ========================================================= */
const routes = { trips: viewTrips, details: viewDetails, stats: viewStats, settings: viewSettings };
let lastHash = null;
/* Navigation ersetzt den Verlauf statt neue Einträge anzulegen: so gibt es nichts, wohin die iOS-Wischgeste vom Rand wechseln könnte. */
const nav = h => location.replace(h);
document.addEventListener('click', ev => {
  const a = ev.target.closest('a[href^="#/"]');
  if (a) { ev.preventDefault(); nav(a.getAttribute('href')); }
}, true);

/* Breite Bildschirme (iPad, Mac): Inhalt in Abschnitte (Überschrift + Karte) gliedern, CSS verteilt sie auf Spalten.
   Details: links Reise und Filter, rechts die Buchungsliste. */
function layoutView(name) {
  const v = $('#view');
  v.className = 'v-' + name;
  if (name === 'details') {
    const list = $('#elist', v); if (!list) return;
    const side = document.createElement('div'); side.className = 'pane-side';
    const mainP = document.createElement('div'); mainP.className = 'pane-main';
    [...v.children].forEach(c => (c === list || c.classList.contains('dfilt') ? mainP : side).appendChild(c)); // Filter gehören zur Liste
    v.append(side, mainP);
    return;
  }
  const kids = [...v.children]; if (kids.length < 2) return;
  let sec = null; const secs = [];
  for (const c of kids) {
    if (!sec || c.tagName === 'H2') { sec = document.createElement('section'); sec.className = 'vsec'; secs.push(sec); }
    sec.appendChild(c);
  }
  v.append(...secs);
}
let curView = '';
function render() {
  const raw = location.hash.replace(/^#\/?/, '');
  let [name0, arg] = raw.split('?')[0].split('/');
  /* ältere Adressen */
  if (name0 === 'home') name0 = 'trips';
  if (name0 === 'entries' || name0 === 'trip') name0 = 'details';
  if (name0 === 'due') { name0 = 'details'; setCurrentTrip(''); F.status = 'gebucht'; }
  if (name0 === 'details' && arg) { setCurrentTrip(arg); arg = undefined; history.replaceState(null, '', '#/details'); }
  const name = routes[name0] ? name0 : 'trips';
  const y = scrollY, changed = lastHash !== location.hash;
  lastHash = location.hash;
  F.vis = []; curView = name;
  const r = routes[name](arg);
  $('#title').textContent = r.title;
  $('#view').innerHTML = r.html;
  layoutView(name);
  $('#back').hidden = !r.back; $('#back').dataset.href = r.back || '';
  const tab = name === 'settings' ? '' : name;
  $$('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === tab));
  if (F.selView !== name) F.sel = null;
  $('#fab').hidden = name === 'settings' || name === 'stats' || !!F.sel;
  selBar();
  window.scrollTo(0, changed ? 0 : y);
  updateBadge();
}

/* =========================================================
   Formulare
   ========================================================= */
/* Wechselkurs (CHF je 1 Einheit) der Europäischen Zentralbank; für Datum in der Zukunft der aktuelle Kurs */
async function fetchRate(cur, date) {
  const day = date && date <= today() ? date : 'latest';
  const res = await fetch(`https://api.frankfurter.dev/v1/${day}?base=${encodeURIComponent(cur)}&symbols=CHF`);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const v = (await res.json()).rates?.CHF;
  if (!(v > 0)) throw new Error('Kein Kurs');
  return v;
}

/* ---------- Mehrfachauswahl: gemeinsam bearbeiten / löschen ---------- */
function selBar() {
  let b = $('#selbar');
  document.body.classList.toggle('selecting', !!F.sel);
  if (!F.sel) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('div'); b.id = 'selbar'; document.body.appendChild(b); }
  const n = F.sel.size, vis = F.vis.length;
  b.innerHTML = `<span class="seln">${n} gewählt</span>
    <button class="btn sec small" data-act="sel-all">${n && n >= vis ? 'Keine' : 'Alle'}</button>
    <button class="btn small" data-act="sel-edit"${n ? '' : ' disabled'}>Bearbeiten</button>
    <button class="btn danger small" data-act="sel-del"${n ? '' : ' disabled'}>Löschen</button>
    <button class="btn sec small" data-act="sel-mode" aria-label="Auswahl beenden">✕</button>`;
}
function openBulk() {
  const es = S.entries.filter(e => F.sel.has(e.id)); if (!es.length) return;
  const U = '__', keep = `<option value="${U}">– unverändert –</option>`;
  const trips0 = [...new Set(es.map(e => e.tripId))], one = trips0.length === 1 ? trips0[0] : '';
  const nOut = es.filter(e => e.type === 'ausgabe').length;
  const platforms = [...new Set([...S.entries.map(x => x.platform).filter(Boolean), ...DEFAULT_PLATFORMS])].sort((a, b) => a.localeCompare(b, 'de'));
  const people = [...new Set(S.entries.map(x => x.party).filter(Boolean))].sort();
  const html = `<form id="bf" autocomplete="off"><h2>${es.length} Buchungen bearbeiten</h2>
    <p class="muted small" style="margin-top:0">Nur geänderte Felder werden übernommen.</p>
    <label>Reise<select name="tripId">${keep}${opts(sortedTrips().map(t => [t.id, t.name]), '')}</select></label>
    <label id="bseg" class="${one && (tripById(one)?.segments || []).length ? '' : 'hide'}">Teilabschnitt<select name="segId">${keep}<option value="">– kein –</option>${one ? opts((tripById(one)?.segments || []).map(x => [x.id, x.name]), '') : ''}</select></label>
    <div class="grid2"><label>Kategorie<select name="cat">${keep}<option value="">– keine –</option>${opts(S.settings.categories, '')}</select></label>
    <label>Status<select name="status">${keep}<option value="geplant">Geplant (nicht gebucht)</option><option value="gebucht">Gebucht / erwartet</option><option value="bezahlt">Bezahlt / erhalten</option></select></label></div>
    <div class="grid2"><label>Zahlungsmittel<select name="method">${keep}<option value="">– keines –</option>${opts(S.settings.methods, '')}</select></label>
    <label>Datum<input type="date" name="date" min="2000-01-01" max="2099-12-31"></label></div>
    <div class="grid2"><label>Ereignis am<input type="date" name="evt" min="2000-01-01" max="2099-12-31"></label>
    <label>bis<input type="date" name="evtEnd" min="2000-01-01" max="2099-12-31"></label></div>
    ${nOut ? `<label>Buchungsplattform <span class="muted small">(nur Ausgaben)</span><input name="platform" list="platforms" placeholder="unverändert"></label>
    <datalist id="platforms">${platforms.map(p => `<option value="${esc(p)}">`).join('')}</datalist>` : ''}
    <label>Person / Gegenpartei<input name="party" list="parties" placeholder="unverändert"></label>
    <datalist id="parties">${people.map(p => `<option value="${esc(p)}">`).join('')}</datalist>
    <div class="btns"><button type="button" class="btn sec" data-act="close">Abbrechen</button><button class="btn" type="submit">Übernehmen</button></div></form>`;
  sheet(html, sh => {
    const f = $('#bf', sh), el = n => f.elements[n];
    el('tripId').addEventListener('change', () => {
      const tid = el('tripId').value === U ? one : el('tripId').value, segs = (tripById(tid)?.segments || []);
      el('segId').innerHTML = `${tid === one ? keep : ''}<option value="">– kein –</option>${opts(segs.map(x => [x.id, x.name]), '')}`;
      $('#bseg', f).classList.toggle('hide', !segs.length);
    });
    f.addEventListener('submit', ev => {
      ev.preventDefault();
      const v = n => el(n) ? el(n).value : U, bad = x => x && !/^20\d\d-/.test(x);
      if (bad(v('date')) || bad(v('evt')) || bad(v('evtEnd'))) { toast('Bitte das Jahr prüfen (2000–2099)'); return; }
      let n = 0, skip = 0;
      for (const e of es) {
        const before = JSON.stringify(e);
        if (v('tripId') !== U && v('tripId') !== e.tripId) { e.tripId = v('tripId'); e.segId = ''; delete e.ord; }
        if (!$('#bseg', f).classList.contains('hide') && v('segId') !== U) e.segId = v('segId');
        if (v('cat') !== U) e.cat = v('cat');
        if (v('method') !== U) e.method = v('method');
        if (v('status') !== U && v('status') !== kind(e)) {
          if (v('status') === 'bezahlt' && !(e.chf > 0)) skip++;
          else { e.status = v('status') === 'bezahlt' ? 'bezahlt' : 'geplant'; if (v('status') === 'geplant') e.plan = true; else delete e.plan; delete e.ord; }
        }
        if (v('date')) { if (e.date !== v('date')) delete e.ord; e.date = v('date'); }
        if (v('evt')) { if (e.evt !== v('evt')) delete e.ord; e.evt = v('evt'); }
        if (v('evtEnd') && e.evt && v('evtEnd') >= e.evt) e.evtEnd = v('evtEnd') === e.evt ? '' : v('evtEnd');
        if (e.type === 'ausgabe' && el('platform') && v('platform').trim()) e.platform = v('platform').trim();
        if (v('party').trim()) e.party = v('party').trim();
        if (JSON.stringify(e) !== before) n++;
      }
      save(); closeSheet(); F.sel = null; render();
      toast(`${n} Buchungen geändert${skip ? ` · ${skip} ohne Betrag nicht auf «bezahlt» gesetzt` : ''}`);
    });
  });
}
const segOptsHTML = (tripId, sel) => opts((tripById(tripId)?.segments || []).map(s => [s.id, s.name]), sel || '', '–');

function openEntry(id, preset = {}) {
  if (!S.trips.length) { toast('Bitte zuerst eine Reise anlegen'); return openTrip(null); }
  const old = id ? S.entries.find(e => e.id === id) : null;
  const e = old ? { ...old } : { type: 'ausgabe', status: 'bezahlt', tripId: (tripById(curTrip()) ? curTrip() : focusTrip().id), date: today(), cur: 'CHF', method: S.settings.methods[0], segId: (F.seg && F.seg !== '-' ? F.seg : ''), ...preset };
  const cur = e.cur || 'CHF';
  const curs = ['CHF', ...S.settings.currencies.filter(c => c !== 'CHF')];
  if (!curs.includes(cur)) curs.push(cur);
  const people = [...new Set(S.entries.map(x => x.party).filter(Boolean))].sort();
  const platforms = [...new Set([...S.entries.map(x => x.platform).filter(Boolean), ...DEFAULT_PLATFORMS])].sort((a, b) => a.localeCompare(b, 'de'));
  const html = `<form id="ef" autocomplete="off"><h2>${id ? 'Buchung bearbeiten' : 'Neue Buchung'}</h2>
    ${seg('type', [['ausgabe', 'Ausgabe'], ['eingang', 'Eingang']], e.type)}
    ${seg('status', KINDS, kind(e))}
    <label>Reise<select name="tripId">${opts(sortedTrips().map(t => [t.id, t.name]), e.tripId)}</select></label>
    <label id="seglab" class="${(tripById(e.tripId)?.segments || []).length ? '' : 'hide'}">Teilabschnitt<select name="segId">${segOptsHTML(e.tripId, e.segId)}</select></label>
    <label>Bezeichnung<input name="text" value="${esc(e.text || '')}" placeholder="z. B. Anzahlung Hotel"></label>
    <div class="grid2"><label>Kategorie<select name="cat">${opts(S.settings.categories, e.cat, '–')}</select></label>
    <label><span id="dlabel">Datum</span><input type="date" name="date" value="${esc(e.date)}" min="2000-01-01" max="2099-12-31" required></label></div>
    <div class="grid2"><label>Ereignis am <span class="muted small">(optional)</span><input type="date" name="evt" value="${esc(e.evt || '')}" min="2000-01-01" max="2099-12-31"></label>
    <label>bis <span class="muted small">(bei Dauer)</span><input type="date" name="evtEnd" value="${esc(e.evtEnd || '')}" min="2000-01-01" max="2099-12-31"></label></div>
    <div class="grid2"><label>Währung<select name="cur">${opts(curs, cur)}</select></label>
    <label class="fxr">Betrag (Fremdwährung)<input name="fx" inputmode="decimal" value="${e.fx ? e.fx : ''}"></label></div>
    <div class="grid2"><label class="fxr">Kurs (CHF je 1)<input name="rate" inputmode="decimal" value="${e.rate ? e.rate : ''}"></label>
    <label><span id="chflabel">Betrag CHF</span><input name="chf" inputmode="decimal" value="${e.chf ? e.chf : ''}"></label></div>
    <div class="fxr" style="margin-top:8px"><button type="button" class="btn sec small" id="getrate">Kurs vom Datum laden</button> <span class="muted small" id="rateinfo"></span></div>
    <label>Zahlungsmittel<select name="method">${opts(S.settings.methods, e.method, '–')}</select></label>
    <label>Person / Gegenpartei<input name="party" list="parties" value="${esc(e.party || '')}" placeholder="z. B. Andrina, Hotel"></label>
    <label id="platlab">Buchungsplattform<input name="platform" list="platforms" value="${esc(e.platform || '')}" placeholder="z. B. Booking.com, direkt"></label>
    <datalist id="platforms">${platforms.map(p => `<option value="${esc(p)}">`).join('')}</datalist>
    <datalist id="parties">${people.map(p => `<option value="${esc(p)}">`).join('')}</datalist>
    <label>Notiz<textarea name="note" rows="2">${esc(e.note || '')}</textarea></label>
    <div class="btns"><button type="button" class="btn sec" data-act="close">Abbrechen</button><button class="btn" type="submit">Speichern</button></div>
    ${id && kind(e) === 'gebucht' && e.date ? `<div style="margin-top:10px">${gcalLink(e, calState(e) === 'ok' ? `📅 Im Google Kalender eingetragen ✓ (fällig ${fmtDate(e.date)})` : calState(e) === 'old' ? `📅 Neu eintragen – Fälligkeit geändert (${fmtDate(e.cal)} → ${fmtDate(e.date)})` : `📅 In Google Kalender (fällig ${fmtDate(e.date)})`)}</div>
      <button type="button" class="btn sec block small" data-act="ics-one" data-id="${id}" style="margin-top:6px">Als Kalenderdatei (.ics) teilen</button>` : ''}
    ${id ? `<div class="btns"><button type="button" class="btn sec" data-act="dup" data-id="${id}">Duplizieren</button><button type="button" class="btn danger" data-act="del-entry" data-id="${id}">Löschen</button></div>` : ''}</form>`;
  sheet(html, sh => {
    const f = $('#ef', sh), el = n => f.elements[n];
    const sync = () => {
      const fx = el('cur').value !== 'CHF';
      $$('.fxr', f).forEach(x => x.classList.toggle('hide', !fx));
      const t = f.elements.type.value, s = f.elements.status.value;
      el('chf').required = s === 'bezahlt';
      $('#chflabel', f).textContent = s !== 'bezahlt' ? 'Betrag CHF (optional)' : 'Betrag CHF';
      el('chf').placeholder = s !== 'bezahlt' ? 'noch offen' : '';
      $('#platlab', f).classList.toggle('hide', t !== 'ausgabe');
      $('#dlabel', f).textContent = s === 'geplant' ? 'Geplant am' : t === 'eingang' ? (s === 'gebucht' ? 'Erwartet am' : 'Eingang am') : (s === 'gebucht' ? 'Fällig am' : 'Bezahlt am');
    };
    const loadRate = async manual => {
      const c = el('cur').value; if (c === 'CHF') return;
      const info = $('#rateinfo', f); info.textContent = 'Kurs wird geladen …';
      try {
        const r = await fetchRate(c, el('date').value);
        if (el('cur').value !== c) return;
        el('rate').value = +r.toPrecision(6); recalcChf();
        info.textContent = 'EZB-Kurs (frankfurter.dev)';
      } catch (err) {
        info.textContent = manual ? `Kurs für ${c} nicht verfügbar – bitte von Hand eingeben.` : '';
      }
    };
    const recalcChf = () => { const a = num(el('fx').value), r = num(el('rate').value); if (a > 0 && r > 0) el('chf').value = round2(a * r); };
    f.addEventListener('change', ev => {
      if (ev.target.name === 'tripId') {
        el('segId').innerHTML = segOptsHTML(el('tripId').value, '');
        $('#seglab', f).classList.toggle('hide', !(tripById(el('tripId').value)?.segments || []).length);
      }
      if (ev.target.name === 'cur' && el('cur').value !== 'CHF') {
        el('rate').value = S.settings.rates[el('cur').value] || '';
        recalcChf(); loadRate(false);
      }
      if (ev.target.name === 'date' && el('cur').value !== 'CHF' && !manual) loadRate(false); // neues Datum: Kurs dieses Tages (nicht, wenn von Hand erfasst)
      sync();
    });
    let manual = false; // Kurs oder CHF von Hand geändert (z. B. Bankkurs)
    let autoPlat = el('platform').value === '' ? '' : null; // null = von Hand gesetzt, nicht überschreiben
    const fillPlat = () => {
      if (autoPlat === null || el('platform').value !== autoPlat) return;
      const g = guessPlatform({ type: f.elements.type.value, text: el('text').value, note: el('note').value, cat: el('cat').value });
      el('platform').value = autoPlat = g;
    };
    f.addEventListener('change', ev => { if (['type', 'cat'].includes(ev.target.name)) fillPlat(); });
    f.addEventListener('input', ev => {
      if (ev.target.name === 'platform') autoPlat = el('platform').value ? null : '';
      if (ev.target.name === 'text' || ev.target.name === 'note') fillPlat();
      if (ev.target.name === 'rate' || ev.target.name === 'chf') manual = true;
      if (ev.target.name === 'fx' || ev.target.name === 'rate') recalcChf();
      if (ev.target.name === 'chf') { const a = num(el('fx').value), c = num(el('chf').value); if (a > 0 && c > 0) el('rate').value = +(c / a).toPrecision(6); }
    });
    $('#getrate', f).onclick = () => loadRate(true);
    sync();
    f.addEventListener('submit', ev => {
      ev.preventDefault();
      const badYear = v => v && !/^20\d\d-/.test(v); // Tippfehler wie 0027 statt 2027 abfangen
      if (badYear(el('date').value) || badYear(el('evt').value) || badYear(el('evtEnd').value)) { toast('Bitte das Jahr prüfen (2000–2099)'); return; }
      if (el('evtEnd').value && !el('evt').value) { toast('Bitte zuerst den Beginn («Ereignis am») eingeben'); return; }
      if (el('evtEnd').value && el('evtEnd').value < el('evt').value) { toast('Das Ende liegt vor dem Beginn'); return; }
      const kd = f.elements.status.value, planned = kd !== 'bezahlt', raw = el('chf').value.trim();
      const c = planned && !raw ? 0 : num(el('chf').value);
      if (planned ? !(c >= 0) : !(c > 0)) { toast('Bitte einen Betrag in CHF eingeben'); return; }
      const curv = el('cur').value;
      const rec = {
        id: old?.id || uid(), tripId: el('tripId').value, type: f.elements.type.value, status: planned ? 'geplant' : 'bezahlt', plan: kd === 'geplant',
        text: el('text').value.trim(), cat: el('cat').value, date: el('date').value, evt: el('evt').value || '', evtEnd: (el('evt').value && el('evtEnd').value !== el('evt').value && el('evtEnd').value) || '', cur: curv,
        fx: curv !== 'CHF' ? num(el('fx').value) || 0 : 0, rate: curv !== 'CHF' ? num(el('rate').value) || 0 : 0,
        chf: round2(c), segId: (tripById(el('tripId').value)?.segments || []).length ? el('segId').value : '', method: el('method').value, party: el('party').value.trim(), note: el('note').value.trim(),
        platform: f.elements.type.value === 'ausgabe' ? el('platform').value.trim() : ''
      };
      if (curv !== 'CHF' && rec.rate) S.settings.rates[curv] = rec.rate;
      if (old && (old.date !== rec.date || kind(old) !== kd || (old.evt || '') !== rec.evt)) delete old.ord; // neues Datum/Status: wieder nach Datum einreihen
      if (!rec.plan) delete rec.plan;
      if (old) { delete old.plan; Object.assign(old, rec); } else { S.entries.push(rec); placeNew(rec); }
      save(); closeSheet(); render(); toast('Gespeichert');
    });
    el('text').focus();
  });
}

const segRowHTML = s => `<div class="segrow" data-id="${esc(s.id)}"><input class="sn" placeholder="Name, z. B. Philippinen" value="${esc(s.name || '')}">
  <div class="grid2"><label>Von<input type="date" class="ss" value="${esc(s.start || '')}"></label><label>Bis<input type="date" class="se" value="${esc(s.end || '')}"></label></div>
  <div class="segbtns"><button type="button" class="btn sec small" data-mvseg="-1" aria-label="Nach oben">▲</button><button type="button" class="btn sec small" data-mvseg="1" aria-label="Nach unten">▼</button>
  <button type="button" class="btn danger small" data-rmseg>Entfernen</button></div></div>`;

function openTrip(id) {
  const old = id ? tripById(id) : null;
  const t = old || { name: '', start: '', end: '', persons: 2, budget: '', notes: '', legacyTotal: '' };
  const hasExp = old && tripEntries(old.id).some(e => e.type === 'ausgabe');
  sheet(`<form id="tf" autocomplete="off"><h2>${old ? 'Reise bearbeiten' : 'Neue Reise'}</h2>
    <label>Name<input name="name" value="${esc(t.name)}" required placeholder="z. B. Malediven 27"></label>
    <div class="grid2"><label>Beginn<input type="date" name="start" value="${esc(t.start)}" required></label><label>Ende<input type="date" name="end" value="${esc(t.end)}" required></label></div>
    <div class="grid2"><label>Personen<input name="persons" inputmode="numeric" value="${t.persons || ''}" required></label><label>Budget CHF (optional)<input name="budget" inputmode="decimal" value="${t.budget || ''}"></label></div>
    <label>Gruppe (optional)<input name="group" list="groups" value="${esc(t.group || '')}" placeholder="automatisch: ${esc(autoGroup(t.name || 'Name'))}"></label>
    <datalist id="groups">${[...new Set(S.trips.map(tripGroup))].sort().map(g => `<option value="${esc(g)}">`).join('')}</datalist>
    ${hasExp ? '' : `<label>Pauschale Gesamtkosten CHF (nur ohne erfasste Ausgaben)<input name="legacy" inputmode="decimal" value="${t.legacyTotal || ''}"></label>`}
    <label>Notiz<textarea name="notes" rows="2">${esc(t.notes || '')}</textarea></label>
    <div class="muted" style="margin-top:16px;font-weight:600">Teilabschnitte (optional)</div>
    <div id="segs">${(t.segments || []).map(segRowHTML).join('')}</div>
    <button type="button" class="btn sec small" id="addseg" style="margin-top:8px">+ Teilabschnitt</button>
    <div class="btns"><button type="button" class="btn sec" data-act="close">Abbrechen</button><button class="btn" type="submit">Speichern</button></div>
    ${old ? `<div class="btns"><button type="button" class="btn danger" data-act="del-trip" data-id="${old.id}">Reise löschen</button></div>` : ''}</form>`, sh => {
    const f = $('#tf', sh);
    $('#addseg', f).onclick = () => { $('#segs', f).insertAdjacentHTML('beforeend', segRowHTML({ id: uid() })); $$('.sn', f).pop().focus(); };
    f.addEventListener('click', ev => {
      const b = ev.target.closest('[data-rmseg]'); if (b) { b.closest('.segrow').remove(); return; }
      const m = ev.target.closest('[data-mvseg]'); if (!m) return;
      const r = m.closest('.segrow'), up = m.dataset.mvseg === '-1', o = up ? r.previousElementSibling : r.nextElementSibling;
      if (!o) return;
      up ? o.before(r) : o.after(r);
      m.focus(); r.scrollIntoView({ block: 'nearest' });
    });
    f.addEventListener('submit', ev => {
      ev.preventDefault();
      const g = n => f.elements[n]?.value ?? '';
      if (g('end') < g('start')) { toast('Das Ende liegt vor dem Beginn'); return; }
      const segments = $$('.segrow', f).map(r => ({ id: r.dataset.id, name: $('.sn', r).value.trim(), start: $('.ss', r).value, end: $('.se', r).value })).filter(s => s.name);
      if (segments.some(s => s.start && s.end && s.end < s.start)) { toast('Ein Teilabschnitt endet vor seinem Beginn'); return; }
      const rec = { segments, id: old?.id || uid(), name: g('name').trim(), start: g('start'), end: g('end'), persons: Math.max(parseInt(g('persons'), 10) || 1, 1), budget: num(g('budget')) || 0, group: g('group').trim(), notes: g('notes').trim(), legacyTotal: f.elements.legacy ? (num(g('legacy')) || 0) : (old?.legacyTotal || 0) };
      const keep = new Set(segments.map(s => s.id));
      S.entries.forEach(e => { if (e.tripId === rec.id && e.segId && !keep.has(e.segId)) e.segId = ''; });
      if (old) Object.assign(old, rec); else S.trips.push(rec);
      save(); closeSheet(); if (!old) nav('#/details/' + rec.id); else render(); toast('Gespeichert');
    });
    $('input[name=name]', f).focus();
  });
}

function openPay(id) {
  const e = S.entries.find(x => x.id === id); if (!e) return;
  const inc = e.type === 'eingang', fxp = e.cur && e.cur !== 'CHF' && e.fx > 0; // Fremdwährung: Kurs vom Zahltag
  let rate = 0;
  sheet(`<form id="pf"><h2>${inc ? 'Eingang bestätigen' : 'Als bezahlt markieren'}</h2>
    <p class="muted" style="margin:0">${esc(e.text || e.cat || '')}${e.chf ? ` · <b>${chf(e.chf)}</b>` : ''}</p>
    ${e.chf || fxp ? '' : '<label>Betrag CHF<input name="chf" inputmode="decimal" required></label>'}
    <label>${inc ? 'Eingegangen am' : 'Bezahlt am'}<input type="date" name="date" value="${today()}" required></label>
    ${fxp ? `<div class="grid2"><label>Kurs (CHF je 1 ${esc(e.cur)})<input name="prate" inputmode="decimal" value="${e.rate || ''}" required></label>
      <label>Betrag CHF<input name="pchf" inputmode="decimal" value="${e.chf || ''}" required></label></div>
      <p class="muted small" id="pfx" style="margin:6px 0 0">${esc(e.cur)} ${nf2.format(e.fx)} · Kurs wird geladen …</p>` : ''}
    <label>Zahlungsmittel<select name="method">${opts(S.settings.methods, e.method, '–')}</select></label>
    <div class="btns"><button type="button" class="btn sec" data-act="close">Abbrechen</button><button class="btn" type="submit">Bestätigen</button></div></form>`, sh => {
    const pf = $('#pf', sh);
    let manual = false; // Bankkurs von Hand: nicht mehr überschreiben
    const P = pf.elements;
    const load = async () => {
      if (!fxp || manual) return;
      const d = P.date.value, info = $('#pfx', sh);
      info.textContent = `${e.cur} ${nf2.format(e.fx)} · Kurs wird geladen …`;
      try {
        const r = await fetchRate(e.cur, d);
        if (P.date.value !== d || manual) return;
        rate = +r.toPrecision(6);
        P.prate.value = rate; P.pchf.value = round2(e.fx * rate);
        info.textContent = `${e.cur} ${nf2.format(e.fx)} · EZB-Kurs vom ${fmtDate(d)} · bisher ${chf(e.chf)} · Kurs oder CHF anpassbar (z. B. Bankkurs)`;
      } catch { info.textContent = `${e.cur} ${nf2.format(e.fx)} · EZB-Kurs nicht verfügbar · Kurs oder CHF von Hand anpassen`; }
    };
    if (fxp) pf.addEventListener('input', ev => {
      const n = ev.target.name; if (n !== 'prate' && n !== 'pchf') return;
      manual = true; $('#pfx', sh).textContent = `${e.cur} ${nf2.format(e.fx)} · Kurs von Hand`;
      if (n === 'prate') { const k = num(P.prate.value); if (k > 0) P.pchf.value = round2(e.fx * k); }
      else { const c = num(P.pchf.value); if (c > 0) P.prate.value = +(c / e.fx).toPrecision(6); }
    });
    P.date.addEventListener('change', load); load();
    pf.addEventListener('submit', ev => {
      ev.preventDefault();
      const f = ev.target.elements;
      if (fxp) {
        const k = num(f.prate.value), c = num(f.pchf.value);
        if (!(k > 0) || !(c > 0)) { toast('Bitte Kurs und Betrag in CHF prüfen'); return; }
        e.rate = k; e.chf = round2(c); S.settings.rates[e.cur] = k;
      }
      if (f.chf) { const c = num(f.chf.value); if (!(c > 0)) { toast('Bitte einen Betrag in CHF eingeben'); return; } e.chf = round2(c); }
      e.status = 'bezahlt'; delete e.plan; e.date = f.date.value; e.method = f.method.value; delete e.ord;
      save(); closeSheet(); render(); toast(inc ? 'Eingang verbucht' : 'Als bezahlt verbucht');
    });
  });
}

/* =========================================================
   Dateien: Export / Import
   ========================================================= */
/* ---------- Erinnerungen: Kalender (.ics) und Mitteilung beim Öffnen ---------- */
const icsEsc = v => String(v || '').replace(/[\\;,]/g, m => '\\' + m).replace(/\r?\n/g, '\\n');
const icsDate = d => d.replace(/-/g, '');
function icsEvent(e) {
  const t = tripById(e.tripId), amt = e.chf ? chf(e.chf) : 'Betrag offen';
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const desc = [t?.name, amt, e.cur && e.cur !== 'CHF' && e.fx ? `${e.cur} ${nf2.format(e.fx)}` : '', e.method, e.platform ? 'via ' + e.platform : '', e.note].filter(Boolean).join('\n');
  const title = `${e.type === 'eingang' ? 'Erwartet' : 'Fällig'}: ${e.text || e.cat || 'Zahlung'} (${amt})`;
  return ['BEGIN:VEVENT', `UID:${e.id}@ferienbudget`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${icsDate(e.date)}`, `DTEND;VALUE=DATE:${icsDate(addDays(e.date, 1))}`,
    `SUMMARY:${icsEsc(title)}`, `DESCRIPTION:${icsEsc(desc)}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsEsc(title)}`, 'TRIGGER:-PT15H', 'END:VALARM', // Vortag 9 Uhr
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsEsc(title)}`, 'TRIGGER:PT9H', 'END:VALARM', // Fälligkeitstag 9 Uhr
    'END:VEVENT'].join('\r\n');
}
function openIcs(list, name) {
  if (!list.length) { toast('Keine gebuchten Zahlungen mit Fälligkeit'); return; }
  const txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ferienbudget//DE', 'CALSCALE:GREGORIAN', ...list.map(icsEvent), 'END:VCALENDAR'].join('\r\n');
  // iPhone/iPad: Teilen-Menü mit der .ics-Datei (CalenGoo, «In Dateien sichern» …); Mac: Download, öffnet den Kalender
  saveFile(name, 'text/calendar', txt);
}
/* Google Kalender: Link öffnet den ausgefüllten Termin (ganztägig am Fälligkeitstag) */
function gcalUrl(e) {
  const t = tripById(e.tripId), amt = e.chf ? chf(e.chf) : 'Betrag offen';
  const title = `${e.type === 'eingang' ? 'Erwartet' : 'Fällig'}: ${e.text || e.cat || 'Zahlung'} (${amt})`;
  const details = [t?.name, amt, e.cur && e.cur !== 'CHF' && e.fx ? `${e.cur} ${nf2.format(e.fx)}` : '', e.method, e.platform ? 'via ' + e.platform : '', e.note, '(aus Ferienbudget)'].filter(Boolean).join('\n');
  const q = new URLSearchParams({ action: 'TEMPLATE', text: title, dates: `${icsDate(e.date)}/${icsDate(addDays(e.date, 1))}`, details });
  return 'https://calendar.google.com/calendar/render?' + q.toString();
}
const gcalLink = (e, label, cls = 'btn sec block') => `<a class="${cls}" href="${esc(gcalUrl(e))}" target="_blank" rel="noopener" data-gcal="${e.id}">${label}</a>`;
/* Markierung «im Kalender eingetragen»: e.cal = Fälligkeitsdatum, für das der Termin erstellt wurde */
const calState = e => !e.cal ? '' : e.cal === e.date ? 'ok' : 'old';
const calTag = e => kind(e) !== 'gebucht' ? '' : { ok: ' <span class="tag cal" title="Im Kalender eingetragen">📅 ✓</span>', old: ' <span class="tag calold" title="Fälligkeit seit dem Eintrag geändert">📅 Datum geändert</span>' }[calState(e)] || '';
function markCal(list) { list.forEach(e => { e.cal = e.date; }); save(); setTimeout(render, 300); }
const remindable = () => S.entries.filter(e => kind(e) === 'gebucht' && e.date >= today()).sort((a, b) => a.date.localeCompare(b.date));
/* Beim Öffnen: einmal pro Tag auf überfällige und bald fällige gebuchte Zahlungen hinweisen */
async function dueNotice() {
  const d = today(), lim = addDays(d, 7);
  const due = S.entries.filter(e => kind(e) === 'gebucht' && e.type === 'ausgabe' && e.date <= lim).sort((a, b) => a.date.localeCompare(b.date));
  if (!due.length || S.settings.notifyDay === d) return;
  S.settings.notifyDay = d; save();
  const late = due.filter(e => e.date < d).length, sum = due.reduce((a, e) => a + e.chf, 0);
  const head = `${due.length} Zahlung${due.length > 1 ? 'en' : ''} ${late ? `(${late} überfällig) ` : ''}fällig bis ${fmtDate(lim)}: ${chf(sum, false)}`;
  const body = due.slice(0, 5).map(e => `${fmtDate(e.date)} ${e.text || e.cat} ${e.chf ? chf(e.chf, false) : ''}`).join('\n') + (due.length > 5 ? `\n… und ${due.length - 5} weitere` : '');
  toast(head + ' – hier tippen', () => actions['open-due']());
  try {
    if (window.Notification && Notification.permission === 'granted') {
      const reg = await navigator.serviceWorker?.ready;
      if (reg) reg.showNotification('Ferienbudget: ' + head, { body, tag: 'due', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png' });
    }
  } catch { /* optional */ }
}
async function askNotify() {
  if (!window.Notification) { toast('Mitteilungen gehen nur in der App vom Home-Bildschirm (ab iOS 16.4)'); return; }
  const r = await Notification.requestPermission();
  S.settings.notifyDay = ''; save(); render();
  toast(r === 'granted' ? 'Mitteilungen erlaubt' : 'Mitteilungen nicht erlaubt (in den iOS-Einstellungen änderbar)');
  if (r === 'granted') dueNotice();
}

async function saveFile(name, mime, text) {
  const blob = new Blob([text], { type: mime });
  const file = new File([blob], name, { type: mime });
  try {
    if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file] }); return true; // ohne title/text: sonst legt iOS zusätzlich eine .txt ab
    }
  } catch (e) { if (e.name === 'AbortError') return false; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return true;
}
function pickFile(accept, cb) {
  const inp = document.createElement('input');
  inp.type = 'file'; inp.accept = accept; inp.style.display = 'none';
  inp.onchange = async () => { const f = inp.files[0]; inp.remove(); if (f) cb(await f.text(), f); };
  document.body.appendChild(inp); inp.click();
}

async function exportJSON() {
  const ok = await saveFile(`Ferienbudget-Backup-${today()}.json`, 'application/json', JSON.stringify({ app: 'Ferienbudget', appVersion: APP_VERSION, exportedAt: new Date().toISOString(), data: S }, null, 1));
  if (ok) { S.settings.lastBackup = new Date().toISOString(); save(); render(); toast('Backup gespeichert'); }
}
function importJSON() {
  pickFile('.json,application/json', txt => {
    try {
      const j = JSON.parse(txt), d = j.data || j;
      if (!Array.isArray(d.trips) || !Array.isArray(d.entries)) throw new Error('Kein gültiges Backup');
      if (!confirm(`Backup mit ${d.trips.length} Reisen und ${d.entries.length} Buchungen laden?\nDie aktuellen Daten werden ersetzt.`)) return;
      S = migrate(d); save(); applyTheme(); render(); toast('Backup wiederhergestellt');
    } catch (e) { toast('Import fehlgeschlagen: ' + e.message); }
  });
}
async function exportCSV() {
  const head = ['Reise', 'Teilabschnitt', 'Datum', 'Ereignis', 'Ereignis bis', 'Typ', 'Status', 'Bezeichnung', 'Kategorie', 'Zahlungsmittel', 'Person', 'Buchungsplattform', 'Währung', 'Betrag Währung', 'Kurs', 'CHF', 'Notiz'];
  const rows = [...S.entries].sort((a, b) => a.date.localeCompare(b.date)).map(e => [tripById(e.tripId)?.name || '', segById(tripById(e.tripId), e.segId)?.name || '', fmtDate(e.date), e.evt ? fmtDate(e.evt) : '', e.evtEnd ? fmtDate(e.evtEnd) : '', e.type === 'eingang' ? 'Eingang' : 'Ausgabe', kind(e), e.text, e.cat, e.method, e.party, e.platform || '', e.cur, e.fx || '', e.rate || '', e.chf.toFixed(2), e.note]);
  await saveFile(`Ferienbudget-Buchungen-${today()}.csv`, 'text/csv;charset=utf-8', '\uFEFF' + [head, ...rows].map(r => r.map(csvCell).join(';')).join('\r\n'));
}
async function exportTripsCSV() {
  const head = ['Reise', 'Jahr', 'Beginn', 'Ende', 'Tage', 'Pers.', 'Kosten Total', 'Preis / Pers. und Woche', 'Preis / Pers. und Tag', 'Preis / Pers. total'];
  const rows = sortedTrips().map(t => { const s = tripStats(t); return [t.name, (t.start || '').slice(0, 4), fmtDate(t.start), fmtDate(t.end), s.days + 'T', s.persons, Math.round(s.cost), Math.round(s.perWeek), Math.round(s.perDay), Math.round(s.perPers)]; });
  await saveFile(`Ferienbudget-Reisen-${today()}.csv`, 'text/csv;charset=utf-8', '\uFEFF' + [head, ...rows].map(r => r.map(csvCell).join(';')).join('\r\n'));
}
/* Vorlage-Buchungen einmalig ergänzen (nur wenn die Reise existiert; gelöschte kommen nicht zurück) */
function applySeedEntries() {
  const done = S.settings.seededKeys || (S.settings.seededKeys = []);
  let n = 0;
  for (const s of SEED_ENTRIES) {
    if (done.includes(s.key)) continue;
    const t = S.trips.find(x => x.name === s.trip);
    if (!t) continue;
    S.entries.push({ id: uid(), tripId: t.id, type: s.type, status: s.status, text: s.text, cat: s.cat || '', date: s.date, cur: 'CHF', fx: 0, rate: 0, chf: s.chf, method: s.method || '', party: s.party || '', note: s.note || '' });
    done.push(s.key); n++;
  }
  for (const p of SEED_PATCHES) {
    if (done.includes(p.key)) continue;
    const t = S.trips.find(x => x.name === p.trip);
    if (!t) continue;
    const e = S.entries.find(x => x.tripId === t.id && x.text === p.text && x.type === p.type);
    if (e && e.status === p.from.status && e.date === p.from.date) Object.assign(e, p.set);
    done.push(p.key); n++;
  }
  n += applySeedDetail();
  n += applySeedFixes();
  if (n) save();
  return n;
}
/* Einzelbuchungen aller Tabellenblätter: je Reise einmal, nur wenn die Reise noch keine Buchungen hat */
function applySeedDetail() {
  if (typeof SEED_DETAIL === 'undefined') return 0;
  const done = S.settings.seededKeys || (S.settings.seededKeys = []);
  let n = 0;
  for (const [name, d] of Object.entries(SEED_DETAIL)) {
    const key = 'detail:' + name;
    if (done.includes(key)) continue;
    const t = S.trips.find(x => x.name === name);
    if (!t) continue;
    done.push(key);
    if (S.entries.some(e => e.tripId === t.id)) continue;
    const segIds = {};
    if (d.segs && d.segs.length) {
      t.segments = t.segments || [];
      for (const nm of d.segs) {
        let sg = t.segments.find(x => x.name === nm);
        if (!sg) { sg = { id: uid(), name: nm, start: '', end: '' }; t.segments.push(sg); }
        segIds[nm] = sg.id;
      }
    }
    for (const r of d.rows) {
      const [ty, st, date, text, cat, method0, chfv, cur, fx, seg, note] = r, method = METHOD_RENAMES[method0] || method0;
      if (cat && !S.settings.categories.includes(cat)) S.settings.categories.push(cat);
      if (method && !S.settings.methods.includes(method)) S.settings.methods.push(method);
      if (cur && cur !== 'CHF' && !S.settings.currencies.includes(cur)) S.settings.currencies.push(cur);
      S.entries.push({ id: uid(), tripId: t.id, segId: segIds[seg] || '', type: ty === 'e' ? 'eingang' : 'ausgabe', status: st === 'g' ? 'geplant' : 'bezahlt', date, text, cat: cat || '', cur: cur || 'CHF', fx: fx || 0, rate: fx ? Math.round(chfv / fx * 1e6) / 1e6 : 0, chf: chfv, method: method || '', party: '', note: note || '' });
      n++;
    }
    if (d.notes) t.notes = t.notes ? t.notes + '\n' + d.notes.replace(/ \| /g, '\n') : d.notes.replace(/ \| /g, '\n');
  }
  return n;
}
/* Korrekturen: Notizzeilen entfernen, leere Abschnitte entfernen, geplante Buchungen ohne Preis ergänzen */
function renameMethods() {
  const m = S.settings.methods;
  for (const [a, b] of Object.entries(METHOD_RENAMES)) {
    const i = m.indexOf(a);
    if (i >= 0) { if (m.includes(b)) m.splice(i, 1); else m[i] = b; }
    S.entries.forEach(e => { if (e.method === a) e.method = b; });
  }
}
function applySeedFixes() {
  if (typeof SEED_FIXES === 'undefined') return 0;
  const done = S.settings.seededKeys || (S.settings.seededKeys = []);
  let n = 0;
  for (const f of SEED_FIXES) {
    if (done.includes(f.key)) continue;
    if (f.renameMethods) { renameMethods(); done.push(f.key); n++; continue; }
    if (f.fixYears) { // zweistellige Jahre (z. B. 0027) → 2027
      const fix = v => (/^00\d\d-/.test(v || '') ? '20' + v.slice(2) : v);
      S.entries.forEach(e => { e.date = fix(e.date); if (e.evt) e.evt = fix(e.evt); if (e.evtEnd) e.evtEnd = fix(e.evtEnd); });
      done.push(f.key); n++; continue;
    }
    if (f.planNoPrice) { // offene Buchungen ohne Betrag = noch nicht gebucht (neue Art «geplant»)
      if (!S.trips.length) continue;
      S.entries.forEach(e => { if (e.status === 'geplant' && !(e.chf > 0)) e.plan = true; });
      done.push(f.key); n++; continue;
    }
    if (f.guessPlatform) { // Buchungsplattform einmalig aus Bezeichnung/Notiz ergänzen; Airlines mit IATA-Code
      if (!S.trips.length) continue;
      S.entries.forEach(e => {
        const a = AIRLINES.find(x => x[0] === e.platform); if (a) e.platform = airlineLabel(a);
        if (e.type === 'ausgabe' && !e.platform) { const g = guessPlatform(e); if (g) e.platform = g; }
      });
      done.push(f.key); n++; continue;
    }
    if (f.recat) { // Kategorien korrigieren: [Reise, Text, alte Kat., neue Kat.] – nur wenn noch unverändert
      if (!S.trips.length) continue; // noch keine Reisen geladen
      for (const [trip, text, from, to] of f.recat) {
        const t = S.trips.find(x => x.name === trip); if (!t) continue;
        S.entries.forEach(e => { if (e.tripId === t.id && e.text === text && (e.cat || '') === from) e.cat = to; });
      }
      done.push(f.key); n++; continue;
    }
    const t = S.trips.find(x => x.name === f.trip);
    if (!t) continue;
    if (t.notes && f.dropNotes) t.notes = t.notes.split('\n').filter(l => !f.dropNotes.some(d => l.startsWith(d))).join('\n').trim();
    for (const nm of f.dropSegs || []) {
      const sg = (t.segments || []).find(x => x.name === nm);
      if (sg && !S.entries.some(e => e.segId === sg.id)) t.segments = t.segments.filter(x => x !== sg);
    }
    for (const a of f.add || []) {
      if (S.entries.some(e => e.tripId === t.id && (e.text === a.text || (a.skipIf && e.type === (a.type || 'ausgabe') && e.cat === a.skipIf.cat && e.chf === a.skipIf.chf)))) continue;
      let segId = '';
      if (a.seg) {
        t.segments = t.segments || [];
        let sg = t.segments.find(x => x.name === a.seg);
        if (!sg) { sg = { id: uid(), name: a.seg, start: '', end: '' }; t.segments.push(sg); }
        segId = sg.id;
      }
      S.entries.push({ id: uid(), tripId: t.id, segId, type: a.type || 'ausgabe', status: a.status || 'geplant', ...(a.status || a.chf ? {} : { plan: true }), date: a.date, text: a.text, cat: a.cat || '', cur: 'CHF', fx: 0, rate: 0, chf: a.chf || 0, method: a.method || '', party: '', note: a.note || '' });
    }
    done.push(f.key); n++;
  }
  return n;
}
function addTrips(list) {
  let n = 0;
  for (const t of list) {
    if (!t.name || !t.start || !t.end) continue;
    if (S.trips.some(x => x.name === t.name && x.start === t.start)) continue;
    S.trips.push({ id: uid(), name: t.name, start: t.start, end: t.end, persons: t.persons || 1, budget: 0, notes: '', legacyTotal: t.legacyTotal || 0 }); n++;
  }
  const m = applySeedEntries();
  save(); render();
  toast(n || m ? `${n} Reisen und ${m} Buchungen übernommen` : 'Nichts Neues gefunden (bereits vorhanden)');
}
function importSummary() {
  pickFile('.csv,text/csv', txt => {
    const rows = parseCSV(txt), hdr = (rows[0] || []).map(h => h.trim().toLowerCase());
    const ix = n => hdr.findIndex(h => h === n.toLowerCase());
    const iN = ix('Reise'), iB = ix('Beginn'), iE = ix('Ende'), iP = ix('Pers.'), iK = ix('Kosten Total');
    if ([iN, iB, iE, iP, iK].some(i => i < 0)) { toast('Spalten nicht erkannt (Reise, Beginn, Ende, Pers., Kosten Total)'); return; }
    addTrips(rows.slice(1).map(r => ({ name: (r[iN] || '').trim(), start: parseDE(r[iB]), end: parseDE(r[iE]), persons: parseInt(r[iP], 10) || 1, legacyTotal: Math.max(parseMoney(r[iK]) || 0, 0) })));
  });
}

/* =========================================================
   Events
   ========================================================= */
const actions = {
  go: el => { nav(el.dataset.href); },
  close: () => closeSheet(),
  'new-entry': el => openEntry(null, { ...(el.dataset.trip ? { tripId: el.dataset.trip } : {}), ...(el.dataset.planned ? { status: 'geplant', date: addDays(today(), 7) } : {}) }),
  'edit-entry': el => openEntry(el.dataset.id),
  pay: el => openPay(el.dataset.id),
  dup: el => { const e = S.entries.find(x => x.id === el.dataset.id); if (!e) return; closeSheet(); openEntry(null, { ...e, id: undefined, status: 'geplant' }); },
  mv: el => moveEntry(el.dataset.id, +el.dataset.dir),
  order: () => { if (noManual() && !F.order) { toast(groupBy() ? 'Manuelle Reihenfolge nicht bei Gruppierung' : 'Manuelle Reihenfolge nur bei Sortierung nach Datum'); return; } F.order = !F.order; F.sel = null; render(); },
  'sort-menu': () => openSortMenu(),
  'm-rev': () => { actions.rev(); openSortMenu(); },
  'grp-toggle': el => { const c = S.settings.grpClosed ||= {}, k = el.dataset.k; if (c[k]) delete c[k]; else c[k] = true; save(); render(); },
  'grp-all': el => { const c = S.settings.grpClosed ||= {}, open = el.dataset.open === '1';
    groupLists(splitLists(filteredEntries()).all).forEach(g => { const k = groupBy() + ':' + g.name; if (open) delete c[k]; else c[k] = true; }); save(); render(); },
  'm-group': el => { S.settings.groupBy = el.dataset.v; F.order = false; save(); render(); openSortMenu(); },
  'm-order': () => { if (groupBy()) { toast('Manuelle Reihenfolge nicht bei Gruppierung'); return; } if (valueSort()) { toast('Manuelle Reihenfolge nur bei Sortierung nach Datum'); return; } closeSheet(); F.order = false; actions.order(); },
  'm-sel': () => { closeSheet(); F.sel = null; actions['sel-mode'](); },
  'm-one': () => { if (groupBy()) { toast('Zuerst Gruppierung auf «Keine» stellen'); return; } closeSheet(); actions.onelist(); },
  sortby: el => { const n = setSortBy(el.dataset.v); closeSheet(); render(); toast(`Sortiert nach ${SORTS.find(x => x[0] === el.dataset.v)[1]}${n ? ' · manuelle Reihenfolge zurückgesetzt' : ''}`); },
  'sel-mode': () => { F.sel = F.sel ? null : new Set(); F.selView = curView; F.order = false; render(); },
  'sel-toggle': el => { const id = el.dataset.id; F.sel.has(id) ? F.sel.delete(id) : F.sel.add(id); el.classList.toggle('on', F.sel.has(id)); $('.chk', el).textContent = F.sel.has(id) ? '✓' : ''; selBar(); },
  'sel-all': () => { const ids = F.vis; F.sel = F.sel.size >= ids.length ? new Set() : new Set(ids); render(); },
  'sel-edit': () => openBulk(),
  'ics-one': el => { const e = S.entries.find(x => x.id === el.dataset.id); if (e) { markCal([e]); openIcs([e], `Erinnerung-${(e.text || 'Zahlung').replace(/[^\w-]+/g, '_').slice(0, 40)}.ics`); } },
  'ics-all': () => { markCal(remindable()); openIcs(remindable(), `Ferienbudget-Faelligkeiten-${today()}.ics`); },
  'ask-notify': () => askNotify(),
  'sel-del': () => { const n = F.sel.size; if (!n || !confirm(`${n} Buchungen löschen?`)) return; S.entries = S.entries.filter(e => !F.sel.has(e.id)); F.sel = null; save(); render(); toast(`${n} gelöscht`); },
  onelist: () => { S.settings.oneList = !S.settings.oneList; F.order = false; save(); render(); toast(S.settings.oneList ? 'Eine Liste: geplant weiss, gebucht rot, bezahlt grün' : 'Getrennt: Geplant, Gebucht, Bezahlt'); },
  rev: () => { S.settings.rev = !S.settings.rev; save(); render(); toast(S.settings.rev ? 'Sortierung umgekehrt' : 'Sortierung normal'); },
  'del-entry': el => { if (confirm('Buchung löschen?')) { S.entries = S.entries.filter(e => e.id !== el.dataset.id); save(); closeSheet(); render(); toast('Gelöscht'); } },
  'toggle-segs': () => { S.settings.segsHidden = !S.settings.segsHidden; save(); render(); },
  'seg-filter': el => { F.seg = el.dataset.id; F.limit = 100; render(); },
  'open-due': () => { setCurrentTrip(''); F.status = 'gebucht'; nav('#/details'); render(); },
  'new-trip': () => openTrip(null),
  'edit-trip': el => openTrip(el.dataset.id),
  'del-trip': el => {
    const n = tripEntries(el.dataset.id).length;
    if (confirm(`Reise${n ? ` und ${n} Buchungen` : ''} löschen?`)) { S.trips = S.trips.filter(t => t.id !== el.dataset.id); S.entries = S.entries.filter(e => e.tripId !== el.dataset.id); if (S.settings.currentTrip === el.dataset.id) S.settings.currentTrip = ''; save(); closeSheet(); nav('#/trips'); render(); toast('Gelöscht'); }
  },
  'st-seg': el => { ST.seg = ST.seg === el.dataset.id ? '' : el.dataset.id; ST.cat = ''; ST.meth = ''; render(); },
  'st-cat': el => { ST.cat = ST.cat === el.dataset.id ? '' : el.dataset.id; render(); },
  'st-meth': el => { ST.meth = ST.meth === el.dataset.id ? '' : el.dataset.id; render(); },
  sort: el => { const k = el.dataset.key; if (ST.sort === k) ST.dir *= -1; else { ST.sort = k; ST.dir = k === 'name' || k === 'start' ? 1 : -1; } render(); },
  more: () => { F.limit += 100; $('#elist').innerHTML = entriesListHTML(); },
  'export-json': exportJSON, 'import-json': importJSON,
  'export-csv': exportCSV, 'export-trips-csv': exportTripsCSV, 'import-summary': importSummary,
  'load-seed': () => addTrips(SEED_TRIPS),
  wipe: async () => {
    if (!confirm('Wirklich ALLE Reisen und Buchungen löschen?')) return;
    if (!confirm('Das kann nicht rückgängig gemacht werden. Backup erstellt?')) return;
    S = defaults(); save(); applyTheme(); nav('#/trips'); render(); toast('Alle Daten gelöscht');
  }
};

document.addEventListener('click', ev => {
  const g = ev.target.closest('a[data-gcal]'); // Google-Kalender-Link: Termin als eingetragen markieren (Link öffnet trotzdem)
  if (g) { const e = S.entries.find(x => x.id === g.dataset.gcal); if (e) markCal([e]); return; }
  const el = ev.target.closest('[data-act]');
  if (!el) return;
  if (el.tagName === 'A') return;
  ev.stopPropagation();
  actions[el.dataset.act]?.(el);
});

document.addEventListener('input', ev => {
  const f = ev.target.dataset?.f;
  if (f === 'q') { F.q = ev.target.value; F.limit = 100; $('#elist').innerHTML = entriesListHTML(); }
});
document.addEventListener('change', ev => {
  const t = ev.target, f = t.dataset?.f;
  if (f === 'trip') { setCurrentTrip(t.value); render(); return; }
  if (f && f !== 'q') { F[f] = t.value; F.limit = 100; $('#elist').innerHTML = entriesListHTML(); }
  if (t.dataset?.ch === 'scope') { ST.scope = t.value; ST.seg = ''; ST.cat = ''; ST.meth = ''; render(); }
  if (t.dataset?.ch === 'mode') { ST.mode = t.value; ST.seg = ''; ST.cat = ''; ST.meth = ''; render(); }
  if (t.dataset?.ch === 'group') { ST.group = t.value; render(); }
  if (t.dataset?.ch === 'metric') { ST.metric = t.value; render(); }
  if (t.dataset?.ch === 'flow') { ST.flow = t.value; ST.cat = ''; ST.meth = ''; render(); }
  if (t.dataset?.list) {
    const arr = t.value.split('\n').map(x => x.trim()).filter(Boolean);
    if (arr.length) { S.settings[t.dataset.list] = [...new Set(arr)]; save(); toast('Gespeichert'); }
  }
  if (t.hasAttribute?.('data-theme')) { S.settings.theme = t.value; save(); applyTheme(); }
  if (t.hasAttribute?.('data-sortby')) {
    const n = setSortBy(t.value);
    toast(n ? 'Gespeichert · manuelle Reihenfolge zurückgesetzt' : 'Gespeichert');
  }
  if (t.hasAttribute?.('data-newpos')) { S.settings.newPos = t.value; save(); toast('Gespeichert'); }
  if (t.hasAttribute?.('data-onelist')) { S.settings.oneList = t.value === '1'; save(); toast('Gespeichert'); }
});

$('#fab').onclick = () => openEntry(null);
$('#gear').onclick = () => { nav('#/settings'); };
$('#back').onclick = e => { nav(e.currentTarget.dataset.href || '#/trips'); };
window.addEventListener('hashchange', () => { closeSheet(); render(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) updateBadge(); });

function applyTheme() {
  const t = S.settings.theme;
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme;
}

/* =========================================================
   Start
   ========================================================= */
/* Zoomgesten blockieren (iOS ignoriert user-scalable=no teilweise) */
function blockZoom() {
  const stop = e => e.preventDefault();
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(t => document.addEventListener(t, stop, { passive: false }));
  document.addEventListener('touchmove', e => { if (e.touches.length > 1 || (e.scale && e.scale !== 1)) e.preventDefault(); }, { passive: false });
}
async function init() {
  blockZoom();
  await DB.open();
  try { S = migrate(await DB.get('state')); } catch { S = defaults(); }
  applyTheme();
  const seeded = applySeedEntries();
  $('#appver').textContent = 'v' + APP_VERSION;
  navigator.storage?.persist?.().catch(() => {});
  render();
  if (seeded) toast(`${seeded} Buchungen aus der Vorlage ergänzt`);
  else setTimeout(dueNotice, 800);
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').then(reg => {
      reg.addEventListener('updatefound', () => {
        const w = reg.installing;
        w?.addEventListener('statechange', () => {
          if (w.state === 'installed' && navigator.serviceWorker.controller) toast('Neue Version verfügbar – hier tippen zum Aktualisieren', () => w.postMessage('skipWaiting'));
        });
      });
    }).catch(() => {});
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded) { reloaded = true; location.reload(); } });
  }
}
init();
