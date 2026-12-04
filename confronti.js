// Tabelle di confronto. Ogni tabella: id, materia (m), capitolo di riferimento (cap), titolo (t),
// righe = caratteristiche (voci), colonne = elementi confrontabili (el: nome + un valore per voce).
window.CONFRONTI = [
{ id: 'informativa', m: 'legale', cap: 'informativa', t: 'Denuncia, referto e querela',
  voci: ['Chi la fa', 'Per quali reati', 'Termine', 'Esimenti', 'Norme'],
  el: [
    { n: 'Denuncia', v: ['Pubblico ufficiale o incaricato di pubblico servizio, nell\'esercizio delle funzioni', 'Reati procedibili d\'ufficio', 'Senza ritardo', 'Nessuna', 'Artt. 361-362 c.p.; 331 c.p.p.'] },
    { n: 'Referto', v: ['Chi esercita una professione sanitaria e ha prestato assistenza', 'Casi che possono presentare i caratteri di un delitto procedibile d\'ufficio', '48 ore (subito se c\'è pericolo nel ritardo)', 'Non dovuto se espone l\'assistito a procedimento penale', 'Art. 365 c.p.; 334 c.p.p.'] },
    { n: 'Querela', v: ['La persona offesa', 'Reati procedibili a querela', '3 mesi (12 per la violenza sessuale)', '— (è un diritto, non un obbligo)', 'Art. 120 c.p.; 336 c.p.p.'] }
  ] },
{ id: 'lesioni', m: 'legale', cap: 'penale', t: 'Lesioni personali',
  voci: ['Criterio', 'Procedibilità', 'Referto', 'Esempio'],
  el: [
    { n: 'Lievissima', v: ['Malattia fino a 20 giorni', 'A querela', 'No, salvo aggravanti', 'Contusione guarita in una settimana'] },
    { n: 'Lieve', v: ['Malattia da 21 a 40 giorni', 'Di regola a querela (riforma Cartabia), salvo aggravanti', 'No, salvo aggravanti o vittima sanitaria', 'Frattura di un dito guarita in 30 giorni'] },
    { n: 'Grave', v: ['Oltre 40 giorni, pericolo di vita, indebolimento permanente di un senso o organo', 'D\'ufficio', 'Sì', 'Perdita della vista da un occhio; perdita di un rene'] },
    { n: 'Gravissima', v: ['Malattia insanabile; perdita di senso, arto, organo, capacità di procreare; difficoltà permanente della favella', 'D\'ufficio', 'Sì', 'Cecità bilaterale; amputazione di una gamba'] }
  ] },
{ id: 'omicidi', m: 'legale', cap: 'penale', t: 'Forme di omicidio',
  voci: ['Elemento soggettivo', 'Articolo', 'Esempio'],
  el: [
    { n: 'Doloso', v: ['Morte voluta', 'Art. 575 c.p.', 'Accoltellamento per uccidere'] },
    { n: 'Preterintenzionale', v: ['Voluto un evento minore (percosse, lesioni), morte non voluta', 'Art. 584 c.p.', 'Spinta, caduta, trauma cranico mortale'] },
    { n: 'Colposo', v: ['Morte non voluta, per negligenza, imprudenza, imperizia o violazione di norme', 'Art. 589 c.p.', 'Incidente stradale; errore medico'] },
    { n: 'Del consenziente', v: ['Morte voluta su richiesta valida della vittima', 'Art. 579 c.p.', 'Eutanasia attiva'] }
  ] },
{ id: 'finevita', m: 'legale', cap: 'finevita', t: 'Scelte di fine vita',
  voci: ['Chi compie l\'atto finale', 'È lecito?', 'Fonte', 'Condizioni'],
  el: [
    { n: 'Eutanasia attiva', v: ['Il medico', 'No: omicidio del consenziente', 'Art. 579 c.p.', '—'] },
    { n: 'Suicidio assistito', v: ['Il paziente (autosomministrazione)', 'Non punibile se ricorrono i requisiti', 'Art. 580 c.p.; Corte Cost. 242/2019, 135/2024', 'Irreversibile, sofferenze intollerabili, sostegno vitale, capace; verifica SSN e comitato etico'] },
    { n: 'Rinuncia / sospensione di trattamenti', v: ['Il medico su richiesta del paziente', 'Sì, è un diritto', 'L. 219/2017 art. 1; art. 32 Cost.', 'Paziente capace e informato, o volontà espressa nelle DAT'] },
    { n: 'Sedazione palliativa profonda', v: ['Il medico, con il consenso', 'Sì', 'L. 219/2017 art. 2', 'Sofferenze refrattarie, di regola negli ultimi giorni di vita'] }
  ] },
{ id: 'protezione', m: 'legale', cap: 'consenso', t: 'Misure di protezione degli incapaci',
  voci: ['Per chi', 'Chi la dispone', 'Figura', 'Consenso sanitario'],
  el: [
    { n: 'Interdizione', v: ['Abituale infermità di mente che rende incapaci di provvedere ai propri interessi', 'Tribunale', 'Tutore (sostituisce)', 'Il tutore, tenendo conto della volontà dell\'interessato'] },
    { n: 'Inabilitazione', v: ['Infermità meno grave, prodigalità, abuso di alcol o droghe', 'Tribunale', 'Curatore (affianca)', 'Lo dà l\'inabilitato'] },
    { n: 'Amministrazione di sostegno', v: ['Impossibilità anche parziale o temporanea di provvedere a sé', 'Giudice tutelare', 'Amministratore di sostegno (su misura)', 'Secondo il decreto: assiste, rappresenta o decide il beneficiario'] }
  ] },
{ id: 'previdenza', m: 'legale', cap: 'assicurazioni', t: 'Sistemi di valutazione del danno',
  voci: ['Natura', 'Che cosa si valuta', 'Soglie chiave', 'Prestazione'],
  el: [
    { n: 'Responsabilità civile', v: ['Risarcimento da fatto illecito o contratto', 'Danno biologico, morale, patrimoniale', 'Micro 1-9% (art. 139), macro 10-100% (art. 138, TUN DPR 12/2025)', 'Risarcimento integrale; personalizzazione fino al 20% o 30%'] },
    { n: 'INAIL', v: ['Assicurazione sociale obbligatoria', 'Danno biologico da infortunio o malattia professionale', 'Sotto 6% nulla; 6-15% capitale; da 16% rendita', 'Indennizzo in capitale o rendita'] },
    { n: 'INPS (L. 222/1984)', v: ['Previdenza, con requisiti contributivi', 'Capacità di lavoro', 'Ridotta a meno di 1/3: assegno; azzerata: pensione', 'Assegno ordinario di invalidità; pensione di inabilità'] },
    { n: 'Invalidità civile', v: ['Assistenza, senza contributi', 'Riduzione della capacità lavorativa generica', '34-46-51-67-74-100%', 'Ausili, collocamento, esenzioni, assegno, pensione, accompagnamento'] },
    { n: 'Polizza privata infortuni', v: ['Contratto', 'Invalidità permanente secondo polizza', 'Franchigie e tabelle della polizza', 'Indennizzo contrattuale'] }
  ] },
{ id: 'consulenti', m: 'legale', cap: 'perizia', t: 'Perito e consulenti',
  voci: ['Processo', 'Chi lo nomina', 'Ruolo', 'Reato tipico'],
  el: [
    { n: 'Perito', v: ['Penale', 'Il giudice', 'Ausiliario imparziale del giudice', 'Falsa perizia (art. 373)'] },
    { n: 'CTU', v: ['Civile', 'Il giudice', 'Ausiliario imparziale del giudice', 'Falsa perizia (art. 373)'] },
    { n: 'Consulente di parte', v: ['Penale e civile', 'La parte (o il PM)', 'Sostiene tecnicamente le ragioni della parte', 'Patrocinio o consulenza infedele (art. 380)'] }
  ] },
{ id: 'dna', m: 'legale', cap: 'identificazione', t: 'Analisi del DNA',
  voci: ['Ereditarietà', 'Identifica', 'Uso tipico', 'Limite'],
  el: [
    { n: 'STR autosomici', v: ['Da entrambi i genitori', 'L\'individuo', 'Confronto con un campione di riferimento, paternità', 'Serve DNA nucleare in quantità e qualità sufficienti'] },
    { n: 'Y-STR', v: ['Da padre a figlio maschio', 'La linea paterna', 'Miscele uomo-donna (violenza sessuale), parentela paterna', 'Uguale in tutti i maschi della stessa linea'] },
    { n: 'DNA mitocondriale', v: ['Dalla madre a tutti i figli', 'La linea materna', 'Resti degradati, capelli senza bulbo, parentela materna', 'Uguale in tutti i parenti per via materna'] }
  ] },
{ id: 'cadaverici', m: 'legale', cap: 'tanatologia', t: 'Fenomeni cadaverici',
  voci: ['Comparsa', 'Evoluzione', 'Utilità medico-legale'],
  el: [
    { n: 'Raffreddamento', v: ['Subito dopo la morte', 'Circa 1 °C/ora nelle prime ore, poi più lento, fino alla temperatura ambiente', 'Stima dell\'epoca della morte nelle prime 24 ore'] },
    { n: 'Ipostasi', v: ['Da circa 30 minuti, confluenti in poche ore', 'Migrabili prima di circa 12 ore, fisse dopo circa 24', 'Posizione e spostamenti del cadavere; colore (CO, cianuri)'] },
    { n: 'Rigidità', v: ['Dopo 2-3 ore, spesso dalla mandibola', 'Completa in ~12 ore, persiste ~12, si risolve nelle successive (regola del 12)', 'Epoca della morte; spostamenti (si ricostituisce se rotta presto)'] },
    { n: 'Putrefazione', v: ['Macchia verde in fossa iliaca destra dopo 24-48 ore', 'Fasi cromatica, enfisematosa, colliquativa, scheletrizzazione', 'Epoca della morte in giorni o settimane; ambiente (Casper 1-2-8)'] }
  ] },
{ id: 'armabianca', m: 'legale', cap: 'lesivita', t: 'Lesioni da arma bianca e corpo contundente',
  voci: ['Mezzo', 'Forma della ferita', 'Segno distintivo'],
  el: [
    { n: 'Lacero-contusa', v: ['Corpo contundente', 'Margini irregolari, contusi, fondo anfrattuoso', 'Ponti tissutali'] },
    { n: 'Da punta', v: ['Punteruolo, ago, cacciavite', 'Foro piccolo, profondità maggiore della superficie', 'Tramite profondo con ingresso minimo'] },
    { n: 'Da taglio', v: ['Lama, bisturi, rasoio', 'Lineare, margini netti, lunghezza maggiore della profondità', 'Nessun ponte tissutale; «codetta» finale'] },
    { n: 'Da punta e taglio', v: ['Coltello', 'Profonda, con angoli diversi a seconda della lama', 'Tramite profondo, spesso mortale'] },
    { n: 'Da fendente', v: ['Accetta, machete', 'Ampia e profonda, con lesioni ossee', 'Margini contusi e fratture'] }
  ] },
{ id: 'sparo', m: 'legale', cap: 'lesivita', t: 'Distanza di sparo',
  voci: ['Foro d\'entrata', 'Tatuaggio', 'Affumicatura', 'Altri segni'],
  el: [
    { n: 'A contatto', v: ['Lacero, stellato se sopra un osso', 'Nel tramite', 'Nel tramite', 'Stampo della volata; gas sotto la cute'] },
    { n: 'Ravvicinata', v: ['Rotondeggiante con orletti', 'Presente (granuli conficcati, non lavabili)', 'Presente (lavabile)', 'Possibile ustione'] },
    { n: 'A distanza', v: ['Rotondeggiante con orletto escoriato-ecchimotico e di detersione', 'Assente', 'Assente', 'Solo gli orletti'] }
  ] },
{ id: 'asfissie', m: 'legale', cap: 'lesivita', t: 'Asfissie meccaniche violente',
  voci: ['Meccanismo', 'Segni sul collo o sul corpo', 'Dinamica tipica'],
  el: [
    { n: 'Impiccamento', v: ['Laccio stretto dal peso del corpo', 'Solco obliquo, ascendente, interrotto al nodo, pergamenaceo', 'Suicidio'] },
    { n: 'Strangolamento', v: ['Laccio stretto da una forza esterna', 'Solco orizzontale, continuo, basso', 'Omicidio'] },
    { n: 'Strozzamento', v: ['Compressione del collo con le mani', 'Ecchimosi da polpastrelli, escoriazioni ungueali, fratture di ioide e tiroide', 'Omicidio'] },
    { n: 'Soffocazione', v: ['Occlusione di naso e bocca o delle vie aeree', 'Escoriazioni attorno a naso e bocca; corpi estranei', 'Omicidio (lattanti, persone indifese) o accidente'] },
    { n: 'Annegamento', v: ['Inalazione di liquido', 'Fungo schiumoso, enfisema acquoso, diatomee nel midollo osseo', 'Accidente, suicidio, raramente omicidio'] }
  ] },
{ id: 'intossicazioni', m: 'legale', cap: 'tossicologia', t: 'Intossicazioni acute',
  voci: ['Meccanismo', 'Segno chiave', 'Sul cadavere', 'Terapia'],
  el: [
    { n: 'Monossido di carbonio', v: ['Lega l\'emoglobina con affinità ~250 volte l\'O₂', 'Cefalea, confusione, coma; fonte (stufa, incendio)', 'Ipostasi rosso ciliegia; COHb elevata', 'Ossigeno ad alto flusso, camera iperbarica'] },
    { n: 'Cianuri', v: ['Bloccano la citocromo-ossidasi', 'Odore di mandorle amare, acidosi lattica', 'Ipostasi rosso vivo', 'Idrossocobalamina'] },
    { n: 'Oppioidi', v: ['Agonismo sui recettori μ', 'Coma, miosi a punta di spillo, bradipnea', 'Edema polmonare, segni di iniezione', 'Naloxone'] },
    { n: 'Cocaina', v: ['Blocco della ricaptazione delle catecolamine', 'Midriasi, agitazione, tachicardia, ipertermia', 'Infarto, emorragie cerebrali, lesioni del setto nasale', 'Benzodiazepine, raffreddamento, terapia di supporto'] },
    { n: 'Alcol etilico', v: ['Depressione del SNC', 'Atassia, disinibizione, fino al coma', 'Alcolemia; ipotermia, inalazione di vomito', 'Supporto; tiamina'] }
  ] },
{ id: 'metalli', m: 'lavoro', cap: 'metalli', t: 'Metalli',
  voci: ['Lavorazioni a rischio', 'Organo bersaglio', 'Segni tipici', 'Indicatore biologico', 'IARC'],
  el: [
    { n: 'Piombo', v: ['Accumulatori, fonderie, vernici, recupero metalli', 'Midollo (eme), nervi, rene', 'Anemia, orletto di Burton, colica, mano cadente, encefalopatia', 'Piombemia (dose); ZPP, ALA urinario (effetto)', 'Pb inorganico 2A'] },
    { n: 'Mercurio', v: ['Cloro-soda, termometri, amalgami', 'SNC, rene, gengive', 'Tremore, eretismo, gengivite; nefropatia', 'Mercurio urinario (metilmercurio: sangue, capelli)', 'Metilmercurio 2B'] },
    { n: 'Cadmio', v: ['Batterie Ni-Cd, saldature, pigmenti', 'Rene, polmone, osso', 'Proteinuria tubulare, enfisema, osteomalacia', 'Cadmiuria; β2-microglobulina (effetto)', '1 (polmone)'] },
    { n: 'Cromo VI', v: ['Cromatura, saldatura inox, cemento', 'Cute, mucosa nasale, polmone', 'Ulcere a stampo, perforazione del setto, dermatite allergica', 'Cromo urinario', '1 (polmone, seni nasali)'] },
    { n: 'Manganese', v: ['Saldatura, miniere, acciaierie', 'Gangli della base', 'Parkinsonismo, «andatura a gallo», disturbi psichici', 'Manganese nel sangue (poco affidabile)', 'Non classificato cancerogeno'] },
    { n: 'Arsenico', v: ['Fonderie di metalli non ferrosi, pesticidi, semiconduttori', 'Cute, nervi, vasi', 'Ipercheratosi, melanodermia, linee di Mees, neuropatia', 'Arsenico urinario inorganico', '1 (polmone, cute, vescica)'] }
  ] },
{ id: 'solventi', m: 'lavoro', cap: 'solventi', t: 'Solventi',
  voci: ['Organo bersaglio', 'Effetto caratteristico', 'Indicatore urinario', 'IARC'],
  el: [
    { n: 'Benzene', v: ['Midollo osseo', 'Aplasia midollare, leucemia mieloide acuta', 'Acido S-fenilmercapturico, t,t-muconico', '1'] },
    { n: 'n-Esano', v: ['Nervi periferici', 'Polineuropatia assonale sensitivo-motoria', '2,5-esandione', 'Non classificato'] },
    { n: 'Toluene', v: ['SNC, orecchio', 'Narcosi, ototossicità', 'Acido ippurico (o-cresolo)', '3'] },
    { n: 'Tricloroetilene', v: ['SNC, rene', 'Narcosi, flush da alcol, tumore del rene', 'Acido tricloroacetico', '1'] },
    { n: 'Tetracloruro di carbonio', v: ['Fegato, rene', 'Necrosi epatica centrolobulare', '—', '2B'] },
    { n: 'Cloruro di vinile (CVM)', v: ['Fegato, ossa, vasi', 'Angiosarcoma epatico, acroosteolisi, Raynaud', 'Acido tiodiglicolico', '1'] }
  ] },
{ id: 'pneumoconiosi', m: 'lavoro', cap: 'pneumoconiosi', t: 'Pneumoconiosi',
  voci: ['Agente e lavorazioni', 'Sede', 'Quadro radiologico', 'Complicanze'],
  el: [
    { n: 'Silicosi', v: ['Silice libera cristallina: cave, gallerie, sabbiatura, ceramica, agglomerati di quarzo', 'Lobi superiori', 'Noduli, masse conglomerate, linfonodi «a guscio d\'uovo»', 'Tubercolosi, BPCO, tumore polmonare, autoimmunità'] },
    { n: 'Asbestosi', v: ['Fibre di amianto: coibentazioni, cantieri navali, edilizia', 'Basi, zone subpleuriche', 'Interstiziopatia reticolare, honeycombing, placche pleuriche', 'Mesotelioma, carcinoma polmonare (moltiplicato dal fumo)'] },
    { n: 'Antracosi', v: ['Carbone: minatori', 'Lobi superiori', 'Micronoduli; fibrosi massiva progressiva', 'BPCO, sindrome di Caplan'] },
    { n: 'Berilliosi', v: ['Berillio: elettronica, aerospaziale, leghe', 'Diffusa', 'Granulomi non caseosi, linfoadenopatia ilare (come la sarcoidosi)', 'Insufficienza respiratoria; tumore polmonare'] },
    { n: 'Siderosi', v: ['Ossidi di ferro: saldatori', 'Diffusa', 'Micronoduli', 'Benigna, non fibrogena'] }
  ] },
{ id: 'dermatiti', m: 'lavoro', cap: 'dermatosi', t: 'Dermatosi da contatto',
  voci: ['Meccanismo', 'Frequenza', 'Chi colpisce e dove', 'Comparsa', 'Test diagnostico'],
  el: [
    { n: 'Dermatite irritativa', v: ['Danno diretto, non immunologico', 'Circa 80%', 'Chiunque, solo nell\'area di contatto', 'Progressiva, con esposizioni ripetute', 'Patch test negativo; diagnosi clinica'] },
    { n: 'Dermatite allergica', v: ['Ipersensibilità ritardata di tipo IV', 'Circa 20%', 'Solo i sensibilizzati, anche oltre l\'area di contatto', '24-72 ore dopo il contatto', 'Patch test (lettura a 48-72 h)'] },
    { n: 'Orticaria da contatto', v: ['Spesso IgE-mediata (tipo I)', 'Rara', 'Sensibilizzati; può generalizzarsi fino all\'anafilassi', 'Minuti', 'Prick test, IgE specifiche'] }
  ] },
{ id: 'asma', m: 'lavoro', cap: 'allergopatie', t: 'Patologie respiratorie allergiche e irritative',
  voci: ['Agenti', 'Meccanismo', 'Latenza', 'Diagnosi'],
  el: [
    { n: 'Asma da alto peso molecolare', v: ['Farina, lattice, epiteli animali, enzimi', 'IgE (tipo I)', 'Sì, mesi o anni', 'Prick, IgE specifiche, PEF seriato, test specifico'] },
    { n: 'Asma da basso peso molecolare', v: ['Isocianati, anidridi, persolfati, colofonia', 'Spesso non IgE', 'Sì', 'PEF seriato, test di provocazione specifico'] },
    { n: 'RADS', v: ['Alte concentrazioni di irritanti (cloro, ammoniaca)', 'Irritativo', 'No, dopo una sola esposizione', 'Storia, spirometria, iperreattività bronchiale'] },
    { n: 'Alveolite allergica estrinseca', v: ['Actinomiceti termofili, proteine aviarie, muffe', 'Tipo III e IV, alveoli e interstizio', 'Sintomi 4-8 ore dopo ogni esposizione', 'HRCT, precipitine, BAL con linfocitosi'] }
  ] },
{ id: 'fisici', m: 'lavoro', cap: 'rumore', t: 'Agenti fisici: valori d\'azione e limite',
  voci: ['Valore inferiore d\'azione', 'Valore superiore d\'azione', 'Valore limite', 'Danno principale'],
  el: [
    { n: 'Rumore', v: ['80 dB(A) (picco 135 dB(C))', '85 dB(A) (picco 137 dB(C))', '87 dB(A) (picco 140 dB(C))', 'Ipoacusia neurosensoriale (deficit a 4000 Hz)'] },
    { n: 'Vibrazioni mano-braccio', v: ['—', '2,5 m/s²', '5 m/s²', 'Raynaud secondario, neuropatia, artrosi di polso e gomito'] },
    { n: 'Vibrazioni corpo intero', v: ['—', '0,5 m/s²', '1 m/s²', 'Patologie del rachide lombare'] },
    { n: 'Radiazioni ionizzanti (lavoratori)', v: ['—', 'Categoria A sopra 6 mSv/anno', '20 mSv/anno efficace; cristallino 20; pelle 500', 'Effetti deterministici e stocastici'] }
  ] },
{ id: 'radiazioni', m: 'lavoro', cap: 'radiazioni', t: 'Effetti delle radiazioni ionizzanti',
  voci: ['Soglia', 'La dose aumenta…', 'Esempi', 'Obiettivo della radioprotezione'],
  el: [
    { n: 'Deterministici', v: ['Sì', 'la gravità', 'Eritema, cataratta, aplasia midollare, sterilità', 'Evitarli del tutto restando sotto soglia'] },
    { n: 'Stocastici', v: ['No', 'la probabilità', 'Tumori, leucemie, effetti genetici', 'Ridurli al minimo (ALARA)'] }
  ] },
{ id: 'biologico', m: 'lavoro', cap: 'biologico', t: 'Esposizione accidentale a sangue',
  voci: ['Rischio dopo puntura da fonte positiva', 'Profilassi', 'Gruppo di rischio'],
  el: [
    { n: 'HBV', v: ['Circa 30% (non vaccinato, fonte HBeAg+)', 'Vaccino; se non protetto, immunoglobuline + vaccino', '3'] },
    { n: 'HCV', v: ['Circa 1-2%', 'Nessuna profilassi; follow-up e terapia precoce con antivirali', '3'] },
    { n: 'HIV', v: ['Circa 0,3%', 'PEP entro 72 h (meglio entro 1-2 h) per 28 giorni: tenofovir/emtricitabina + inibitore dell\'integrasi', '3'] }
  ] },
{ id: 'gruppibio', m: 'lavoro', cap: 'biologico', t: 'Gruppi di agenti biologici',
  voci: ['Malattia', 'Propagazione', 'Profilassi o terapia', 'Esempi', 'Uso deliberato'],
  el: [
    { n: 'Gruppo 1', v: ['Poco probabile', '—', '—', 'Lieviti per panificazione', 'Nessun obbligo specifico'] },
    { n: 'Gruppo 2', v: ['Possibile', 'Poco probabile', 'Disponibili', 'Legionella, Clostridium tetani', 'Comunicazione'] },
    { n: 'Gruppo 3', v: ['Grave', 'Possibile', 'Disponibili', 'M. tuberculosis, HBV, HCV, HIV, SARS-CoV-2', 'Comunicazione'] },
    { n: 'Gruppo 4', v: ['Grave', 'Elevata', 'Non disponibili', 'Ebola, Marburg', 'Autorizzazione del Ministero'] }
  ] },
{ id: 'psicosociali', m: 'lavoro', cap: 'stress', t: 'Rischi psicosociali',
  voci: ['Definizione', 'Causa', 'Durata o frequenza', 'Strumenti'],
  el: [
    { n: 'Stress lavoro-correlato', v: ['Squilibrio tra richieste e risorse percepite', 'Contenuto e contesto del lavoro', 'Variabile', 'Valutazione preliminare (indicatori oggettivi) e approfondita (questionari)'] },
    { n: 'Burnout', v: ['Esaurimento emotivo, depersonalizzazione, ridotta realizzazione', 'Stress cronico nelle professioni d\'aiuto', 'Cronico', 'Maslach Burnout Inventory'] },
    { n: 'Mobbing', v: ['Vessazioni ripetute e sistematiche con intento persecutorio', 'Comportamento ostile di colleghi o superiori', 'Indicativamente almeno 6 mesi', 'Valutazione medico-legale, accertamento giudiziario'] },
    { n: 'Straining', v: ['Stress forzato da un\'azione ostile con effetti duraturi', 'Singola azione (es. demansionamento punitivo)', 'Anche un solo episodio', 'Valutazione medico-legale'] }
  ] },
{ id: 'cancerogeni', m: 'lavoro', cap: 'cancerogenesi', t: 'Organi bersaglio dei cancerogeni professionali',
  voci: ['Tumore', 'Agenti principali', 'Lavorazioni tipiche'],
  el: [
    { n: 'Pleura', v: ['Mesotelioma', 'Amianto', 'Coibentazioni, cantieri navali, edilizia'] },
    { n: 'Polmone', v: ['Carcinoma', 'Amianto, silice, cromo VI, nichel, arsenico, cadmio, radon, fumi diesel', 'Miniere, fonderie, saldatura'] },
    { n: 'Midollo', v: ['Leucemia mieloide acuta', 'Benzene, radiazioni ionizzanti', 'Petrolchimica, radiologia'] },
    { n: 'Fegato', v: ['Angiosarcoma', 'Cloruro di vinile monomero', 'Produzione di PVC'] },
    { n: 'Vescica', v: ['Carcinoma uroteliale', 'Amine aromatiche', 'Coloranti, gomma, vernici'] },
    { n: 'Seni nasali', v: ['Adenocarcinoma', 'Polveri di legno duro e cuoio, nichel, cromo VI', 'Falegnameria, calzaturifici'] },
    { n: 'Cute', v: ['Carcinomi cutanei', 'IPA (oli minerali, catrame), arsenico, UV', 'Lavori all\'aperto, oli da taglio'] }
  ] }
];
