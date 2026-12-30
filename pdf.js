// Pulsante «Scarica in PDF» (teoria e autoverifica). Il PDF nasce nel browser dal testo mostrato in quel momento,
// quindi contiene sempre modifiche e spiegazioni più recenti. Motore (pdfmake) e font si caricano solo al clic.
(() => {
  const ROSSO = '#b03a48', BLU = '#1d4f7a';
  // Solo a schermo: non vanno nel PDF.
  const VIA = 'script, style, .quiz, details.orali, .xlink, a.or-star, button, input, .xp-note-q, .xp-note-tools, .xp-bar, .xp-panel, .pdf-bar, [hidden]';
  const BLOCCO = /^(P|DIV|UL|OL|LI|TABLE|H[1-6]|ASIDE|FIGURE|FIGCAPTION|DETAILS|SUMMARY|SECTION|BLOCKQUOTE|PRE|HR|IMG)$/;
  const RIQUADRI = [['.mnemo', '#f3effa', '#7a5bb5'], ['.xp-note', '#fdf8e6', '#e0b400'], ['.upd', '#e9f2fb', '#2b6cb0'],
    ['.fix', '#fdeeee', '#c0392b'], ['.tip', '#eef7ee', '#3c8d40'], ['.ex', '#f1f6fa', BLU], ['.mn', '#fbf1f2', ROSSO]];
  // Simboli che il font non ha: apici e pedici diventano testo in apice/pedice, le emoji si tolgono.
  const APICI = { '⁰': '0', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '−' };
  const pulisci = t => t.replace(/[⇄⇌]/g, '↔').replace(/∝/g, ' proporzionale a ').replace(/[✓✔]/g, 'Sì').replace(/[✘✗]/g, 'No')
    .replace(/(?![©®™])\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}\uFE0F\u200D✱☰]/gu, m => '↔↕'.includes(m) ? m : '');

  // ---------- testo ----------
  function tratti(node, st, out) {
    if (node.nodeType === 3) {
      pulisci(node.data.replace(/\s+/g, ' ')).split(/([⁰⁴-⁻]+|[₀-₉]+)/).forEach((t, i) => {
        if (!t) return;
        if (i % 2 === 0) out.push({ ...st, text: t });
        else if (t[0] >= '₀' && t[0] <= '₉') out.push({ ...st, text: [...t].map(c => c.charCodeAt(0) - 0x2080).join(''), sub: true });
        else out.push({ ...st, text: [...t].map(c => APICI[c] || c).join(''), sup: true });
      });
      return out;
    }
    if (node.nodeType !== 1 || node.matches(VIA)) return out;
    if (node.tagName === 'BR') { out.push({ text: '\n' }); return out; }
    const s = { ...st };
    if (/^(B|STRONG|TH)$/.test(node.tagName)) s.bold = true;
    if (/^(I|EM)$/.test(node.tagName)) s.italics = true;
    if (node.tagName === 'SUB') s.sub = true;
    if (node.tagName === 'SUP') s.sup = true;
    node.childNodes.forEach(n => tratti(n, s, out));
    return out;
  }
  // Toglie gli spazi doppi a cavallo dei tratti e quelli a inizio e fine paragrafo.
  function rifila(runs) {
    let prima = ' ';
    const out = [];
    for (const r of runs) {
      let t = r.text;
      if (/\s$/.test(prima)) t = t.replace(/^ +/, '');
      if (!t) continue;
      out.push({ ...r, text: t }); prima = t;
    }
    while (out.length) {
      const u = out[out.length - 1];
      u.text = u.text.trimEnd();
      if (u.text) break;
      out.pop();
    }
    return out;
  }
  const linea = (node, st = {}) => rifila([...node.childNodes].reduce((o, n) => tratti(n, st, o), []));
  const testo = b => typeof b === 'string' ? b : Array.isArray(b) ? b.map(testo).join('') : b ? testo(b.text || b.stack || b.ul || b.ol || (b.table && b.table.body) || '') : '';

  // ---------- blocchi ----------
  // Un elemento → lista di blocchi; il testo sciolto tra un blocco e l'altro diventa un paragrafo.
  async function figli(node, st) {
    const out = []; let runs = [];
    const chiudi = () => { const t = rifila(runs); runs = []; if (t.length) out.push({ text: t, margin: [0, 1.5, 0, 1.5] }); };
    for (const n of node.childNodes) {
      if (n.nodeType === 1 && !n.matches(VIA) && (BLOCCO.test(n.tagName) || n.querySelector('p, ul, ol, table, div, img'))) { chiudi(); out.push(...await blocco(n, st)); }
      else tratti(n, st, runs);
    }
    chiudi();
    return unisci(out);
  }
  // Un titolo non resta mai solo in fondo alla pagina: sta insieme al blocco che segue, se è corto.
  function unisci(bl) {
    const out = [];
    for (let i = 0; i < bl.length; i++) {
      if (!bl[i].titolo) { out.push(bl[i]); continue; }
      let j = i; while (j < bl.length && bl[j].titolo) j++;
      if (bl[j] && !bl[j].table && testo(bl[j]).length < 900) out.push({ stack: bl.slice(i, j + 1), unbreakable: true });
      else { out.push(...bl.slice(i, j)); if (bl[j]) out.push(bl[j]); }
      i = j;
    }
    return out;
  }
  async function immagine(orig, max) {
    const img = new Image(); img.src = orig.src; // copia: quelle «lazy» non ancora viste non si caricano mai
    await img.decode().catch(() => {});
    if (!img.naturalWidth) return [];
    let src = img.src;
    if (!/^data:image\/(png|jpeg);/.test(src)) { // SVG: si disegna a doppia risoluzione
      const c = document.createElement('canvas'), g = c.getContext('2d');
      c.width = img.naturalWidth * 2; c.height = img.naturalHeight * 2;
      g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      src = c.toDataURL('image/png');
    }
    return [{ image: src, fit: [max, 190], alignment: 'center', margin: [0, 3, 0, 2] }];
  }
  async function tabella(t) {
    const body = [], righe = [...t.rows], n = Math.max(...righe.map(r => [...r.cells].reduce((s, c) => s + c.colSpan, 0)));
    const peso = Array(n).fill(1), parola = Array(n).fill(1);
    righe.forEach(() => body.push(Array(n).fill(null)));
    for (const [i, r] of righe.entries()) {
      let k = 0;
      for (const c of r.cells) {
        while (body[i][k]) k++;
        if (k >= n) break;
        const cs = Math.min(c.colSpan, n - k), rs = Math.min(c.rowSpan || 1, righe.length - i), th = c.tagName === 'TH';
        const cella = { stack: await figli(c, th ? { bold: true } : {}), colSpan: cs, rowSpan: rs, ...(th && { fillColor: '#eef1f4' }) };
        for (let y = 0; y < rs; y++) for (let x = 0; x < cs; x++) body[i + y][k + x] = {};
        body[i][k] = cella;
        if (cs === 1) {
          peso[k] += c.textContent.length;
          parola[k] = Math.max(parola[k], ...c.textContent.split(/[\s/]+/).map(w => w.length));
        }
        k += cs;
      }
      body[i] = body[i].map(c => c || { text: '' });
    }
    // Larghezza delle colonne in proporzione al testo, ma mai più stretta della parola più lunga.
    const p = peso.map((v, k) => Math.max(Math.sqrt(v), parola[k] * .9)), tot = p.reduce((a, b) => a + b);
    const testata = righe.length > 1 && [...righe[0].cells].every(c => c.tagName === 'TH' && c.rowSpan === 1) ? 1 : 0;
    return { table: { headerRows: testata, keepWithHeaderRows: testata, dontBreakRows: righe.every(r => r.textContent.length < 1200), widths: p.map(v => v / tot * 100 + '%'), body },
      layout: 'griglia', fontSize: 8.5, margin: [0, 3, 0, 5] };
  }
  const riquadro = (stack, fondo, bordo) => ({ unbreakable: testo(stack).length < 900, stack: [{ table: { widths: ['*'], body: [[{ stack, fillColor: fondo }]] }, margin: [0, 3, 0, 4],
    layout: { hLineWidth: () => 0, vLineWidth: i => i ? 0 : 2.5, vLineColor: () => bordo, paddingLeft: () => 7, paddingRight: () => 6, paddingTop: () => 3, paddingBottom: () => 3 } }] });

  async function blocco(el, st = {}) {
    const T = el.tagName;
    if (/^H[1-6]$/.test(T)) {
      const l = +T[1], t = linea(el);
      return t.length ? [{ text: t, style: 'h' + Math.min(l, 4), titolo: true, ...(l <= 2 && { tocItem: true, tocMargin: [l === 2 ? 10 : 0, 1.5, 0, 0]}) }] : [];
    }
    if (T === 'IMG') return immagine(el, 500);
    if (T === 'HR') return [];
    if (T === 'TABLE') return el.rows.length ? [await tabella(el)] : [];
    if (T === 'UL' || T === 'OL') {
      const voci = [];
      for (const li of el.children) if (!li.matches(VIA)) { const s = await figli(li, st); if (s.length) voci.push(s.length === 1 && s[0].text ? { text: s[0].text, margin: [0, .8, 0, .8] } : { stack: s }); }
      return voci.length ? [{ [T.toLowerCase()]: voci, ...(T === 'OL' && el.start !== 1 && { start: el.start }), margin: [2, 1, 0, 2] }] : [];
    }
    if (el.matches('.figs')) {
      const f = [...el.querySelectorAll('figure')], out = [];
      for (let i = 0; i < f.length; i += 2) out.push({ columns: await Promise.all(f.slice(i, i + 2).map(async x => ({ width: '*', stack: await figura(x, 240) }))), columnGap: 12, unbreakable: true });
      return out;
    }
    if (T === 'FIGURE') return [{ stack: await figura(el, 500), unbreakable: true }];
    const r = RIQUADRI.find(([s]) => el.matches(s));
    const dentro = await figli(el, T === 'SUMMARY' ? { ...st, bold: true } : el.matches('.lead') ? { ...st, italics: true } : st);
    return r && dentro.length ? [riquadro(dentro, r[1], r[2])] : dentro;
  }
  async function figura(f, max) {
    const out = [];
    for (const i of f.querySelectorAll('img')) out.push(...await immagine(i, max));
    const c = f.querySelector('figcaption');
    if (c) out.push({ text: linea(c), fontSize: 8.5, color: '#555', alignment: 'center', margin: [0, 0, 0, 4] });
    return out;
  }

  // ---------- i due documenti ----------
  async function teoria() {
    const nome = document.querySelector('nav h1').textContent.trim(), corpo = [];
    for (const s of document.querySelectorAll('section.topic')) corpo.push(...await figli(s, {}));
    return { nome, titolo: nome + ' — Teoria', file: nome.replace(/ /g, '-') + '-Teoria.pdf', corpo };
  }
  async function domande() {
    const S = window.STUDIO, corpo = [], html = h => { const t = document.createElement('template'); t.innerHTML = h; return t.content; };
    for (const m of Object.keys(S.MATERIE)) {
      corpo.push({ text: S.MATERIE[m].nome, style: 'h1', tocItem: true, tocMargin: [0, 5, 0, 0], ...(corpo.length && { pageBreak: 'before' }) });
      for (const c of S.CAPITOLI.filter(c => c.m === m)) {
        const t = `${c.n}. ${c.t}`;
        corpo.push({ text: t, style: 'h2', titolo: true, tocItem: true, tocMargin: [10, 1.5, 0, 0] });
        for (const [i, d] of S.domande(c.id).entries()) {
          const orale = d.o === undefined ? [] : [{ text: `  [chiesta all'orale${d.o ? ', ' + d.o : ''}${d.f > 1 ? ' ×' + d.f : ''}]`, bold: false, fontSize: 8, color: '#777' }];
          corpo.push({ text: [{ text: i + 1 + '. ' }, ...linea(html(d.q)), ...orale], bold: true, margin: [0, 4, 0, 1], titolo: true });
          corpo.push({ stack: await figli(html(d.a), {}), margin: [12, 0, 0, 2] });
        }
      }
    }
    return { nome: 'Medicina Legale e del Lavoro', titolo: 'Domande di autoverifica', file: 'Medicina-Legale-e-del-Lavoro-Domande.pdf', corpo: unisci(corpo) };
  }

  let motore = null;
  const carica = () => motore ||= new Promise((ok, ko) => {
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.3.4/pdfmake.min.js';
    s.integrity = 'sha384-UiKJEq6cakEcSL7rSrb5pivErUOzOnpfKqC8p32h5ttfZLCcpuPt9mzCfBPLZ1dA'; s.crossOrigin = 'anonymous';
    s.onload = ok; s.onerror = () => { motore = null; ko(new Error('pdfmake')); };
    document.head.append(s);
  }).then(() => {
    const u = f => new URL(`font/LiberationSans-${f}.ttf`, document.baseURI).href;
    window.pdfMake.addFonts({ Liberation: { normal: u('Regular'), bold: u('Bold'), italics: u('Italic'), bolditalics: u('BoldItalic') } });
    window.pdfMake.addTableLayouts({ griglia: { hLineWidth: () => .5, vLineWidth: () => .5, hLineColor: () => '#c4c9cf', vLineColor: () => '#c4c9cf',
      paddingLeft: () => 3, paddingRight: () => 3, paddingTop: () => 1, paddingBottom: () => 1 } });
  });

  async function crea() {
    await carica();
    const { nome, titolo, file, corpo } = await (window.STUDIO ? domande() : teoria());
    const data = new Date().toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
    const pdf = window.pdfMake.createPdf({
      info: { title: titolo, subject: nome }, pageSize: 'A4', pageMargins: [42, 40, 42, 44],
      defaultStyle: { font: 'Liberation', fontSize: 9.5, lineHeight: 1.12, color: '#111' },
      styles: { h1: { fontSize: 18, bold: true, color: ROSSO, margin: [0, 0, 0, 6] }, h2: { fontSize: 14, bold: true, color: ROSSO, margin: [0, 12, 0, 5] },
        h3: { fontSize: 11.5, bold: true, color: BLU, margin: [0, 8, 0, 2] }, h4: { fontSize: 10, bold: true, margin: [0, 5, 0, 1] } },
      footer: p => ({ text: `${titolo} · ${p}`, alignment: 'center', fontSize: 8, color: '#777', margin: [0, 14, 0, 0] }),
      content: [{ text: titolo, fontSize: 22, bold: true, color: ROSSO }, { text: `${nome} · versione del ${data}`, color: '#555', margin: [0, 2, 0, 14] },
        { toc: { title: { text: 'Indice', fontSize: 13, bold: true, color: BLU, margin: [0, 0, 0, 4] } } }, { text: '', pageBreak: 'after' }, ...corpo]
    });
    return { file, blob: await pdf.getBlob() };
  }

  // Su claude.ai i download passano dalla funzione «downloads», altrove (GitHub) dal browser.
  const consegna = async () => {
    if (!window.claude?.use) return ({ filename, data }) => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(data); a.download = filename; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    };
    const d = await window.claude.use('downloads').catch(() => null);
    return d && (f => d.save(f));
  };
  setTimeout(async () => { // dove non si può scaricare il pulsante non compare
    if (!await consegna()) document.head.insertAdjacentHTML('beforeend', '<style>.pdf-bar{display:none}</style>');
  }, 0);

  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-pdf]');
    if (!b || b.disabled) return;
    const msg = b.parentElement.querySelector('[role=status]');
    b.disabled = true; msg.textContent = 'Preparo il PDF: può servire fino a un minuto, la pagina può sembrare ferma…';
    try {
      await new Promise(r => setTimeout(r, 60)); // lascia comparire il messaggio
      const { file, blob } = await crea(), salva = await consegna();
      if (!salva) throw new Error('downloads');
      await salva({ filename: file, data: blob });
      msg.textContent = 'PDF pronto: ' + file;
    } catch (err) {
      console.error(err);
      msg.textContent = err?.code === 'declined' ? 'Download annullato.' : 'PDF non creato: controlla la connessione e riprova.';
    }
    b.disabled = false;
  });
})();
