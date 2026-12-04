// Argomenti più frequenti all'esame orale, dalle esperienze dei colleghi
// (lista di D. Napoli in fondo alla dispensa «Better Call Saul» di M. Perrino).
// p: 1 = priorità massima, 2 = alta, 3 = moderata · n: menzioni circa · cap: capitoli del sito
// nota: correzione o precisazione rispetto alla lista originale
window.FREQUENTI = [
  { m: 'lavoro', p: 1, n: 18, t: 'Metalli tossici', cap: ['metalli'], d: 'Mercurio, cadmio, piombo, arsenico (è un metalloide), cromo: tossicocinetica, indicatori BEI, valori limite' },
  { m: 'lavoro', p: 1, n: 15, t: 'Rumore e ipoacusia da rumore', cap: ['rumore'], d: 'Audiogramma «a cucchiaio» (a V), valori 80/85/87 dB(A), STS, trauma acuto vs cronico, reclutamento' },
  { m: 'lavoro', p: 1, n: 14, t: 'Medico competente e figure dell\'81/08', cap: ['testounico', 'sorveglianza'], d: 'Ruoli di MC, RSPP, RLS e datore di lavoro; visite preventiva, periodica, cambio mansione, cessazione; sorveglianza sanitaria' },
  { m: 'lavoro', p: 1, n: 10, t: 'Asma occupazionale', cap: ['allergopatie'], d: 'Reversibilità dell\'ostruzione, test al salbutamolo, DD con BPCO, isocianati, RADS; l\'allontanamento è l\'unica terapia risolutiva' },
  { m: 'lavoro', p: 1, n: 9, t: 'Cancerogenesi occupazionale', cap: ['cancerogenesi'], d: 'Iniziazione, promozione, progressione; criteri di Bradford-Hill; classificazione IARC; genotossici vs epigenetici' },
  { m: 'lavoro', p: 1, n: 9, t: 'Radiazioni ionizzanti', cap: ['radiazioni'], d: 'Effetti stocastici vs deterministici, categorie A e B, organi radiosensibili, radon; la sorveglianza di A e B spetta al medico autorizzato' },
  { m: 'lavoro', p: 2, n: 8, t: 'Rischio biologico', cap: ['biologico', 'sanitari'], d: 'Operatori sanitari, profilassi post-esposizione HBV/HCV, TBC latente, indicatori di rischio biologico' },
  { m: 'lavoro', p: 2, n: 7, t: 'Monitoraggio biologico e ambientale, TLV', cap: ['valutazione'], d: 'TLV-TWA, STEL, Ceiling; indicatori di dose, effetto e suscettibilità; vantaggi e svantaggi dei due monitoraggi' },
  { m: 'lavoro', p: 2, n: 7, t: 'Pneumoconiosi', cap: ['pneumoconiosi'], d: 'Silicosi (patogenesi, quadri clinici), asbestosi, DD radiologica, mesotelioma (non dose-dipendente), forme collagene e non collagene' },
  { m: 'lavoro', p: 2, n: 6, t: 'Movimentazione manuale dei carichi', cap: ['ergonomia'], d: 'NIOSH con tutti i fattori di demoltiplicazione, MAPO; peso di riferimento 20 kg donna, 25 kg uomo' },
  { m: 'lavoro', p: 2, n: 6, t: 'Benzene', cap: ['solventi', 'cancerogenesi'], d: 'Effetti acuti e cronici, emopatie professionali, bioattivazione (benzene epossido), metaboliti urinari' },
  { m: 'lavoro', p: 2, n: 5, t: 'Alveolite allergica estrinseca', cap: ['allergopatie'], d: 'DD con l\'asma, criteri diagnostici principali (devono esserci tutti), BAL (CD4/CD8), DLCO, spirometria restrittiva' },
  { m: 'lavoro', p: 2, n: 5, t: 'Mobbing', cap: ['stress'], d: 'Verticale, orizzontale, strategico, affettivo; modello Ege; durata ≥ 6 mesi (quick mobbing 3 mesi, senza valore legale)' },
  { m: 'lavoro', p: 2, n: 5, t: 'N-esano e solventi', cap: ['solventi'], d: 'Neuropatia dying-back, bioattivazione a 2,5-esandione, lipofilia e assorbimento cutaneo, tricloroetilene' },
  { m: 'lavoro', p: 3, n: 4, t: 'Valutazione del rischio e DVR', cap: ['valutazione'], d: 'Contenuto del DVR, valutazione e gestione del rischio, partecipazione del MC' },
  { m: 'lavoro', p: 3, n: 3, t: 'Stress lavoro-correlato', cap: ['stress'], d: 'Metodologia INAIL', nota: 'I colleghi riportano che il docente vuole sentirlo definire rischio «misto». Nella classificazione dell\'81/08 è di solito tra i rischi trasversali (organizzativi): se lo dici, spiega che ha componenti di salute e organizzative.' },
  { m: 'lavoro', p: 3, n: 3, t: 'Dermatosi professionali', cap: ['dermatosi'], d: 'DAC vs DIC (lesioni «a occhio di pernice», cement burns), patch test sempre in ambiente protetto, orticaria da contatto, cloracne' },
  { m: 'lavoro', p: 3, n: 3, t: 'Videoterminali', cap: ['ergonomia'], d: 'Disturbi (non patologie), sick building syndrome' },
  { m: 'lavoro', p: 3, n: 3, t: 'Vibrazioni meccaniche', cap: ['rumore'], d: 'Mano-braccio (scala di Stoccolma 1986), corpo intero (l\'ernia discale è malattia professionale tabellata INAIL)' },
  { m: 'lavoro', p: 3, n: 2, t: 'Burnout', cap: ['stress', 'sanitari'], d: 'Maslach, tre dimensioni, l\'idealizzazione come principale fattore predisponente' },

  { m: 'legale', p: 1, n: 18, t: 'Consenso informato', cap: ['consenso'], d: 'L. 219/2017; consenso implicito, esplicito, presunto; minore, fiduciario, DAT; rifiuto di cure essenziali; videoregistrazione' },
  { m: 'legale', p: 1, n: 15, t: 'Lesioni personali', cap: ['penale'], d: 'Lievi, gravi, gravissime; definizione legale di malattia; perdita della funzionalità di un arto', nota: 'Lo sfregio e la deformazione permanente del viso sono reato autonomo (art. 583-quinquies c.p.) dalla L. 69/2019 (Codice Rosso), non dal 2020.' },
  { m: 'legale', p: 1, n: 12, t: 'Referto e denuncia', cap: ['informativa'], d: 'Differenze, quando e come si compilano, qualifiche del medico (pubblico ufficiale, incaricato di pubblico servizio, esercente un servizio di pubblica necessità), destinatari' },
  { m: 'legale', p: 1, n: 12, t: 'Segreto professionale e privacy', cap: ['segreto'], d: 'Segreto naturale, professionale e d\'ufficio; GDPR 2016/679 e D.lgs 101/2018; dolo e colpa nelle diverse violazioni' },
  { m: 'legale', p: 1, n: 10, t: 'Tanatologia', cap: ['tanatologia'], d: 'Ipostasi (mobili e fisse, colore), rigor mortis (ATP), algor mortis (fattori che lo modificano), fenomeni tardivi' },
  { m: 'legale', p: 1, n: 9, t: 'IVG', cap: ['ivg'], d: 'L. 194/78, entro e oltre i 90 giorni, minore e giudice tutelare, obiezione di coscienza, feto con possibilità di vita autonoma' },
  { m: 'legale', p: 2, n: 8, t: 'Responsabilità professionale', cap: ['responsabilita'], d: 'Gelli-Bianco (L. 24/2017) vs Balduzzi; colpa generica e specifica; responsabilità civile, penale, contabile, deontologica; principio di affidamento' },
  { m: 'legale', p: 2, n: 7, t: 'Traumatologia forense', cap: ['lesivita'], d: 'Ferite da taglio (codette), da punta, lacero-contuse; arma da fuoco (foro di entrata e di uscita, rosata); investimento' },
  { m: 'legale', p: 2, n: 6, t: 'Accertamento della morte', cap: ['tanatologia'], d: 'Morte cardiaca vs cerebrale, criteri, trapianti e silenzio-assenso', nota: 'Il silenzio elettrico cerebrale va documentato con EEG per almeno 30 minuti (DM 11/4/2008), non «20-30». Il silenzio-assenso della L. 91/1999 non è mai stato attuato: vale la dichiarazione di volontà, altrimenti decidono i familiari.' },
  { m: 'legale', p: 2, n: 5, t: 'Cartella clinica', cap: ['documenti'], d: 'Atto pubblico di fede privilegiata; custode (primario, poi direttore sanitario); conservazione illimitata', nota: 'La lista parla di «3 tipi di consenso» e dice che solo le strutture private fanno firmare il consenso ai dati. Per il GDPR il trattamento dei dati a fini di cura non richiede consenso, né nel pubblico né nel privato. Servono consensi distinti per altre finalità (dossier sanitario, ricerca, comunicazioni a terzi).' },
  { m: 'legale', p: 2, n: 5, t: 'DAT e pianificazione condivisa delle cure', cap: ['finevita'], d: 'DAT vs pianificazione condivisa (art. 5 L. 219/2017), quando si possono disattendere, limiti (no eutanasia), fiduciario e conflitti' },
  { m: 'legale', p: 2, n: 4, t: 'Annegamento', cap: ['lesivita', 'tanatologia'], d: 'Acqua dolce vs salata, fungo schiumoso, segni al sopralluogo' },
  { m: 'legale', p: 2, n: 4, t: 'Nesso causale', cap: ['responsabilita'], d: 'I 5 criteri; differenze tra ambito civile, penale e previdenziale; condotte omissive, concause, causalità generale e individuale' },
  { m: 'legale', p: 3, n: 4, t: 'Sicurezza sociale (INAIL, INPS)', cap: ['assicurazioni'], d: 'Invalidità civile (soglie 34% e 46%), indennità di accompagnamento, ciechi e sordi civili, causa di servizio' },
  { m: 'legale', p: 3, n: 3, t: 'Imputabilità e capacità giuridica', cap: ['intro', 'tossicologia'], d: 'Capacità di intendere e di volere, elemento psicologico del reato (dolo, colpa, preterintenzione), stupefacenti' },
  { m: 'legale', p: 3, n: 3, t: 'Asfissie meccaniche', cap: ['lesivita'], d: 'Strangolamento vs strozzamento, impiccamento, soffocamento, frattura del dente dell\'epistrofeo' },
  { m: 'legale', p: 3, n: 3, t: 'TSO e ASO', cap: ['consenso'], d: 'Presupposti, forma coattiva e non coattiva, minore, differenza con il ricovero volontario' },
  { m: 'legale', p: 3, n: 3, t: 'Sperimentazione clinica', cap: ['sperimentazione'], d: 'Codice di Norimberga, Regolamento UE 536/2014, Comitato etico (struttura e ruolo), fasi del trial' },
  { m: 'legale', p: 3, n: 3, t: 'Malattie professionali e infortuni', cap: ['assicurazioni'], d: 'Differenze giuridiche, tabelle INAIL, concetto giuridico di malattia' }
];

// Consigli dei colleghi, con la verifica fatta sul materiale del sito.
window.FREQUENTI_NOTE = [
  { t: 'Radiazioni', v: 'ok', d: 'Ora è il medico autorizzato, non il competente, a seguire i lavoratori di categoria A e di categoria B (D.lgs 101/2020). Molti studenti sono stati colti impreparati.' },
  { t: 'Rumore', v: 'ok', d: 'Dire subito 80 / 85 / 87 dB(A). La «A» indica la curva di ponderazione A, che imita la sensibilità dell\'orecchio.' },
  { t: 'Lesioni personali', v: 'corretto', d: 'Lo sfregio e la deformazione permanente del viso sono un reato autonomo (art. 583-quinquies c.p.), introdotto dalla L. 69/2019, non nel 2020.' },
  { t: 'Lesioni personali', v: 'da verificare', d: 'Secondo i colleghi la perdita della milza è lesione gravissima per una sentenza recente della Cassazione. Non ho trovato la sentenza: per l\'orientamento tradizionale la splenectomia è lesione grave (indebolimento permanente). Se esce, cita entrambe le letture.' },
  { t: 'Consenso informato', v: 'ok', d: 'Non si «informa» più il paziente, si «comunica»: la comunicazione è bidirezionale e il tempo della comunicazione è tempo di cura (L. 219/2017).' },
  { t: 'Consenso informato', v: 'corretto', d: 'La lista dice che solo le strutture private fanno firmare il consenso al trattamento dei dati. Per il GDPR il trattamento a fini di cura non richiede consenso, né nel pubblico né nel privato.' },
  { t: 'Tanatologia', v: 'ok', d: 'Il docente non vuole la descrizione dell\'algor mortis imparata a memoria, ma un ragionamento pratico e clinico.' },
  { t: 'Tanatologia', v: 'corretto', d: 'La lista parla di un «picco a 39 °C subito dopo la morte». Non è la regola: di solito la temperatura resta stabile per qualche ora (plateau) e poi scende. Un aumento dopo la morte si vede solo in casi particolari, come asfissie, infezioni, colpo di calore e cocaina o ecstasy.' },
  { t: 'Asma occupazionale', v: 'ok', d: 'L\'unico approccio risolutivo è l\'allontanamento dalla fonte, non i DPI.' }
];
