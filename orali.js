// Esperienze orali (sessioni 2025-2026), raccolte da più colleghi e ordinate per capitolo del sito.
// Fonti: «Esperienze orali ordinate per argomento», «orali legale 26-20» (D. Stabile), EO 14/1, 15/6, 1/7 e 15/7/2026.
// Per ogni voce: q = cosa chiedono · a = risposta attesa o precisazione del professore · p = professore (se noto)
// n = nota di verifica: il prof. dice qualcosa che non coincide con la norma o con il testo, oppure va precisato
// f = quante volte compare nelle esperienze (se indicato)
window.ORALI_PROF = [
  { m: 'legale', nome: 'Policino', d: 'Parla molto e fa lunghe digressioni: ascoltalo, annuisci e sorridi. Vuole le sue definizioni (referto, certificato) e casi pratici. Se sbagli ti spiega l\'argomento senza metterti a disagio; apprezza la sincerità. Consiglia le sue lezioni su denuncia e referto.' },
  { m: 'legale', nome: 'Paternoster', d: 'Il più severo: entra nel dettaglio giuridico oltre la dispensa, contesta le definizioni «da dispensina» (mummificazione, armi da fuoco, Gelli-Bianco) e ragiona per casi clinici. Chiede molto INPS, INAIL e invalidità civile con le percentuali. Spesso comunque voti alti.' },
  { m: 'legale', nome: 'Graziano', d: 'Domande precise e prevedibili: cartella clinica, certificato, L. 219/2017, invalidità civile, pretestazione. Ti aiuta se ti blocchi.' },
  { m: 'legale', nome: 'Di Lorenzo', d: 'Valutazione del danno (patrimoniale, biologico, morale, esistenziale, perdita di chance), lesioni personali, INAIL, invalidità civile. Vuole esempi di danno alla persona, non alle cose.' },
  { m: 'legale', nome: 'Capasso', d: 'Spesso parte con «di cosa vogliamo parlare?». Delitti contro l\'incolumità, referto e denuncia, morte cerebrale, fenomeni trasformativi. Tranquillo.' },
  { m: 'legale', nome: 'Pieri', d: 'Tanatologia ragionata: non vuole la curva a S imparata a memoria, ma come cambia con le condizioni (tropici, tuta ignifuga, massa corporea).' },
  { m: 'lavoro', nome: 'Fontana', d: 'Cancerogenesi, vibrazioni (con i valori limite), rumore, dermatiti (anche le serie del patch test), asma con la diagnosi completa (valore della metacolina). Preciso ma tranquillo.' },
  { m: 'lavoro', nome: 'Rosso, Leso e altri', d: 'Pneumoconiosi, rischio biologico con classificazione, TBC, cromo, radiazioni. Esami descritti come tranquilli; una prof. «mette a proprio agio».' }
];

window.ORALI = {
  // ---------------- MEDICINA LEGALE ----------------
  intro: [
    { q: 'Definizione di medicina legale e ruolo del medico legale; i 5 criteri del nesso causale', p: 'Policino' },
    { q: 'Elementi psicologici del reato', a: 'Dolo, colpa (generica: negligenza, imprudenza, imperizia, con esempi; specifica: violazione di leggi, regolamenti, ordini, discipline) e preterintenzione. Chiamali «elementi psicologici del reato».' },
    { q: 'Imputabilità e capacità di intendere e di volere', a: 'Lo stupefacente esclude l\'imputabilità solo se l\'assunzione non è volontaria (caso fortuito o forza maggiore, art. 91 c.p.); se volontaria o preordinata non la esclude (artt. 92-93).', n: 'Un collega riporta che alcolisti e tossicodipendenti «non rientrano mai» tra gli incapaci: la cronica intossicazione da alcol o stupefacenti può invece dare vizio totale o parziale di mente (art. 95 c.p.).' },
    { q: 'Codice penale e codice di procedura penale', a: 'Nel codice penale sono scritti i reati e le pene; in quello di procedura penale come si svolge il processo.', p: 'Policino' },
    { q: 'Legge e decreto legislativo', a: 'La Gelli-Bianco è una legge (approvata dal Parlamento), non un decreto legislativo (emanato dal Governo su delega del Parlamento).', p: 'Policino' },
    { q: 'Processo penale e civile: chi avvia, chi condanna', a: 'Il penale inizia con le indagini preliminari del PM; il civile con l\'atto di citazione dell\'avvocato del danneggiato. L\'ergastolo lo infliggono Corte d\'Assise e Corte d\'Assise d\'appello.', p: 'Policino' }
  ],
  documenti: [
    { q: 'Cosa vuol dire «certificare»', a: 'Dal latino <i>certum facere</i>: comunicare informazioni di natura tecnica, direttamente obiettivate, che vengono date per certe. Non parla di «veridicità» perché «gli unici custodi della verità sono Dio e la giustizia».', p: 'Policino' },
    { q: 'Struttura del certificato', a: 'Quattro parti: 1) dati del medico (identità, titoli, indirizzo e recapiti); 2) dati del paziente; 3) ciò che si certifica, cioè anamnesi ed esame obiettivo (l\'unica parte oggettiva); 4) data e firma.', p: 'Policino' },
    { q: 'Falso ideologico, falso materiale, certificato erroneo', a: 'Il falso ideologico si commette nell\'esame obiettivo, attestando fatti non veri. Se è il paziente a simulare o dissimulare, il certificato è <b>erroneo</b>, non falso. Chi cancella dati dalla cartella clinica commette falso materiale (e ideologico).', p: 'Policino' },
    { q: 'Il certificato che il medico fa più spesso', a: 'La «certificazione delle proprie competenze»: presentarsi al paziente come medico o specialista (la laurea appesa in studio).', p: 'Policino' },
    { q: 'Certificato, certificazione, attestazione, referto e denuncia: differenze' },
    { q: 'Cartella clinica: definizione precisa', a: 'Atto pubblico <b>di fede privilegiata</b> per i fatti attestati dal sanitario: fa fede fino a querela di falso. Custode: il direttore della struttura complessa durante il ricovero, poi la Direzione sanitaria. Conservazione illimitata. Copia al paziente entro 7 giorni (integrazioni entro 30). Per ricerca si consulta solo con consenso o con dati anonimizzati.', p: 'Policino, Graziano', f: 4 },
    { q: 'Vetrini e blocchetti in paraffina', a: 'Vetrini istologici almeno 10 anni, blocchetti in paraffina almeno 20 anni (dal materiale dei colleghi).' },
    { q: 'Quanti consensi firma il paziente durante il ricovero', a: 'Per il prof.: tre (trattamento sanitario, trattamento dei dati, trasferimento dei dati); le strutture pubbliche non farebbero firmare quello sui dati.', p: 'Policino', n: 'Per il GDPR (art. 9.2.h) e il D.lgs 101/2018 il trattamento dei dati a fini di cura non richiede consenso né nel pubblico né nel privato; servono consensi distinti per dossier sanitario, FSE, ricerca e comunicazioni a terzi. All\'esame riporta la sua risposta, ma conosci la regola.' },
    { q: 'Fascicolo sanitario elettronico; entro quanto si consegna la cartella', p: 'Graziano' }
  ],
  informativa: [
    { q: 'Definizione di referto', a: '«È una notizia di reato che qualsiasi medico è tenuto a redigere nel caso in cui si trovi davanti ai caratteri di un reato perseguibile d\'ufficio». Esordire dicendo che il referto è un tipo di denuncia piace.', p: 'Policino', f: 5 },
    { q: 'Chi fa il referto e chi la denuncia', a: 'Per i prof. il referto lo fa il medico libero professionista (esercente un servizio di pubblica necessità); il medico pubblico ufficiale o incaricato di pubblico servizio fa la denuncia. Il contenuto dei due atti è lo stesso.', p: 'Capasso, Policino, Paternoster', n: 'Per legge l\'obbligo di referto (art. 365 c.p.) riguarda chiunque eserciti una professione sanitaria e presti assistenza; per il pubblico ufficiale o l\'incaricato di pubblico servizio l\'obbligo di denuncia (artt. 361-362) lo assorbe. In pratica quindi il referto è l\'atto del libero professionista.' },
    { q: 'Ferito da arma da fuoco in pronto soccorso: referto o denuncia?', a: 'Denuncia, perché il medico di PS è pubblico ufficiale.', p: 'Paternoster' },
    { q: '«Rapporto» e denuncia', a: 'Il termine «rapporto» appartiene al vecchio codice: oggi si parla di denuncia.', p: 'Policino' },
    { q: 'Opera e assistenza', a: 'Assistenza = procedure diagnostiche e terapeutiche. Opera = ogni altra attività del medico (consulenza tecnica, autopsia, parere medico-legale).', p: 'Capasso' },
    { q: 'Compilare il referto passo per passo', a: 'Ferito d\'arma da fuoco: descrivi minuziosamente le lesioni (servono a stabilire dolo e gravità); sede e numero dei colpi orientano sulla natura dolosa; le informazioni sull\'arma vengono prima dall\'anamnesi. Se il ferito è incosciente o morto lo identifichi dai documenti che ha con sé.', p: 'Policino, Di Lorenzo' },
    { q: 'Più medici presenti: quanti referti?', a: 'Tutti sono obbligati, ma possono redigere e firmare un unico atto (art. 334 c.p.p.); chi non è d\'accordo ne scrive un altro assumendosene la responsabilità.', p: 'Policino' },
    { q: 'A chi si invia e quando', a: 'Al PM o a un ufficiale di polizia giudiziaria, entro 48 ore o subito se c\'è pericolo nel ritardo (prima a voce, poi per iscritto). Il prof. sottolinea anche il <b>sindaco</b>: nei comuni senza Polizia, Carabinieri o Guardia di Finanza è ufficiale di polizia giudiziaria (art. 57 c.p.p.).', p: 'Policino' },
    { q: '«Pericolo di vita»', a: 'Ha valore diagnostico, non prognostico: è un dato obiettivabile (frequenza cardiaca, respiro, stato di coscienza). Da solo configura lesione grave.', p: 'Policino, Di Lorenzo' },
    { q: 'Quando il medico è un normale cittadino?', a: 'Mai, «a casa soja» (a casa sua).', p: 'Policino' }
  ],
  segreto: [
    { q: 'Segreto naturale, professionale e d\'ufficio', a: 'La rivelazione del segreto d\'ufficio è punibile anche per colpa ed è procedibile d\'ufficio; quella del segreto professionale (art. 622 c.p.) solo per dolo e a querela della persona offesa.', p: 'Paternoster' },
    { q: 'Chi è tenuto al segreto professionale (art. 622 c.p.)', a: 'Chiunque ne abbia notizia per ragione della propria professione: anche l\'elettricista che ascolta l\'anamnesi. Il segreto resta anche dopo la morte del paziente.' },
    { q: 'Partner di un paziente con HIV o MST', a: 'Non si rivela: va mantenuto il segreto, altrimenti si commette reato.', p: 'Policino', n: 'La L. 135/1990 vieta di comunicare la sieropositività senza consenso. Si discute solo di casi estremi (stato di necessità), ma all\'esame la risposta attesa è «no».' },
    { q: 'Privacy: norme e tutela pratica', a: 'Regolamento UE 2016/679 (GDPR), da cui il D.lgs 101/2018. Spiega cosa diresti al paziente (chi usa i dati, che restano suoi, che può revocare il consenso), poi la custodia: archivi chiusi, computer con password, meglio ancora un computer con password chiuso in un armadio a chiave. Il Garante della privacy ha un sito che il prof. si aspetta tu abbia consultato.', p: 'Di Lorenzo, Policino' },
    { q: 'Trasmissione e divulgazione del segreto; norme imperative e permissive' }
  ],
  consenso: [
    { q: 'Le novità della L. 219/2017', a: '1) Fiduciario: il paziente può indicare chi riceve le informazioni ed esprime il consenso al suo posto. 2) Consenso scritto, videoregistrato o con dispositivi che permettono al disabile di esprimersi. 3) Non si «informa», si <b>comunica</b>: dialogo bidirezionale, e il tempo della comunicazione è tempo di cura. 4) Si possono rifiutare anche nutrizione e idratazione artificiali.', p: 'Graziano, Policino', f: 7 },
    { q: 'Gli 8 articoli della L. 219/2017', a: '1 consenso informato · 2 terapia del dolore, divieto di ostinazione irragionevole, dignità nel fine vita · 3 minori e incapaci · 4 DAT · 5 pianificazione condivisa delle cure · 6-8 norme transitorie e finali. Chiedono soprattutto i primi 5.' },
    { q: 'Consenso: autorizzazione o dichiarazione di volontà?', a: 'Il consenso alle cure non è un\'autorizzazione ma una dichiarazione di volontà.', n: 'Policino però ha accettato anche «autorizzazione che il paziente dà al medico…»: adatta la definizione al docente.' },
    { q: 'Consenso esplicito, implicito, presunto', a: 'Implicito: il paziente ha già l\'informazione dall\'esperienza (la visita di controllo è il primo esempio). Se una donna ha vergogna a spogliarsi le spieghi perché serve la visita, e se non è urgente la rimandi. Il ginecologo che non spiega in cosa consiste la visita rischia l\'accusa di violenza sessuale.', p: 'Policino' },
    { q: 'Consenso «allargato» o «generico»', a: 'Non esiste, quindi non citarlo: il consenso è specifico per il singolo trattamento.' },
    { q: 'Rifiuto e rinuncia', a: 'Rifiuto: non si accetta il trattamento. Rinuncia: si cambia idea dopo averlo accettato. Si possono esprimere anche prima (pianificazione condivisa) e vanno annotati in cartella e nel fascicolo sanitario elettronico.' },
    { q: 'Paziente che non vuole essere informato', a: 'È legittimo, purché indichi chi riceverà le informazioni al suo posto.' },
    { q: 'Gli errori del caso: specializzando mandato 2 ore prima dell\'intervento a raccogliere il consenso', a: 'Tempo troppo breve per decidere, e il consenso lo raccoglie il medico che esegue, non un delegato.' },
    { q: 'Prima della L. 219: quando era obbligatorio il consenso scritto', a: 'Trapianti, accertamento HIV (L. 135/1990), trasfusioni ed emoderivati (DM 15/1/1991), sperimentazione clinica (DM 27/4/1992), PMA (L. 40/2004).' },
    { q: 'Consenso nel minore', a: 'Sotto i 6 anni si spiega con disegni e giochi; 6-12 anni informazione scritta semplificata; 12-18 anni serve l\'<b>assenso</b> del minore, ma il consenso resta dei genitori. Il minore decide da solo per IVG (con le procedure della L. 194), tossicodipendenza, contraccettivi. Concetti di «grande minore» e di minore emancipato.' },
    { q: 'Genitori in disaccordo, o che rifiutano una trasfusione al figlio', a: 'Se c\'è tempo decide il giudice tutelare (art. 3 c. 5 L. 219/2017), nell\'interesse del minore; in urgenza il medico interviene comunque (stato di necessità).', p: 'Paternoster', n: 'Qualcuno riporta che il prof. faccia nominare un amministratore di sostegno o che «prevalga il padre»: non ripeterlo. Per il codice civile (art. 316) in caso di disaccordo decide il giudice.' },
    { q: 'Fiduciario che rifiuta un trattamento essenziale (es. il nipote di un anziano)', a: 'Il medico rimette la decisione al giudice tutelare (art. 3 c. 5 e art. 4 c. 5 L. 219/2017): il fiduciario potrebbe avere secondi fini, come l\'eredità.' },
    { q: 'Istituti di protezione', a: 'Tutore (interdizione), curatore (inabilitazione), amministratore di sostegno, fiduciario: saperli distinguere bene. Attenzione: il minore si emancipa proprio sposandosi (art. 390 c.c.), con l’autorizzazione del tribunale per i minorenni (art. 84); il curatore non decide sul matrimonio, ma assiste l’emancipato negli atti di straordinaria amministrazione (artt. 394-395). Un collega è stato bocciato proprio su questo.', p: 'Paternoster' },
    { q: 'Casi in cui si prescinde dal consenso; TSO e ASO', a: 'Stato di necessità, consenso presunto, TSO (criteri, forma coattiva e non coattiva, minore) e ASO. In emergenza il medico agisce e chiede il consenso appena possibile.' },
    { q: 'Paziente poco scolarizzato', a: 'Linguaggio adeguato: non basta far firmare il modulo, il paziente può denunciare se non è stato messo in condizione di capire.' }
  ],
  finevita: [
    { q: 'DAT e pianificazione condivisa delle cure (PCC)', a: 'La PCC (art. 5) si fa quando la malattia è già nota e porterà a perdere la capacità di decidere; vincola il medico. Le DAT (art. 4) si possono disattendere se palesemente incongrue o se ci sono terapie nuove non prevedibili. Nelle DAT non si può chiedere l\'eutanasia.', f: 3 },
    { q: 'Limiti della legge sulle DAT', a: 'Per un prof. manca un registro nazionale efficace, quindi alcune DAT si perdono.', n: 'La Banca dati nazionale delle DAT esiste dal 2020 (DM 168/2019), ma non tutte le DAT vi confluiscono.' },
    { q: 'Eutanasia e suicidio assistito in Italia', a: 'Ricorda i casi recenti in cui il suicidio assistito è stato consentito (sentenze 242/2019, 135/2024 e 66/2025 della Corte costituzionale).' }
  ],
  sperimentazione: [
    { q: 'Sperimentazione clinica', a: 'Interessa più la parte etico-legale delle fasi: a chi si chiede l\'autorizzazione (comitato etico), principi cardine, Codice di Norimberga, Regolamento UE 536/2014, comitato etico (struttura e ruolo).' },
    { q: 'Convenzione di Oviedo, art. 5', a: 'Regola generale del consenso: nessun intervento senza consenso libero e informato.' }
  ],
  responsabilita: [
    { q: 'I 3 elementi della responsabilità sanitaria', a: 'Condotta, lesione e <b>danno</b> (ci tiene al terzo).', p: 'Graziano' },
    { q: 'Criteri del nesso causale', a: 'Tutti i criteri con i nomi ed esempi. Topografico: un trauma frontale può causare una lesione occipitale (colpo e contraccolpo). Di esclusione: bambino incosciente in PS per overdose di buprenorfina. Per Paternoster i 2 criteri generali sono epidemiologico-statistico e di rilevanza scientifica.' },
    { q: 'Nesso causale in ambito penale, civile e previdenziale', a: 'Penale: certezza processuale («oltre ogni ragionevole dubbio»). Civile: «più probabile che non». Previdenziale: basta che la concausa lavorativa abbia avuto un ruolo efficiente (equivalenza delle cause). Anche il nesso nelle condotte omissive.', p: 'Paternoster' },
    { q: 'Perché «sanitaria» e non «del sanitario»; i 5 tipi di responsabilità', a: 'Civile, penale, deontologica, amministrativa, contabile. La responsabilità penale è personale (art. 27 Cost.): comincia così, altrimenti sembra che tu non abbia capito. Nel civile possono rispondere terzi (struttura, assicurazione). Nel penale avvia il PM («denuncia», «querela»), nel civile l\'avvocato con la «citazione in giudizio».', p: 'Policino' },
    { q: 'Colpa generica, specifica e grave, con esempi', a: 'Colpa grave: operare l\'organo controlaterale, non trasfondere un paziente con Hb 3-4 g/dL. Non seguire le linee guida è colpa generica (le LG sono regole flessibili). Esempio di condotta dolosa: l\'«infermiere killer».', p: 'Policino, Graziano', n: 'Alcuni prof. chiamano «colpa specifica» la mancata acquisizione del consenso: è la loro lettura. In giurisprudenza la mancanza di consenso è soprattutto illecito civile (violazione dell\'autodeterminazione) e, se l\'esito è favorevole, non integra lesioni (Cass. SU Giulini, 2008).' },
    { q: 'Gelli-Bianco: titolo e articoli', a: '«Disposizioni in materia di sicurezza delle cure e della persona assistita, nonché in materia di responsabilità professionale degli esercenti le professioni sanitarie». Art. 2 Garante del diritto alla salute, art. 3 Osservatorio nazionale delle buone pratiche, art. 5 linee guida (SNLG) e buone pratiche solo in mancanza di LG, art. 6 (590-sexies c.p.) e sentenza Mariotti, art. 7 doppio binario, art. 9 rivalsa, art. 10 obbligo assicurativo. Confronto con la Balduzzi.', f: 5 },
    { q: 'Ogni quanto si aggiornano le linee guida', a: 'Il prof. si aspetta «ogni due anni». Si trovano nel Sistema nazionale linee guida (SNLG) dell\'ISS.' },
    { q: 'Paternoster sulla Gelli-Bianco', n: 'Riportato come «non esiste SNLG, non esiste imperizia lieve, non esiste colpa grave». Il SNLG esiste (ISS); il testo dell\'art. 590-sexies non distingue tra imperizia lieve e grave, distinzione reintrodotta dalla Cassazione (SU Mariotti, 2018). Con lui cita la legge alla lettera.' },
    { q: 'Responsabilità contrattuale ed extracontrattuale', a: 'Struttura: contrattuale (art. 1218 c.c.), il paziente prova danno e nesso, la struttura deve provare di aver adempiuto; prescrizione 10 anni. Medico dipendente: extracontrattuale (art. 2043), il paziente prova anche la colpa; prescrizione 5 anni. Medico di PS = extracontrattuale (non lo scegli tu); chirurgo plastico privato scelto dal paziente = contrattuale (in intramoenia invece la struttura risponde in via contrattuale e il medico ex art. 2043). L\'inversione dell\'onere della prova va spiegata «come un avvocato».' },
    { q: 'Rivalsa e assicurazione', a: 'La struttura si rivale sul sanitario solo per dolo o colpa grave; nel pubblico agisce il PM della Corte dei conti (danno erariale). L\'assicurazione per colpa grave la stipula il sanitario dipendente; il libero professionista deve assicurare tutta la responsabilità civile.' },
    { q: 'Responsabilità d\'équipe', a: 'Principio di affidamento: ognuno può confidare nel corretto operato dei colleghi, ma risponde se c\'erano segnali d\'allarme evidenti o se ha un ruolo di supervisione (capo-équipe e specializzando).' },
    { q: 'Obbligazione di mezzi o di risultato', a: 'Per i prof. è di risultato in chirurgia estetica e ortodonzia.', n: 'La giurisprudenza più recente tende a considerare di mezzi anche queste prestazioni, valutando l\'informazione data sul risultato atteso.' },
    { q: 'Novità sullo «scudo penale»', a: 'Un prof. ha chiesto le novità degli ultimi mesi: informati sullo stato della riforma che limita la punibilità alla colpa grave.' }
  ],
  penale: [
    { q: 'Lesioni personali e percosse', a: 'La lesione richiede una malattia nel corpo o nella mente; la percossa no. Le percosse sono a querela, ma diventano procedibili d\'ufficio se commesse contro personale sanitario (L. 113/2020): l\'unica percossa da refertare.', p: 'Capasso', f: 10 },
    { q: 'Concetto giuridico di malattia', a: 'Per il manuale (Lupariello, Di Vella) i 3 requisiti sono <b>anormalità</b> (peggioramento dello stato anteriore), <b>dinamismo</b> (processo in evoluzione verso guarigione, postumi o morte) e <b>disfunzionalità</b> (alterazione apprezzabile di una funzione, che prevale sul dato anatomico): probabilmente i «3 criteri come da libro» che vuole Paternoster. La necessità di cure aiuta a dimostrarla ma non è un requisito.', p: 'Paternoster' },
    { q: 'Lesioni gravi', a: 'Dille esattamente come il codice (art. 583): malattia che mette in pericolo la vita; malattia o incapacità di attendere alle ordinarie occupazioni per più di 40 giorni; indebolimento permanente di un senso o di un organo. Organo in senso medico-legale = apparato funzionale (il femore fa parte dell\'organo della deambulazione).', p: 'Paternoster, Policino' },
    { q: 'Lesioni gravissime', a: 'Malattia certamente o probabilmente insanabile (non «curabile ma non sanabile»); perdita di un senso; perdita di un arto o mutilazione che lo renda inservibile (conta la perdita della funzione, non solo l\'amputazione); perdita dell\'uso di un organo o della capacità di procreare (<i>impotentia generandi, coeundi, concipiendi</i>); permanente e grave difficoltà della favella. Studiale dal codice, non dalla dispensa.', p: 'Paternoster' },
    { q: 'Sfregio e deformazione del viso', a: 'Dal 2019 (L. 69/2019, art. 583-quinquies c.p.) sono un reato autonomo, punito più duramente. L\'orecchio fa parte del volto.', p: 'Paternoster' },
    { q: 'Perdita della milza', a: 'Per Paternoster è lesione gravissima secondo la Cassazione più recente: equivale alla perdita dell\'uso di un organo.', p: 'Paternoster', n: 'Orientamento non uniforme: il manuale Lupariello-Di Vella considera la splenectomia lesione grave (indebolimento, funzione vicariata da altri tessuti). Con lui rispondi «gravissima», citando anche la lettura del manuale.' },
    { q: 'Estrazione di un bulbo oculare', a: 'Lesione grave (indebolimento del senso, se l\'altro occhio vede), più il reato autonomo di deformazione del viso.', p: 'Graziano' },
    { q: 'Perdita dei denti', a: 'Per il prof. gravissima, per la difficoltà della favella.', p: 'Paternoster', n: 'Dipende dal caso: è gravissima solo se la difficoltà della favella è permanente e grave; altrimenti grave o deformazione del viso.' },
    { q: 'Lesioni colpose: quando il referto', a: 'Sono procedibili d\'ufficio (quindi si refertano) solo se gravi o gravissime e avvenute violando le norme antinfortunistiche o di igiene del lavoro (art. 590 c.p.).' },
    { q: 'Delitti contro l\'incolumità a sé stanti', a: 'Mutilazioni genitali femminili (583-bis, procedibili d\'ufficio: es. bambina mutilata per riti religiosi), lesioni a personale sanitario (583-quater), deformazione del viso (583-quinquies).' },
    { q: 'Sparo al cuore con riduzione della frazione d\'eiezione', a: 'Lesione personale dolosa grave (indebolimento permanente di un organo).', p: 'Capasso' },
    { q: 'Ipoacusia di interesse penale', a: 'Colpo d\'arma da fuoco vicino all\'orecchio: lesione personale; se l\'altro orecchio è integro è indebolimento (grave), non perdita del senso. Differenza tra malattia e postumi.', p: 'Policino' },
    { q: 'Perché una coltellata a un eremita è una lesione e non una percossa?', a: 'Perché produce una malattia, indipendentemente dal fatto che la vittima abbia occupazioni da cui restare assente.', p: 'Paternoster' }
  ],
  violenza: [
    { q: 'Definizione di violenza sessuale', a: '«Un contatto tra due regioni del corpo a valenza sessuale senza il consenso di una delle due persone».', p: 'Policino', f: 3 },
    { q: 'Violenza sull\'adulto e sul minore', a: 'Differenza tra querela (adulto) e procedibilità d\'ufficio (minore); collegamento con il referto.' },
    { q: 'Maltrattamento del bambino', a: 'Fascia più colpita: primi mesi di vita (shaken baby syndrome: emorragia cerebrale e retinica bilaterale). Sospetto: lesioni in sedi tipiche (dorso, cosce, mani, dorso dei piedi) e di colore diverso, cioè in fasi diverse di guarigione (abusi ripetuti). Poi: come referti.' }
  ],
  ivg: [
    { q: 'Le tre definizioni di aborto', a: 'Medico-legale: interruzione della gravidanza prima del termine fisiologico con morte del prodotto del concepimento. Diritto canonico: espulsione naturale (<i>egressio</i>) o provocata (<i>ejectio</i>) di un feto non atto alla vita autonoma. Ostetricia: interruzione nei primi 180 giorni dall\'ultima mestruazione, con o senza espulsione.', f: 11 },
    { q: 'Perché serviva una legge (prima del 1978)', a: 'Prima era reato perché il prodotto del concepimento valeva più della salute psicofisica della donna: ci tengono molto.' },
    { q: 'Iter, entro e oltre i 90 giorni, pericolo «grave» e «serio»', a: 'Entro 90 giorni: «serio pericolo» per la salute fisica o psichica; dopo i 90: «grave pericolo» per la vita o la salute, anche per malformazioni. Il medico può evitare l\'IVG solo all\'inizio, esplorando con la donna le alternative.' },
    { q: 'Feto con sindrome di Down', a: 'Dopo i 90 giorni l\'IVG è possibile solo se c\'è grave pericolo per la salute psicofisica della donna, da accertare (consulenza psichiatrica). Alla 23ª settimana, con possibilità di vita autonoma, la malformazione da sola non basta.', n: 'Con possibilità di vita autonoma l\'IVG resta possibile solo per grave pericolo per la vita della donna (art. 6 lett. a e art. 7), e il medico deve tutelare la vita del feto: non dire «dopo 22 settimane non si può mai».' },
    { q: 'Minorenne', a: 'Entro 90 giorni serve l\'assenso dei genitori o l\'autorizzazione del giudice tutelare, «dirimente quando la minore non vuole dirlo ai genitori». Dopo i 90 giorni si procede come per la maggiorenne.', n: 'Un collega ha capito che per Paternoster «non serve il giudice tutelare»: la L. 194 (art. 12) lo prevede, ripeti la legge.' },
    { q: 'Il partner può opporsi?', a: 'Mai. Può chiederla solo se la donna è incapace di intendere e di volere.' },
    { q: 'Dove si può fare; obiezione di coscienza; sterilità e infertilità (4 cause nella donna, 2 nell\'uomo secondo la legge)' }
  ],
  assicurazioni: [
    { q: 'Danno alla persona in ambito civile', a: 'Danno attuale, potenziale e aleatorio. Patrimoniale: danno emergente (spese sanitarie, farmaci, riabilitazione: non usare l\'esempio del danno all\'auto) e lucro cessante, sia presenti sia futuri; valuta la capacità lavorativa <b>specifica</b>. Nel bambino o nello studente si considera la capacità lavorativa potenziale (chi perde una gamba da bambino non potrà fare i lavori in piedi).', p: 'Di Lorenzo', f: 4 },
    { q: 'Danno non patrimoniale', a: 'Biologico (spetta a tutti), morale (sofferenza), esistenziale (vita di relazione: chi non può più fare sport, la madre che assiste il figlio tetraplegico). Anche perdita di chance e ritardata diagnosi: il paziente oncologico non informato perde quantità e <b>qualità</b> di vita; la gestante a cui non si comunica una malformazione perde la possibilità di interrompere la gravidanza.', p: 'Di Lorenzo' },
    { q: 'INPS, INAIL e assistenza: tutte le prestazioni e a chi spettano', a: 'Studia bene la tabella dei benefici per percentuale di invalidità: la chiedono spesso e nel dettaglio.', p: 'Paternoster', f: 8 },
    { q: 'Invalidità civile', a: '34% (un terzo, «33,3 periodico») per lo status di invalido, 46% per il collocamento mirato; poi le soglie fino all\'accompagnamento. La riduzione della capacità lavorativa generica vale solo tra 18 e 67 anni; sotto e sopra si valutano le «difficoltà persistenti a svolgere i compiti propri dell\'età». È un requisito biologico, non una soglia di danno biologico. Serve la residenza in Italia (anche gli stranieri regolari), non la cittadinanza; ci sono limiti di reddito.', p: 'Paternoster, Graziano' },
    { q: 'INPS: inabilità e invalidità', a: 'Pensione ordinaria di inabilità: impossibilità assoluta di qualsiasi lavoro (non si può lavorare). Assegno ordinario di invalidità: capacità ridotta a meno di un terzo in occupazioni confacenti alle attitudini.', p: 'Paternoster', n: 'Il prof. parla di capacità lavorativa «ultra-generica» per l\'inabilità; per l\'assegno la legge si riferisce alla capacità «semi-specifica».' },
    { q: 'Doppia tutela', a: 'Chi diventa paraplegico per malattia professionale è tutelato solo dall\'INAIL, non anche come invalido civile.', p: 'Graziano' },
    { q: 'Indennità di accompagnamento e di frequenza; ciechi e sordi civili', p: 'Graziano, Paternoster' },
    { q: 'Sicurezza sociale', a: '«Ognuno ha diritto a mezzi adeguati per le proprie esigenze di vita, a prescindere da età, malattia, disoccupazione involontaria»: oggi è tutelato anche il disoccupato involontario.', p: 'Graziano' },
    { q: 'Causa di servizio', a: 'Equo indennizzo e pensione privilegiata: dal 2011 valgono solo per militari e comparti sicurezza e difesa, non più per tutti i dipendenti pubblici.', p: 'Policino' },
    { q: 'Infortunio sul lavoro', a: 'Definizione parola per parola: causa violenta, esterna, occasione di lavoro. La puntura con ago e l\'infezione da HCV o HBV sono infortunio, non malattia professionale (l\'agente biologico è causa violenta).', p: 'Paternoster' },
    { q: 'INAIL', a: 'Prestazioni, indennizzo e franchigia con le percentuali; differenza tra indennizzo e risarcimento; rivalsa INAIL sul datore di lavoro; tabella delle malattie professionali in 3 colonne (malattia, lavorazione o agente, periodo massimo di indennizzabilità); gli infortuni più frequenti in Italia.', p: 'Paternoster, Policino' },
    { q: 'Rischio generico, generico aggravato e specifico', a: 'Per Paternoster conta solo la probabilità: basso, intermedio, alto rischio. Anche le definizioni di rischio, pericolo ed esposizione con esempi.', p: 'Paternoster' },
    { q: 'Menomazioni multiple', a: 'La formula di Balthazard (oggi detta riduzionistica): il prof. apprezza che tu la ricordi.', p: 'Graziano' },
    { q: 'Polizze infortuni: concause', a: 'Di evento, di lesione e di menomazione, con esempi, e quali escludono l\'indennizzo. Concause sopravvenute: complicanze dopo l\'infortunio (frattura di femore con infezione ospedaliera).' }
  ],
  perizia: [
    { q: 'Simulazione, dissimulazione, pretestazione', a: 'La pretestazione fa parte del «trio» con simulazione e dissimulazione: chiesta spesso, anche solo la definizione.', p: 'Graziano, Paternoster' },
    { q: 'CTU e perizia', a: 'Il primo momento del processo penale sono le indagini preliminari; nel civile l\'azione del danneggiato tramite il suo avvocato.', p: 'Policino' }
  ],
  identificazione: [
    { q: 'Perché oggi è importante l\'identificazione', a: 'Migranti morti in mare e stima dell\'età per sapere se sono minori, con diritti diversi.' },
    { q: 'Età prima o dopo i 14 anni (imputabilità)', a: 'Maturazione dentaria e ossificazione; il prof. voleva il sesamoide del pollice, che compare intorno ai 12-14 anni.' },
    { q: 'Cadavere carbonizzato', a: 'DNA dalla polpa dentaria; se non ci sono denti, dalle ossa.' },
    { q: 'Sesso dallo scheletro', a: 'Nei maschi le inserzioni muscolari più sviluppate rendono più marcati i rilievi ossei.' },
    { q: 'Genetica forense: scopi e metodi' }
  ],
  tanatologia: [
    { q: 'Constatazione e accertamento della morte', a: 'Sulla scena prima <b>constati</b> la morte (assenza di polso, poi i segni dalla testa ai piedi) e identifichi il cadavere; l\'accertamento è un\'altra cosa. Senza strumenti basta in caso di segni certi: maciullamento, decapitazione, putrefazione, carbonizzazione.', p: 'Policino, Paternoster', f: 6 },
    { q: 'Morte cardiaca', a: 'Paziente in arresto: prima rianimi, poi accerti con ECG continuo di almeno 20 minuti in asistolia (L. 578/1993, DM 11/4/2008). Si segue un protocollo, non una linea guida.', p: 'Paternoster', n: 'Un collega riporta che il prof. colleghi l\'accertamento alla Gelli-Bianco: le norme sono la L. 578/1993 e il DM 11 aprile 2008.' },
    { q: 'Morte encefalica', a: 'In terapia intensiva non usi ECG né respiro spontaneo (il paziente è ventilato): criteri neurologici. Collegio di tre medici (se manca il medico legale, un medico di direzione sanitaria); osservazione di almeno 6 ore per tutte le età, con 2 accertamenti (all\'inizio e alla fine); verbale all\'unanimità, poi l\'eventuale prelievo di organi.', p: 'Capasso, Paternoster' },
    { q: 'Lesioni vitali o post-mortali', a: 'Le vitali hanno reazione infiammatoria (infiltrato leucocitario, stravaso): in caso di dubbio decide l\'istologia.' },
    { q: 'Raffreddamento (algor mortis)', a: 'La curva a S italica dipende dai processi metabolici residui, ma il prof. vuole sapere come cambia: ai tropici, con una tuta ignifuga, con massa corporea diversa.', p: 'Pieri', n: 'Policino parla di un picco a 39 °C dopo la morte: non è la regola (di solito c\'è un plateau), succede in asfissie, infezioni, colpo di calore, droghe.' },
    { q: 'Rigidità (rigor mortis)', a: 'Dovuta all\'esaurimento dell\'ATP; inizia dai muscoli piccoli (mandibola) con andamento centripeto; nella persona esile compare e si risolve prima.', p: 'Paternoster' },
    { q: 'Ipostasi: cosa permettono di dedurre', a: 'Posizione del cadavere (a guanto e calza nell\'impiccato), spostamenti, epoca della morte, causa (cianotiche nelle asfissie, rosso ciliegia nel CO).', p: 'Paternoster' },
    { q: 'Fenomeni trasformativi', a: 'Autolisi e autodigestione (sapere la differenza); putrefazione (più rapida d\'estate, fasi); speciali: macerazione, saponificazione (cadaveri sommersi, senza ossigeno), mummificazione, corificazione. Paternoster contesta la definizione di mummificazione della dispensa: studiala da un manuale.', p: 'Capasso, Paternoster' },
    { q: 'Midriasi o miosi nel cadavere; quando usare rigor e ipostasi; chi decide se il cadavere è di interesse medico-legale', p: 'Policino' },
    { q: 'Prelievo di organi', a: 'Consenso, dissenso o silenzio espressi in vita: in assenza di dichiarazione possono opporsi i familiari.' }
  ],
  lesivita: [
    { q: 'Ferite d\'arma da fuoco', a: 'Foro d\'entrata, tramite, foro d\'uscita; colpo singolo e rosata (a carica multipla di solito non c\'è foro d\'uscita). Il foro d\'uscita può non essere in linea con l\'entrata (ossa piatte). Più fori d\'uscita con un solo proiettile se si frammenta (proiettile non camiciato, impatto sul rachide) o per fratture multiple. Il tramite non ha forma a tronco di cono. Per Policino la forma del foro e dell\'orletto dipende soprattutto dall\'angolo di sparo. Paternoster fa disegnare proiettile, bossolo e polvere.', p: 'Policino, Paternoster', f: 7 },
    { q: 'Ferite da taglio, punta, punta e taglio, fendente, lacero-contuse', a: 'Le codette indicano la direzione (aggressore destrimano o mancino); le sedi raggiungibili o no orientano su suicidio o omicidio. In PS una ferita da taglio si referta. Policino chiede il coltello «a molletta».', p: 'Paternoster, Policino' },
    { q: 'Asfissie meccaniche per livello', a: 'Naso e bocca: soffocamento; sopra il pomo d\'Adamo: impiccamento; sul pomo: strozzamento; sotto: strangolamento. Torace: compressione (calpestamento). Bonus: scannamento (ischemia cerebrale e sangue nei polmoni). Le 4 fasi dell\'asfissia; segni interni ed esterni; il solco.' },
    { q: 'Impiccamento', a: 'Frattura del dente dell\'epistrofeo: compressione del bulbo e del centro del respiro (asfissia «funzionale»). Ipostasi a guanto e calza. Suicidio o omicidio simulato: altezza dell\'appoggio, solco obliquo e interrotto verso il nodo (sospetto se orizzontale e continuo), ipostasi coerenti con la sospensione.' },
    { q: 'Annegamento', a: 'Fasi; acqua dolce e salata (elettroliti, fibrillazione ventricolare, edema polmonare, putrefazione: «chi muore prima?»); fungo schiumoso: dal surfactante a contatto con l\'acqua, secco somiglia alle ife di un fungo («cosa succede a livello dell\'epiglottide?»).', p: 'Paternoster', f: 4 },
    { q: 'Docimasia polmonare (feticidio)', a: 'Si immergono i polmoni in acqua: se galleggiano il neonato ha respirato.' },
    { q: 'Investimento e grandi traumatismi; ecchimosi ed ematoma', f: 4 }
  ],
  tossicologia: [
    { q: 'Su quali tessuti cercare una sostanza nel cadavere' },
    { q: 'Cadavere con una siringa dietro la testa: omicidio o suicidio?', a: 'Segni di colluttazione, ferite, unghie, siringa raggiungibile o no.' },
    { q: 'Suicidio dandosi fuoco: quanta COHb?', a: 'Bassa, perché muore prima di respirare CO; poi il meccanismo d\'azione del CO. Il sangue rosso vivo è tipico del CO.' }
  ],

  // ---------------- MEDICINA DEL LAVORO ----------------
  testounico: [
    { q: 'Figure dell\'81/08', a: 'Il datore di lavoro ha potere decisionale e di spesa. L\'RSPP è <b>designato</b> (non eletto) dal datore. L\'RLS è eletto o designato dai lavoratori (1 fino a 200, 3 fino a 1000, 6 oltre), con formazione di 32 ore. Il medico competente non c\'è in tutte le aziende: dipende dai rischi. Esiste una sorveglianza specifica per i militari.', f: 14 },
    { q: 'Medico competente: compiti', a: 'Sorveglianza sanitaria, collaborazione al DVR, riunione periodica, cartelle sanitarie (ne è responsabile). Alla riunione periodica presenta i <b>dati sanitari aggregati e anonimi</b> dei lavoratori. Visita i luoghi di lavoro almeno una volta l\'anno.' },
    { q: 'Prevenzione primaria e secondaria; organo critico e organo bersaglio', a: 'Organo critico = dove il fattore di rischio dà i primi effetti (importante per la prevenzione secondaria, cioè cercare alterazioni prima della malattia); organo bersaglio = quello colpito subito dopo.' }
  ],
  sorveglianza: [
    { q: 'Tipi di visita', a: 'Preventiva (anche a lavoratore già assunto, prima di una nuova mansione), preassuntiva, periodica (di norma annuale), su richiesta del lavoratore, cambio mansione (solo se la nuova mansione comporta rischi diversi o maggiori), rientro dopo assenza per malattia oltre 60 giorni, cessazione (solo nei casi previsti: cancerogeni, amianto, agenti chimici, radiazioni). Saperne i nomi.' },
    { q: 'La sorveglianza è sempre obbligatoria?', a: 'No, dipende da quanto prevede la legge per ciascun rischio. Il lavoratore idoneo che il giorno dopo perde l\'udito fuori dal lavoro chiede una visita su richiesta, non aspetta un anno.' },
    { q: 'Valutare il rischio insieme alla patologia del lavoratore', a: 'Esempio: un miope ai videoterminali.' }
  ],
  valutazione: [
    { q: 'DVR e valutazione e gestione del rischio', f: 4 },
    { q: 'Monitoraggio ambientale e biologico: vantaggi e svantaggi', a: 'Il biologico non sempre riflette l\'ambientale: TLV rispettati e singoli lavoratori con valori alti (suscettibilità, fumo, abitudini). Svantaggio: difficile misurare le sostanze nel sangue perché si trasformano subito o sono in composti (solventi aromatici). Si studia l\'aria espirata come nuova matrice.' },
    { q: 'TLV', a: 'Li stabilisce l\'ACGIH americana, non l\'81/08, e si aggiornano ogni anno. TLV-TWA per le esposizioni croniche, TLV-C per le acute (cromo: TWA per l\'asma, C per le dermatiti irritative), STEL; sapere gli acronimi. Ci tengono al passaggio da «valore soglia» a «valore limite».' },
    { q: 'BEI: come si stabiliscono', a: 'Si espongono lavoratori a concentrazioni pari al TLV-TWA e si misurano poi i valori nel sangue e nelle urine.' },
    { q: 'Indicatori di dose, effetto e suscettibilità', a: 'Differenza tra indicatore di effetto e di malattia: per il piombo la protoporfirina è effetto, l\'anemia è malattia. Suscettibili: donne in gravidanza, minori, anziani.' },
    { q: 'Curva dose-risposta e dose-effetto; tossicocinetica', a: 'Sapere disegnare i grafici: i genotossici non hanno soglia, gli epigenetici sì. Le particelle sotto i 5 µm arrivano agli alveoli.' }
  ],
  rumore: [
    { q: 'Ipoacusia da rumore', a: 'Dire subito 80, 85 e 87 dB(A). 80 è il valore inferiore di azione (il lavoratore può chiedere la visita), 85 il superiore (sorveglianza obbligatoria), 87 il limite. La «A» è la curva di ponderazione che imita l\'orecchio. Danno neurosensoriale bilaterale e simmetrico con recruitment; deficit tra 3000 e 6000 Hz (tipico 4000) già in fase di latenza; audiogramma «a cucchiaio». Differenza fisiologica tra le due orecchie: 10-15 dB. Audiometria dopo almeno 16 ore di riposo acustico.', p: 'Fontana', f: 15 },
    { q: 'Trauma acustico acuto e cronico; STS2 e STS16', a: 'Il trauma acuto è di solito trasmissivo, ma può essere anche neurosensoriale o misto. Esempio di fatica uditiva fisiologica: il concerto. Epidemiologia: le ipoacusie erano le prime malattie professionali, oggi lo sono le patologie muscolo-scheletriche.' },
    { q: 'Vibrazioni', a: 'Valori di azione e limite: mano-braccio 2,5 e 5 m/s², corpo intero 0,5 e 1 m/s². Mano-braccio: fenomeno di Raynaud, neuropatia, lesioni osteoarticolari, DD. Scala di Stoccolma. Corpo intero: l\'ernia discale lombare è malattia professionale tabellata INAIL. Prevenzione: macchine stradali guidate a distanza.', p: 'Fontana', f: 8, n: 'Gli appunti dei colleghi scrivono «workshop di Stoccolma 1996»: le scale sono del 1986 (vascolare) e del 1987 (neurosensoriale).' }
  ],
  radiazioni: [
    { q: 'Medico autorizzato', a: 'Ora segue sia la categoria A sia la B: il medico competente è uscito dalla radioprotezione (D.lgs 101/2020).', f: 9 },
    { q: 'Effetti stocastici e deterministici', a: 'Sapere disegnare le curve: lineare senza soglia per gli stocastici, con soglia per i deterministici. Oggi si dice «deterministico» invece di «non stocastico». Esempi di entrambi.' },
    { q: 'Organi radiosensibili', a: 'Midollo, gonadi, intestino, cute e cristallino (cataratta).' },
    { q: 'Radon', a: 'È il maggior produttore di particelle alfa. Si concentra negli ambienti a contatto con il terreno, soprattutto interrati. Si riduce isolando dal terreno e ventilando, non con i DPI («una scemenza»).' },
    { q: 'Radiazioni non ionizzanti; effetto Compton; quali radiazioni sono certamente cancerogene' }
  ],
  ergonomia: [
    { q: 'Movimentazione manuale dei carichi', a: 'Definizione dell\'81/08; fattori individuali e lavorativi; NIOSH con tutti i fattori di demoltiplicazione per l\'indice di sollevamento; MAPO. Peso massimo 25 kg uomo, 20 kg donna. Prevenzione pratica: pacchi piccoli, consegna al portone, dimensioni contenute tra le braccia.', f: 6 },
    { q: 'Videoterminali', a: 'Danno <b>disturbi</b>, non patologie. Quadri associati: sick building syndrome e mobbing.', f: 3 }
  ],
  metalli: [
    { q: 'Arsenico', a: 'È un semimetallo: vuole sentirlo dire. Esposti: produzione del vetro. Metaboliti MMA e DMA (tossici anche se organici); l\'<b>arsenobetaina</b> dei crostacei non è tossica e non dà MMA e DMA, per questo si dosano i metaboliti (senza saperla si rischia). Arsina (emolisi). Tumori di cute e polmone. Altri metalli cancerogeni polmonari: cromo esavalente e cadmio.', f: 6 },
    { q: 'Cromo', a: 'Domande pratiche sui settori: acciaio inox (anche protesi), saldatori (oggi i più esposti), trivalente nella concia delle pelli. Il sensibilizzante delle DAC è l\'esavalente: aspettati sempre «ma vale solo per l\'esavalente?». Il cromo entra nelle cellule (eritrociti) e si lega al DNA. Fuori dal lavoro si assorbe anche per via gastrointestinale.', f: 6 },
    { q: 'Mercurio', a: 'Triade: tremore, eretismo (timidezza), gengivostomatite con scialorrea. Minamata. Termometri sostituiti con il galinstan (gallio, indio, stagno). Più mercurio nei pesci grandi (biomagnificazione). Nefropatia tubulare. Micromercurialismo. Il mercurio è cancerogeno? No.', n: 'Il metilmercurio è classificato IARC 2B (possibile cancerogeno), il mercurio metallico e inorganico gruppo 3. Una prof. ha escluso l\'interessamento renale: per il testo e gli altri prof. c\'è.' },
    { q: 'Cadmio', a: 'Fonte attuale: saldobrasatura. Si lega alle metallotioneine 1 e 2. Organo critico il rene (tubulopatia, accumulo critico 200 µg/g di corticale), ma preoccupa di più il tumore polmonare. Lavoratore con cadmio urinario alto ed esposizione bassa: è un fumatore. Pigmenti gialli.', f: 4, n: 'Un prof. sostiene che cadmio urinario ed ematico indichino entrambi esposizione recente; per i testi il cadmio urinario riflette soprattutto il carico corporeo.' },
    { q: 'Piombo', a: 'Fonti: accumulatori, leghe, cristalli (non vetro). Organo critico SNC nel bambino, midollo nell\'adulto; bersaglio il rene. Indicatori di esposizione: piombemia (l\'unica considerata dall\'81/08), piombiuria, piombiuria dopo CaNa₂EDTA (piombo nell\'osso, solo in ospedale e solo nelle esposizioni gravi). Effetto: ALA-deidratasi ridotta (la prima), ALA urinario, coproporfirina, protoporfirina IX aumentati. Colica saturnina e appendicite: nella seconda febbre e neutrofilia.', f: 4 }
  ],
  solventi: [
    { q: 'Solventi in generale', a: 'Lipofili: attraversano la cute e le membrane, quindi sono più difficili da valutare dei metalli. Fattori che condizionano l\'assorbimento; bioattivazione (benzene → benzene epossido); neuropatia da solventi.', f: 4 },
    { q: 'Benzene', a: 'Effetti acuti, compreso quello aritmogeno (maggiore risposta alle catecolamine), e cronici (emopatie); metaboliti urinari.', f: 6 },
    { q: 'N-esano', a: 'Chimica, tossicocinetica, bioattivazione a 2,5-esandione, neuropatia «dying back», cute.', f: 4 },
    { q: 'Tricloroetilene: metabolita tossico' }
  ],
  biologico: [
    { q: 'Rischio biologico', a: 'Classificazione degli agenti in 4 gruppi, indicatori, gestione dell\'operatore con TBC latente, profilassi post-esposizione HBV e HCV.', f: 8 }
  ],
  sanitari: [
    { q: 'Profilassi post-esposizione HBV e HCV; infortunio o malattia professionale?', a: 'L\'infezione da puntura d\'ago è infortunio.', f: 3 }
  ],
  stress: [
    { q: 'Stress lavoro-correlato', a: 'Metodologia INAIL. Per il prof. è un rischio «misto», non trasversale.', f: 3 },
    { q: 'Mobbing', a: 'Verticale, orizzontale, strategico, affettivo (la dispensa non basta). Modello Ege: corrisponde alle fasi del mobbing. Valore legale sopra i 6 mesi (il «quick mobbing» di 3 mesi no). Metafora degli animali che accerchiano il più debole. Chi ha tradotto male stress e strain: Hans Selye.', f: 5 },
    { q: 'Burnout', a: 'Significato in inglese, chi lo ha descritto per primo (Freudenberger, 1974; poi Maslach), le tre dimensioni, l\'idealizzazione come principale fattore predisponente.' },
    { q: 'Lavoro a turni', a: 'Come riorganizzarlo dopo la valutazione (inizio alle 7, turni di 7-8 ore al massimo).' }
  ],
  dermatosi: [
    { q: 'Dermatite allergica e irritativa', a: 'Patch test prima con la serie standard, poi con le serie professionali (saperne i nomi), sempre in ambiente protetto (mai in fabbrica: rischio anafilassi). Quadri particolari delle DIC (ulcere «a occhio di pernice» del cromo, cement burns), dermatosi da agenti biologici (scabbia in ambito sanitario), orticaria da contatto, cloracne, epidemiologia.', p: 'Fontana', f: 3, n: 'Un collega riporta che le irritative «possono diffondersi» e le allergiche no: è il contrario. La DIC resta confinata alla zona di contatto, la DAC può estendersi oltre.' }
  ],
  allergopatie: [
    { q: 'Asma professionale', a: 'La diagnosi si basa sull\'indice di Tiffeneau; il FEV1 serve a classificare la gravità. Reversibilità con il salbutamolo (DD con la BPCO); iperreattività con metacolina (PC20 o PD20: sapere il valore). Il sospetto professionale si conferma con il test di arresto e ripresa. L\'unica terapia risolutiva è l\'allontanamento, non i DPI. Alto peso molecolare: farina (panettieri); basso: isocianati. RADS.', p: 'Fontana', f: 10, n: 'Una prof. vuole sentire che l\'asma è «sempre reversibile»: è la definizione, ma con l\'esposizione prolungata può diventare persistente.' },
    { q: 'Spirometria', a: 'Non è diagnostica per le malattie restrittive (non misura il volume residuo).' },
    { q: 'Alveolite allergica estrinseca', a: 'In acuto il quadro è aspecifico (si confonde con il COVID): l\'anamnesi lavorativa è decisiva. Criteri principali tutti presenti (Rx, anamnesi di esposizione, sintomi compatibili); quadro restrittivo, BAL con CD4/CD8, DLCO. Anche gli isocianati la causano.', f: 5 }
  ],
  pneumoconiosi: [
    { q: 'Silicosi', a: 'Fonti di silice libera cristallina, patogenesi, forme cliniche (nodulare semplice, complicata, acuta, proteinosi alveolare) con latenze. La forma complicata deriva da «<b>dosi cumulative elevate</b>»: usa questa espressione. Classificazione collagena e non collagena. Criteri ILO per l\'Rx, DLCO. Il tumore da silice compare su silicosi già presente.', f: 7 },
    { q: 'Asbestosi e asbesto', a: 'L\'asbestosi è dose-dipendente, il mesotelioma no (tutto o nulla, la probabilità cresce con l\'esposizione) e può comparire senza asbestosi. Anfiboli più patogeni del serpentino (fibre dritte che arrivano più in profondità). Placche pleuriche = segno benigno di esposizione. Altri tumori: laringe e ovaio. Atelettasia rotonda. Bando nel 1992 (L. 257/1992). DD radiologica con la silicosi.', n: 'Per un prof. conta il rapporto lunghezza/diametro di 3:1 più delle misure assolute (> 5 µm e < 3 µm): sono entrambi parte della definizione OMS di fibra.' },
    { q: 'Antracosi' }
  ],
  cancerogenesi: [
    { q: 'Cancerogenesi professionale', a: 'È <b>sempre</b> multistadio (non «quasi sempre»). Iniziazione, promozione, progressione: la progressione è una seconda mutazione che permette invasione e metastasi (maligno e benigno). Iniziatori genotossici senza dose soglia (prevenzione subito), promotori ed epigenetici con soglia. Il rischio si azzera solo eliminando la sostanza.', p: 'Fontana', f: 9 },
    { q: 'Criteri di Bradford-Hill; classificazione IARC con esempi' },
    { q: 'Cancerogeni per organo', a: 'Emopoietico: benzene e radiazioni ionizzanti. Polmone: asbesto, silice, radon, arsenico, cadmio, cromo esavalente. Fegato: tetracloruro di carbonio e alotano tra le epatopatie professionali.' }
  ]
};
