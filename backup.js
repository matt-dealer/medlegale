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
  const encode = obj => PREFIX + toB64(JSON.stringify(obj));
  const decode = code => {
    const s = code.trim();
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
    el('p', {}, 'I progressi restano solo in questo browser e solo su questo indirizzo: l\'artifact su claude.ai e il sito su github.io non li condividono, e nemmeno computer e telefono. Per spostarli, premi «Esporta progressi», conserva il codice (per esempio in una nota o in una mail a te stesso) e incollalo qui sull\'altro sito o dispositivo. Il codice contiene domande segnate e ripasso, piano di studio, evidenziazioni con le tue spiegazioni salvate e le ultime scelte nelle pagine.'),
  );
  const msg = el('p', { className: 'backup-msg', role: 'status' });
  const area = el('textarea', { className: 'backup-code', rows: 4, spellcheck: false, placeholder: 'Il codice comparirà qui, oppure incolla qui un codice da importare (inizia con ML1:)' });
  area.setAttribute('aria-label', 'Codice dei progressi');
  const bExp = el('button', { type: 'button' }, 'Esporta progressi');
  const bImp = el('button', { type: 'button' }, 'Importa progressi');
  const bYes = el('button', { type: 'button', className: 'backup-yes', hidden: true }, 'Sì, sostituisci i progressi di questo browser');
  const row = el('p', { className: 'backup-btns' });
  row.append(bExp, ' ', bImp, ' ', bYes);
  box.append(row, area, msg);

  if (!storageWorks) {
    bExp.disabled = true; bImp.disabled = true;
    msg.textContent = 'Esportazione e importazione non disponibili: questo browser non permette di salvare dati (navigazione privata o dati del sito bloccati).';
    return;
  }

  bExp.addEventListener('click', async () => {
    const data = collect();
    if (!Object.keys(data).length) { msg.textContent = 'Non ci sono ancora progressi da esportare in questo browser.'; return; }
    area.value = encode({ v: 1, data });
    area.select();
    let copied = false;
    try { await navigator.clipboard.writeText(area.value); copied = true; } catch { /* appunti non disponibili: il codice resta selezionato */ }
    msg.textContent = copied ? 'Codice copiato negli appunti: incollalo dove vuoi conservarlo.' : 'Codice pronto e selezionato: copialo (Ctrl+C, o tieni premuto e scegli Copia) e conservalo.';
  });

  let pending = null;
  bImp.addEventListener('click', () => {
    bYes.hidden = true; pending = null;
    let obj;
    try { obj = decode(area.value); } catch { msg.textContent = 'Codice non valido: incolla qui il codice completo, che inizia con ML1:'; return; }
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
