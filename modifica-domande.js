// Modifica delle domande di autoverifica e delle esperienze orali (solo il proprietario).
// Ogni modifica è un record k:'dom' nella raccolta "spiegazioni", come le spiegazioni e le modifiche del testo:
//   { page: 'orali.html', section: 'intro-3', text: '', q: '', a: '{"q":…,"a":…}' oppure '' (= testo originale), t, k: 'dom' }
// Su claude.ai sta nel db; il pulsante «📥 Inserisci nel testo» la copia in index.html per chi non ha fatto l'accesso.
// Sui siti GitHub si salva con un token (pagina aperta con «?modifica»), che aggiorna direttamente index.html.
// La pagina deve esporre window.rifai() per ridisegnarsi.
(() => {
  const PAGE = location.pathname.split('/').pop() || 'index.html';
  const CFG = {
    'autoverifica.html': { data: () => window.DOMANDE, card: '.dq', key: el => el.dataset.q, slot: el => el.querySelector('.dq-btn') || el,
      campi: [['q', 'Domanda'], ['a', 'Soluzione']] },
    'orali.html': { data: () => window.ORALI, card: '#lista li[id^="or-"]', key: el => el.id.slice(3), slot: el => el,
      campi: [['q', 'Domanda'], ['a', 'Risposta attesa o precisazione'], ['p', 'Professore', 'testo'], ['n', 'Nota di verifica (⚠️)']] }
  }[PAGE];
  if (!CFG || !CFG.data()) return;
  const SHARED = 'spiegazioni';
  const BAKED_RE = /<script type="application\/json" id="spiegazioni-testo">[\s\S]*?<\/script>/;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const pulisci = html => {
    const t = document.createElement('template'); t.innerHTML = String(html ?? '');
    t.content.querySelectorAll('script, style, iframe, object, embed, link, meta, base, form, input, button').forEach(e => e.remove());
    t.content.querySelectorAll('*').forEach(e => [...e.attributes].forEach(a => {
      if (/^on/i.test(a.name) || /^\s*javascript:/i.test(a.value) || a.name === 'contenteditable' || a.name === 'style') e.removeAttribute(a.name);
    }));
    return t.innerHTML.replace(/^(\s|<br>|&nbsp;)+|(\s|<br>|&nbsp;)+$/g, '');
  };

  // copia dei dati originali, per poter tornare indietro
  const D = CFG.data(), ORIG = {};
  for (const c in D) D[c].forEach((v, i) => { ORIG[c + '-' + i] = { ...v }; });
  const item = k => { const i = k.lastIndexOf('-'); return D[k.slice(0, i)]?.[+k.slice(i + 1)]; };

  let baked = [], published = [], shared = null, owner = false, aperto = null, inSospeso = false;
  function applica() {
    if (aperto) { inSospeso = true; return; }
    const ultimo = new Map(); // la versione nel db, se c'è, prevale su quella inserita nel testo
    for (const p of [...baked, ...published]) if (p && p.k === 'dom' && p.page === PAGE && ORIG[p.section]) ultimo.set(p.section, p);
    for (const k in ORIG) {
      const v = item(k), p = ultimo.get(k);
      let m = null;
      try { m = p && p.a ? JSON.parse(p.a) : null; } catch { m = null; }
      Object.keys(v).forEach(f => { if (!(f in ORIG[k])) delete v[f]; });
      Object.assign(v, ORIG[k]);
      if (m && typeof m === 'object') CFG.campi.forEach(([f, , tipo]) => {
        if (typeof m[f] !== 'string') return;
        if (m[f].trim()) v[f] = tipo === 'testo' ? m[f].trim() : pulisci(m[f]); else if (f !== 'q') delete v[f]; // la domanda non resta mai vuota
      });
    }
    window.rifai?.();
  }

  // ---------- pulsanti e riquadro di modifica ----------
  const css = document.createElement('style');
  css.textContent = `.md-edit{margin-left:.4rem;font-size:.8rem;padding:.15rem .5rem;cursor:pointer}
    .md-box{border:2px dashed #d9a400;border-radius:6px;padding:.6rem .8rem;margin:.6rem 0;background:#fffbea;list-style:none}
    .md-box label{display:block;font-size:.8rem;font-weight:600;margin:.5rem 0 .15rem}
    .md-box [contenteditable],.md-box input{display:block;width:100%;box-sizing:border-box;min-height:1.8rem;padding:.3rem .45rem;border:1px solid #bbb;border-radius:4px;background:#fff;font:inherit}
    .md-box .md-btns{display:flex;flex-wrap:wrap;gap:.4rem;align-items:center;margin-top:.6rem}
    .md-box .md-msg{font-size:.85rem}`;
  document.head.append(css);

  function pulsanti() {
    if (!owner || !shared) return;
    document.querySelectorAll(CFG.card).forEach(el => {
      if (el.querySelector(':scope .md-edit') || !item(CFG.key(el))) return;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'md-edit'; b.textContent = '✏️ Modifica'; b.dataset.md = CFG.key(el);
      CFG.slot(el).append(b);
    });
  }
  new MutationObserver(pulsanti).observe(document.querySelector('main'), { childList: true, subtree: true });

  function apri(el) {
    if (aperto) return;
    const k = CFG.key(el), v = item(k);
    const box = document.createElement(el.tagName === 'LI' ? 'li' : 'div');
    box.className = 'md-box';
    box.innerHTML = CFG.campi.map(([f, nome, tipo]) => `<label>${nome}</label>` +
      (tipo === 'testo' ? `<input type="text" data-f="${f}" value="${esc(v[f] || '')}">` : `<div contenteditable="true" data-f="${f}">${v[f] || ''}</div>`)).join('') +
      `<div class="md-btns"><button type="button" data-m="save">💾 Salva e pubblica</button><button type="button" data-m="orig">↺ Testo originale</button>` +
      `<button type="button" data-m="x">Annulla</button><span class="md-msg" aria-live="polite"></span></div>`;
    el.hidden = true; el.after(box);
    aperto = { el, box, k };
    box.querySelector('[data-f]').focus();
  }
  function chiudi() {
    if (!aperto) return;
    aperto.box.remove(); aperto.el.hidden = false; aperto = null;
    if (inSospeso) { inSospeso = false; applica(); }
  }
  async function salva(a) {
    const { box, k } = aperto, msg = box.querySelector('.md-msg');
    const id = `dom-${PAGE.split('.')[0]}-${k}`.replace(/[^\w-]+/g, '-');
    const rec = { page: PAGE, section: k, text: '', q: '', a, t: Date.now(), k: 'dom' };
    box.querySelectorAll('button').forEach(b => { b.disabled = true; }); msg.textContent = '⏳ Pubblico…';
    try { await shared.doc(`${SHARED}/${id}`).set(rec); }
    catch (err) {
      box.querySelectorAll('button').forEach(b => { b.disabled = false; });
      msg.textContent = err?.code === 'invalid_argument' || err?.code === 'not_writer' ? 'Solo il proprietario può salvare' : 'Non salvato: riprova';
      return;
    }
    published = published.filter(p => p.id !== id).concat({ id, ...rec });
    aperto.box.remove(); aperto.el.hidden = false; aperto = null; inSospeso = false;
    applica();
  }
  let armato = null;
  document.addEventListener('click', e => {
    const ed = e.target.closest('.md-edit');
    if (ed) { e.preventDefault(); const el = ed.closest(CFG.card); if (el) apri(el); return; }
    const b = e.target.closest('.md-box [data-m]');
    if (!b || !aperto || b.disabled) return;
    if (b.dataset.m === 'x') chiudi();
    else if (b.dataset.m === 'save') {
      const m = {}; let uguale = true;
      aperto.box.querySelectorAll('[data-f]').forEach(x => {
        const f = x.dataset.f, val = x.tagName === 'INPUT' ? x.value.trim() : pulisci(x.innerHTML);
        m[f] = val;
        if (val !== (ORIG[aperto.k][f] || '').trim()) uguale = false;
      });
      salva(uguale ? '' : JSON.stringify(m));
    } else if (b.dataset.m === 'orig') {
      if (armato !== b) { armato = b; b.textContent = 'Clicca di nuovo: torna il testo originale'; setTimeout(() => { if (armato === b) { armato = null; b.textContent = '↺ Testo originale'; } }, 4000); return; }
      salva('');
    }
  });

  // ---------- da dove arrivano le modifiche ----------
  fetch('index.html', { cache: 'no-store' }).then(r => r.ok ? r.text() : '').then(src => {
    const m = src.match(BAKED_RE);
    const list = m ? JSON.parse(m[0].replace(/^[^>]*>/, '').replace(/<\/script>$/, '')) : [];
    baked = Array.isArray(list) ? list.filter(p => p && typeof p.id === 'string') : [];
    applica();
  }).catch(() => {});

  // Siti GitHub (senza Claude): il proprietario salva con un token GitHub, inserito aprendo la pagina con
  // «?modifica» (lasciarlo vuoto lo toglie). Ogni scrittura aggiorna il blocco «spiegazioni-testo» di
  // index.html nel repository; il sito pubblico si aggiorna dopo circa un minuto. Uguale a explain.js.
  function ghStore(file, onList) {
    const KEY = 'gh-edit-token';
    if (!/\.github\.io$/.test(location.hostname)) return null;
    if (new URLSearchParams(location.search).has('modifica')) {
      const t = prompt('Token GitHub per modificare il sito (lascia vuoto per uscire):', '');
      if (t !== null) { if (t.trim()) localStorage.setItem(KEY, t.trim()); else localStorage.removeItem(KEY); }
      history.replaceState(null, '', location.pathname + location.hash);
    }
    const token = localStorage.getItem(KEY), repo = location.pathname.split('/')[1];
    if (!token || !repo) return null;
    const base = 'https://api.github.com/repos/' + location.hostname.split('.')[0] + '/' + repo;
    const hdr = a => ({ Accept: a, Authorization: 'Bearer ' + token, 'X-GitHub-Api-Version': '2022-11-28' });
    const fail = r => { const e = new Error('GitHub ' + r.status); e.code = [401, 403, 404].includes(r.status) ? 'not_writer' : 'net'; throw e; };
    const b64 = s => { const u = new TextEncoder().encode(s); let r = ''; for (let i = 0; i < u.length; i += 0x8000) r += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(r); };
    let queue = Promise.resolve(); // una scrittura alla volta: ognuna parte dalla versione lasciata dalla precedente
    const write = (msg, change) => (queue = queue.catch(() => {}).then(async () => {
      const meta = await fetch(base + '/contents/' + file, { headers: hdr('application/vnd.github.object'), cache: 'no-store' });
      if (!meta.ok) fail(meta);
      const sha = (await meta.json()).sha;
      const blob = await fetch(base + '/git/blobs/' + sha, { headers: hdr('application/vnd.github.raw'), cache: 'no-store' });
      if (!blob.ok) fail(blob);
      const src = await blob.text(), m = src.match(BAKED_RE);
      const old = m ? JSON.parse(m[0].replace(/^[^>]*>/, '').replace(/<\/script>$/, '')) : [];
      const list = change(Array.isArray(old) ? old.filter(p => p && typeof p.id === 'string') : []);
      const block = '<scr' + 'ipt type="application/json" id="spiegazioni-testo">' + JSON.stringify(list).replace(/</g, '\\u003c') + '</scr' + 'ipt>';
      const low = src.toLowerCase(), end = low.indexOf('</ht' + 'ml>', low.lastIndexOf('<!doc' + 'type html>')), at = low.lastIndexOf('</bo' + 'dy>', end);
      const doc = m ? src.replace(BAKED_RE, () => block) : at < 0 ? src : src.slice(0, at) + block + '\n' + src.slice(at);
      if (doc === src) { const e = new Error('blocco non trovato'); e.code = 'net'; throw e; }
      const put = await fetch(base + '/contents/' + file, { method: 'PUT', headers: hdr('application/vnd.github+json'), body: JSON.stringify({ message: msg, content: b64(doc), sha }) });
      if (!put.ok) fail(put);
      onList(list);
    }));
    return { doc: path => { const id = path.split('/').pop(); return {
      set: rec => write('Dal sito: ' + id, l => l.filter(p => p.id !== id).concat([Object.assign({ id }, rec)])),
      delete: () => write('Dal sito, tolto: ' + id, l => l.filter(p => p.id !== id))
    }; } };
  }

  setTimeout(async () => {
    if (!window.claude?.use) {
      shared = ghStore('index.html', list => { baked = list; });
      if (shared) { owner = true; pulsanti(); }
      return;
    }
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]).catch(() => [null, null]);
    if (!db) return;
    shared = db;
    owner = (await user?.isOwner().catch(() => false)) ?? false;
    db.collection(SHARED).onSnapshot(snap => {
      published = snap.docs.map(d => ({ id: d.id, ...d.data() })).filter(p => p.k === 'dom').sort((a, b) => (a.t || 0) - (b.t || 0));
      applica();
    }, () => {});
    pulsanti();
  }, 0);
})();
