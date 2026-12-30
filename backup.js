// Esporta e importa i progressi (salvati solo in localStorage) con un codice da copiare:
// serve per passare dall'artifact su claude.ai al sito su GitHub, o da un dispositivo all'altro.
// Stesso formato di NeuroStudio, con prefisso ML1:.
(() => {
  // Solo dati di studio: mai la chiave API di Claude.
  const KEYS = ['srs-v1', 'piano-v1', 'confronti-v1', 'frequenti-v1', 'orali-v1'];
  const ok = k => KEYS.includes(k) || k.startsWith('hl:');
  const PREFIX = 'ML1:';

  const storageWorks = (() => {
    try { localStorage.setItem('ml-test', '1'); const v = localStorage.getItem('ml-test'); localStorage.removeItem('ml-test'); return v === '1'; } catch { return false; }
  })();
  const el = (tag, attrs = {}, text) => { const e = document.createElement(tag); Object.assign(e, attrs); if (text) e.textContent = text; return e; };

  const box = document.getElementById('backup');
  if (!box) return;

  // UTF-8 <-> base64 a blocchi (con molti dati lo spread su String.fromCharCode supererebbe lo stack).
  const toB64 = str => {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  };
  const fromB64 = b64 => new TextDecoder().decode(Uint8Array.from(atob(b64), c => c.charCodeAt(0)));
  // ML2: stesso JSON compresso con gzip (circa 4 volte più corto). ML1 si legge ancora.
  const PREFIX2 = 'ML2:';
  const gz = typeof CompressionStream === 'function' && typeof DecompressionStream === 'function';
  const pipe = (data, stream) => new Response(new Blob([data]).stream().pipeThrough(stream));
  const bytesB64 = bytes => { let bin = ''; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(bin); };
  const encode = async obj => gz
    ? PREFIX2 + bytesB64(new Uint8Array(await pipe(JSON.stringify(obj), new CompressionStream('gzip')).arrayBuffer()))
    : PREFIX + toB64(JSON.stringify(obj));
  const decode = async code => {
    const s = code.trim();
    if (s.startsWith(PREFIX2)) return JSON.parse(await pipe(Uint8Array.from(atob(s.slice(4).replace(/\s+/g, '')), c => c.charCodeAt(0)), new DecompressionStream('gzip')).text());
    if (!s.startsWith(PREFIX)) throw new Error('formato');
    return JSON.parse(fromB64(s.slice(PREFIX.length).replace(/\s+/g, '')));
  };
  const collect = () => {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && ok(k)) data[k] = localStorage.getItem(k); }
    return data;
  };

  box.append(
    el('h2', {}, '💾 Salva o sposta i tuoi progressi'),
    el('p', {}, 'I progressi restano solo in questo browser e solo su questo indirizzo: l\'artifact su claude.ai e il sito su github.io non li condividono, e nemmeno computer e telefono. Per spostarli, premi «Scarica file» e sull\'altro sito o dispositivo premi «Carica file»; in alternativa «Copia codice» e incollalo qui dall\'altra parte. Il codice contiene domande segnate e ripasso, piano di studio, evidenziazioni con le tue spiegazioni salvate e le ultime scelte nelle pagine.'),
  );
  const msg = el('p', { className: 'backup-msg', role: 'status' });
  const area = el('textarea', { className: 'backup-code', rows: 4, spellcheck: false, placeholder: 'Incolla qui un codice da importare (inizia con ML2: o ML1:)' });
  area.setAttribute('aria-label', 'Codice dei progressi');
  const bFile = el('button', { type: 'button' }, '⬇️ Scarica file');
  const bLoad = el('button', { type: 'button' }, '⬆️ Carica file');
  const bExp = el('button', { type: 'button' }, '📋 Copia codice');
  const bImp = el('button', { type: 'button' }, 'Importa codice incollato');
  const pick = el('input', { type: 'file', accept: '.txt,text/plain', hidden: true });
  const bYes = el('button', { type: 'button', className: 'backup-yes', hidden: true }, 'Sì, sostituisci i progressi di questo browser');
  const row = el('p', { className: 'backup-btns' });
  row.append(bFile, ' ', bLoad, ' ', bExp, ' ', bImp, ' ', bYes);
  box.append(row, pick, area, msg);

  if (!storageWorks) {
    bExp.disabled = bImp.disabled = bFile.disabled = bLoad.disabled = true;
    msg.textContent = 'Esportazione e importazione non disponibili: questo browser non permette di salvare dati (navigazione privata o dati del sito bloccati).';
    return;
  }

  const make = async () => {
    const data = collect();
    if (!Object.keys(data).length) { msg.textContent = 'Non ci sono ancora progressi da esportare in questo browser.'; return null; }
    return encode({ v: 1, data });
  };
  bFile.addEventListener('click', async () => {
    const code = await make(); if (!code) return;
    const a = el('a', { href: URL.createObjectURL(new Blob([code], { type: 'text/plain' })), download: 'progressi-medlegale-' + new Date().toISOString().slice(0, 10) + '.txt' });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    msg.textContent = 'File scaricato (se il browser lo permette in questa pagina; altrimenti usa «Copia codice»). Sull\'altro sito premi «Carica file».';
  });
  bLoad.addEventListener('click', () => pick.click());
  pick.addEventListener('change', async () => {
    const f = pick.files[0]; pick.value = '';
    if (!f) return;
    area.value = await f.text();
    bImp.click();
  });
  bExp.addEventListener('click', async () => {
    const code = await make(); if (!code) return;
    let copied = false;
    try { await navigator.clipboard.writeText(code); copied = true; } catch {
      // Appunti bloccati (pagina dentro un iframe): copia da una casella nascosta.
      const t = el('textarea', { value: code, readOnly: true }); t.style.cssText = 'position:fixed;opacity:0;top:0';
      document.body.append(t); t.select();
      try { copied = document.execCommand('copy'); } catch { /* resta false */ }
      t.remove();
    }
    if (!copied) { area.value = code; area.select(); }
    msg.textContent = copied ? 'Codice copiato (' + Math.round(code.length / 1000) + ' mila caratteri): incollalo in una nota o qui sull\'altro sito, senza bisogno di selezionarlo.' : 'Il browser non permette di copiare da solo: il codice è selezionato qui sotto, premi Ctrl+C (o tieni premuto e scegli Copia).';
  });

  let pending = null;
  bImp.addEventListener('click', async () => {
    bYes.hidden = true; pending = null;
    let obj;
    try { obj = await decode(area.value); } catch { msg.textContent = 'Codice non valido: serve il codice completo, che inizia con ML2: o ML1:'; return; }
    const data = obj && obj.v === 1 && obj.data && typeof obj.data === 'object' ? obj.data : null;
    const entries = data ? Object.entries(data).filter(([k, v]) => ok(k) && typeof v === 'string') : [];
    if (!entries.length) { msg.textContent = 'Il codice non contiene progressi di questo sito.'; return; }
    pending = entries;
    bYes.hidden = false;
    msg.textContent = 'Codice valido. Importandolo sostituisci i progressi di questo browser con quelli del codice: conferma con il pulsante.';
  });
  bYes.addEventListener('click', () => {
    if (!pending) return;
    try {
      for (const [k, v] of pending) localStorage.setItem(k, v);
      msg.textContent = 'Progressi importati. Ricarico la pagina...';
      setTimeout(() => location.reload(), 600);
    } catch { msg.textContent = 'Importazione non riuscita: il browser non ha salvato i dati.'; }
    bYes.hidden = true; pending = null;
  });
})();
