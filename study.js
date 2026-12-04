// Dati e funzioni comuni a home, autoverifica, confronti e piano di studio.
// Progressi del ripasso in localStorage (solo in questo browser):
//   "srs-v1"   → { "segreto-2": { "k": 2, "d": "2026-11-23" } }  k = «La sapevo» consecutive, d = prossimo ripasso (null = imparata)
window.STUDIO = (() => {
  const MATERIE = {
    legale: { nome: 'Medicina Legale', pagina: 'legale.html' },
    lavoro: { nome: 'Medicina del Lavoro', pagina: 'lavoro.html' }
  };
  const C = (m, id, t) => ({ m, id, t });
  const CAPITOLI = [
    C('legale', 'intro', 'Introduzione e diritto'),
    C('legale', 'documenti', 'Certificati e cartella clinica'),
    C('legale', 'informativa', 'Denuncia, referto, querela'),
    C('legale', 'segreto', 'Segreto e privacy'),
    C('legale', 'consenso', 'Consenso informato, TSO'),
    C('legale', 'finevita', 'Fine vita e DAT'),
    C('legale', 'sperimentazione', 'Sperimentazione clinica'),
    C('legale', 'responsabilita', 'Nesso causale e responsabilità'),
    C('legale', 'penale', 'Delitti contro vita e incolumità'),
    C('legale', 'violenza', 'Violenza sessuale e maltrattamenti'),
    C('legale', 'ivg', 'IVG, PMA, identità di genere'),
    C('legale', 'assicurazioni', 'Medicina delle assicurazioni'),
    C('legale', 'perizia', 'Perizia e consulenza tecnica'),
    C('legale', 'identificazione', 'Identificazione e genetica'),
    C('legale', 'tanatologia', 'Accertamento morte e tanatologia'),
    C('legale', 'lesivita', 'Lesività'),
    C('legale', 'tossicologia', 'Tossicologia e psicopatologia forense'),
    C('lavoro', 'testounico', 'Storia e D.lgs 81/2008'),
    C('lavoro', 'sorveglianza', 'Medico competente e sorveglianza'),
    C('lavoro', 'valutazione', 'Valutazione del rischio e tossicologia'),
    C('lavoro', 'rumore', 'Rumore e vibrazioni'),
    C('lavoro', 'radiazioni', 'Radiazioni'),
    C('lavoro', 'ergonomia', 'VDT, microclima, MMC, indoor'),
    C('lavoro', 'metalli', 'Metalli'),
    C('lavoro', 'solventi', 'Solventi'),
    C('lavoro', 'biologico', 'Rischio biologico'),
    C('lavoro', 'sanitari', 'Rischi degli operatori sanitari'),
    C('lavoro', 'stress', 'Stress lavoro-correlato e rischi psicosociali'),
    C('lavoro', 'dermatosi', 'Dermatosi professionali'),
    C('lavoro', 'allergopatie', 'Allergopatie occupazionali'),
    C('lavoro', 'pneumoconiosi', 'Pneumoconiosi e amianto'),
    C('lavoro', 'cancerogenesi', 'Cancerogenesi occupazionale')
  ];
  // shortcut: parole di ogni capitolo contate a mano da legale.html/lavoro.html; ricontale se cambi molto un capitolo.
  const PAROLE = { intro: 2417, documenti: 1275, informativa: 1585, segreto: 1450, consenso: 2375, finevita: 1732, sperimentazione: 1656,
    responsabilita: 2317, penale: 1674, violenza: 1628, ivg: 1801, assicurazioni: 3576, perizia: 1401, identificazione: 1940, tanatologia: 2232,
    lesivita: 2765, tossicologia: 2035, testounico: 1747, sorveglianza: 1064, valutazione: 1511, rumore: 1716, radiazioni: 1819, ergonomia: 1195,
    metalli: 2479, solventi: 1498, biologico: 1084, sanitari: 1900, stress: 1926, dermatosi: 1648, allergopatie: 1534, pneumoconiosi: 2298, cancerogenesi: 1822 };
  CAPITOLI.forEach((c, i) => { c.n = CAPITOLI.filter((x, j) => x.m === c.m && j <= i).length; c.w = PAROLE[c.id]; });
  const cap = id => CAPITOLI.find(c => c.id === id);
  const linkCap = c => `${MATERIE[c.m].pagina}#${c.id}`;

  // Capitoli da ripassare insieme (anche tra materie diverse).
  const COLLEGATI = {
    intro: ['documenti', 'penale', 'tossicologia'], documenti: ['intro', 'segreto', 'informativa'],
    informativa: ['penale', 'violenza', 'segreto'], segreto: ['informativa', 'documenti', 'consenso'],
    consenso: ['finevita', 'responsabilita', 'sperimentazione'], finevita: ['consenso', 'tanatologia'],
    sperimentazione: ['consenso'], responsabilita: ['consenso', 'perizia', 'assicurazioni'],
    penale: ['informativa', 'lesivita', 'intro'], violenza: ['informativa', 'penale', 'identificazione'],
    ivg: ['consenso', 'penale'], assicurazioni: ['perizia', 'responsabilita', 'sorveglianza'],
    perizia: ['assicurazioni', 'responsabilita'], identificazione: ['tanatologia', 'violenza'],
    tanatologia: ['lesivita', 'identificazione', 'tossicologia'], lesivita: ['tanatologia', 'penale'],
    tossicologia: ['tanatologia', 'intro', 'penale'],
    testounico: ['sorveglianza', 'valutazione'], sorveglianza: ['testounico', 'assicurazioni', 'informativa'],
    valutazione: ['metalli', 'solventi', 'testounico'], rumore: ['valutazione', 'solventi'],
    radiazioni: ['cancerogenesi', 'sanitari'], ergonomia: ['sanitari', 'stress'],
    metalli: ['valutazione', 'cancerogenesi', 'dermatosi'], solventi: ['valutazione', 'cancerogenesi', 'rumore'],
    biologico: ['sanitari', 'assicurazioni'], sanitari: ['biologico', 'stress', 'dermatosi'],
    stress: ['sanitari', 'ergonomia'], dermatosi: ['allergopatie', 'metalli', 'sanitari'],
    allergopatie: ['dermatosi', 'pneumoconiosi'], pneumoconiosi: ['cancerogenesi', 'allergopatie', 'valutazione'],
    cancerogenesi: ['pneumoconiosi', 'solventi', 'metalli']
  };

  // ---------- memoria locale ----------
  const store = {
    get: (k, def) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? def; } catch { return def; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };

  // ---------- date (giorni locali, formato AAAA-MM-GG) ----------
  const pad = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const oggi = () => iso(new Date());
  const piu = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  const bella = s => parse(s).toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric', month: 'short' });

  // ---------- ripasso a intervalli ----------
  const INTERVALLI = [1, 3, 7, 16, 35];
  const SRS = 'srs-v1';
  const domande = id => (window.DOMANDE || {})[id] || [];
  const qid = (capId, i) => `${capId}-${i}`;
  const statoDi = q => store.get(SRS, {})[q];
  // «La sapevo»: avanza di un intervallo (dopo 35 giorni la domanda è imparata). «Da rivedere»: torna domani.
  function segna(q, sapevo) {
    const all = store.get(SRS, {});
    const k = all[q]?.k || 0;
    all[q] = !sapevo ? { k: 0, d: piu(oggi(), INTERVALLI[0]) }
      : k >= INTERVALLI.length ? { k: k + 1, d: null }
      : { k: k + 1, d: piu(oggi(), INTERVALLI[k]) };
    store.set(SRS, all);
    return all[q];
  }
  // 'nuova' | 'oggi' (da ripassare) | 'programmata' | 'imparata'
  function stato(q) {
    const s = statoDi(q);
    if (!s) return 'nuova';
    if (s.d === null) return 'imparata';
    return s.d <= oggi() ? 'oggi' : 'programmata';
  }
  // Sapute = ultima risposta «La sapevo»; da ripassare = scadute oggi o prima.
  function conta(capIds) {
    const r = { tot: 0, sapute: 0, ripasso: 0, nuove: 0 };
    capIds.forEach(id => domande(id).forEach((_, i) => {
      const q = qid(id, i), s = statoDi(q), st = stato(q);
      r.tot++;
      if (st === 'nuova') r.nuove++;
      if (st === 'oggi') r.ripasso++;
      if (s && s.k > 0 && st !== 'oggi') r.sapute++;
    }));
    return r;
  }
  function daRipassareOggi() {
    const out = [];
    CAPITOLI.forEach(c => domande(c.id).forEach((d, i) => { if (stato(qid(c.id, i)) === 'oggi') out.push({ c, i, d }); }));
    return out;
  }

  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  return { MATERIE, CAPITOLI, COLLEGATI, INTERVALLI, cap, linkCap, store, oggi, piu, parse, iso, bella,
    domande, qid, statoDi, segna, stato, conta, daRipassareOggi, esc };
})();
