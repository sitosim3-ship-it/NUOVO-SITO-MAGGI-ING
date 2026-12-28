import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowLeft, Award, Boxes, Building2, Check, Construction, HardHat, HeartHandshake, Leaf, Map, Menu, Ruler, Scale, ScanSearch, ShieldCheck, ClipboardCheck, X, ChevronLeft, ChevronRight, Facebook, Linkedin } from 'lucide-react';

import architectureMark from '@assets/SIM_emblema.webp';
import brandEmblem from '@assets/SIM_emblema.webp';
import { ITALY_VIEWBOX, ITALY_PATH, ITALY_SEDI } from './lib/italy';
import notFacade from '@assets/NOT.1_1788173173214.webp';
import notAerial from '@assets/NOT.2_1788173173218.webp';
import notOverview from '@assets/NOT_1788173173220.webp';
import viboPlan from '@assets/VIBO.1_1788173173223.webp';
import viboBuilding from '@assets/VIBO_1788173173224.webp';
import roofStructure from '@assets/IMG-20140307-WA0006_1788180849882.webp';

// Prefissa gli asset statici (cartella public/) con il base path del sito,
// cosi' funzionano anche quando il sito e' pubblicato in una sottocartella
// (es. GitHub Pages: https://utente.github.io/<repo>/).
const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\/+/, '')}`;
const BASE = import.meta.env.BASE_URL;
// Indirizzi delle pagine (ogni pagina è un file HTML vero, già pronto)
const pageUrl = (p = '') => `${BASE}${p}`;
export const SITE_URL = 'https://www.studioingegneriamaggi.it';

export const slugify = (t: string) =>
  t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[’']/g, ' ').replace(/[“”".,()]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const navItems = [
  { label: 'Servizi', href: pageUrl('servizi/') },
  { label: 'Studio', href: pageUrl('studio/') },
  { label: 'Portfolio', href: pageUrl('progetti/') },
  { label: 'Certificazioni', href: pageUrl('certificazioni/') },
  { label: 'Lavora con noi', href: pageUrl('lavora-con-noi/') },
  { label: 'Contatti', href: pageUrl('contatti/') },
];

const careerBenefits = [
  {
    title: 'Progetti che lasciano il segno',
    text: 'Opere pubbliche e private di rilievo, dal singolo intervento alle grandi infrastrutture, accanto a enti e committenti importanti.',
  },
  {
    title: 'Crescita e formazione continua',
    text: 'Aggiornamento costante, percorsi certificati e affiancamento sul campo: qui si impara facendo, con professionisti esperti al proprio fianco.',
  },
  {
    title: 'Metodo e strumenti aggiornati',
    text: 'Progettazione BIM, sistemi di gestione certificati e procedure chiare: lavoriamo con ordine, qualità e attenzione ai dettagli.',
  },
  {
    title: 'Una squadra, tre sedi',
    text: 'Un ambiente collaborativo e concreto tra Fiuggi, Nola e Rieti, dove ogni persona conta e ogni contributo trova spazio.',
  },
];

const careerRoles = [
  'Ingegneri',
  'Architetti',
  'Geologi',
  'Impiantisti (elettrici e meccanici)',
  'Tecnici e disegnatori BIM',
  'Geometri e tecnici di cantiere',
  'Amministrazione e segreteria',
];

// Enti istituzionali indicati solo con il nome (senza logo/emblema)
const clientLogos: { src?: string; name: string }[] = [
  { name: 'Ambasciata del Canada in Italia' },
  { name: 'Senato della Repubblica' },
  { name: 'Ministero dell’Interno' },
  { src: 'loghi-clienti/autostrade.webp', name: "Autostrade per l’Italia" },
  { src: 'loghi-clienti/anas.webp', name: 'ANAS' },
  { src: 'loghi-clienti/sogesid.webp', name: 'Sogesid' },
  { src: 'loghi-clienti/invitalia.webp', name: 'Invitalia' },
  { src: 'loghi-clienti/sport-e-salute.webp', name: 'Sport e Salute' },
  { src: 'loghi-clienti/tav.webp', name: 'TAV' },
  { src: 'loghi-clienti/enav.webp', name: 'ENAV' },
  { src: 'loghi-clienti/regione-lazio.webp', name: 'Regione Lazio' },
  { src: 'loghi-clienti/cm-roma.webp', name: 'Città metropolitana di Roma' },
  { src: 'loghi-clienti/roma-capitale.webp', name: 'Comune di Roma Capitale' },
  { src: 'loghi-clienti/risorse-per-roma.webp', name: 'Risorse per Roma' },
  { src: 'loghi-clienti/ater-roma.webp', name: 'ATER Roma' },
  { src: 'loghi-clienti/ater-civitavecchia.webp', name: 'ATER Civitavecchia' },
  { src: 'loghi-clienti/ater-rieti.webp', name: 'ATER Rieti' },
  { src: 'loghi-clienti/acea.webp', name: 'ACEA' },
  { src: 'loghi-clienti/cm-bari.webp', name: 'Città metropolitana di Bari' },
  { src: 'loghi-clienti/asl-roma1.webp', name: 'ASL Roma 1' },
  { src: 'loghi-clienti/asl-roma3.webp', name: 'ASL Roma 3' },
  { src: 'loghi-clienti/asl-roma5.webp', name: 'ASL Roma 5' },
  { src: 'loghi-clienti/asl-frosinone.webp', name: 'ASL Frosinone' },
  { src: 'loghi-clienti/asl-rieti.webp', name: 'ASL Rieti' },
  { src: 'loghi-clienti/asl-matera.webp', name: 'ASL Matera' },
  { src: 'loghi-clienti/ast-macerata.webp', name: 'AST Macerata' },
  { src: 'loghi-clienti/ssr-calabria.webp', name: 'Regione Calabria – Servizio Sanitario Regionale' },
  { src: 'loghi-clienti/asp-potenza.webp', name: 'ASP Potenza' },
  { src: 'loghi-clienti/asl-bt.webp', name: 'ASL BT' },
  { src: 'loghi-clienti/provincia-viterbo.webp', name: 'Provincia di Viterbo' },
  { src: 'loghi-clienti/provincia-latina.webp', name: 'Provincia di Latina' },
  { src: 'loghi-clienti/provincia-frosinone.webp', name: 'Provincia di Frosinone' },
  { src: 'loghi-clienti/reggio-calabria.webp', name: 'Comune di Reggio Calabria' },
  { src: 'loghi-clienti/potenza.webp', name: 'Comune di Potenza' },
  { src: 'loghi-clienti/matera.webp', name: 'Comune di Matera' },
];

const servicePanels = [
  {
    slug: 'infrastrutture',
    number: '01',
    title: 'Infrastrutture',
    detail: 'Strade, autostrade e alta velocità',
    description: 'Opere per la mobilità e il territorio: reti stradali e autostradali, linee ferroviarie ad alta velocità, rotatorie e difesa della costa, dalla progettazione alla sicurezza dei cantieri.',
    activities: [
      'Opere stradali e autostradali (Autostrade per l’Italia, ANAS)',
      'Linee ferroviarie ad alta velocità (TAV)',
      'Rotatorie, intersezioni e messa in sicurezza della viabilità',
      'Difesa costiera e ricostruzione dei litorali',
      'Progettazione e verifiche strutturali di ponti, viadotti e opere d’arte',
      'Diagnostica, prove di carico, direzione lavori e collaudi',
      'Coordinamento della sicurezza in fase di progettazione ed esecuzione',
    ],
    image: asset('progetti/tav/tav-01.webp'),
    Icon: Construction,
  },
  {
    slug: 'architettura',
    number: '02',
    title: 'Architettura',
    detail: 'Progettazione integrata',
    description: 'Diamo forma a edifici e spazi attraverso un progetto coordinato, attento alla funzione, al contesto e alla qualità dell’esperienza.',
    activities: [
      'Progetti di fattibilità tecnico-economica ed esecutivi',
      'Progettazione architettonica, strutturale ed impiantistica',
      'Recupero e rifunzionalizzazione dell’esistente e nuove costruzioni',
      'Edilizia pubblica, privata, residenziale, commerciale e turistico-ricettiva',
      'Progettazione impiantistica e coordinamento delle discipline',
    ],
    image: asset('progetti/mentana/mentana-2.webp'),
    Icon: Building2,
  },
  {
    slug: 'strutture',
    number: '03',
    title: 'Strutture',
    detail: 'Verifiche e sismica',
    description: 'Studiamo il comportamento degli edifici e progettiamo interventi strutturali sicuri, proporzionati e compatibili con il costruito.',
    activities: [
      'Calcoli e progettazione delle opere strutturali',
      'Verifiche di vulnerabilità e valutazioni della sicurezza',
      'Adeguamento e miglioramento sismico',
      'Interventi su edifici strategici, sensibili e opere esistenti',
    ],
    image: roofStructure,
    Icon: Ruler,
  },
  {
    slug: 'indagini',
    number: '04',
    title: 'Territorio, Indagini e Geologia',
    detail: 'Rilievi, geologia e territorio',
    description: 'Partiamo dalla conoscenza concreta di edifici, terreni e territorio. Sulle strutture eseguiamo prove non distruttive (sclerometriche, pacometriche, termografiche, endoscopiche), prelievi e prove semi-distruttive (carotaggi, pull-out, estrazione di barre, saggi, martinetti piatti) e prove di carico sui solai; a queste affianchiamo indagini geologiche e geotecniche e progetti di ambiente, paesaggio e riqualificazione dei luoghi.',
    activities: [
      'Rilievi geometrici, materici e delle condizioni di conservazione',
      'Ispezioni visive ed estrazione di campioni',
      'Indagini endoscopiche, pacometriche, sclerometriche e Windsor',
      'Carotaggi, prove con martinetto piatto, pull-out, prove di carico e di tiro',
      'Indagini geologiche e geotecniche a supporto della progettazione',
      'Progetti di ambiente, territorio e paesaggio',
      'Interventi di riqualificazione e valorizzazione dei luoghi',
    ],
    image: asset('images/edificio-restauro.webp'),
    Icon: ScanSearch,
  },
  {
    slug: 'verifiche',
    number: '05',
    title: 'Verifiche di progetto',
    detail: 'Verifica ai fini della validazione',
    description: 'Verifichiamo i progetti di opere pubbliche ai fini della validazione, ai sensi dell’art. 42 del D.Lgs. 36/2023 e dell’art. 34 dell’Allegato I.7, nell’ambito del nostro sistema di gestione per la qualità certificato UNI EN ISO 9001:2015.',
    activities: [
      'Completezza della documentazione rispetto al livello di progettazione e al documento di indirizzo',
      'Coerenza tra relazioni, elaborati grafici, calcoli e capitolato',
      'Affidabilità dei calcoli strutturali, geotecnici e impiantistici e rispondenza alle norme tecniche',
      'Congruenza di computo metrico, elenco prezzi, quadro economico e cronoprogramma',
      'Piano di sicurezza e coordinamento e stima dei relativi costi',
      'Rispetto di prescrizioni, pareri e autorizzazioni, compresi i vincoli ambientali e paesaggistici',
      'Leggibilità e ripercorribilità delle scelte progettuali',
    ],
    image: asset('progetti/tiburtino/tib-12.webp'),
    Icon: ClipboardCheck,
  },
  {
    slug: 'cantiere',
    number: '06',
    title: 'Cantiere',
    detail: 'Direzione lavori e sicurezza',
    description: 'Seguiamo la fase realizzativa con presenza, coordinamento e controllo, traducendo il progetto in un’opera eseguita correttamente.',
    activities: [
      'Direzione lavori e assistenza tecnica al cantiere',
      'Coordinamento della sicurezza in fase di progettazione ed esecuzione',
      'Controllo delle lavorazioni, dei tempi e della qualità',
      'Supporto tecnico nella gestione dell’appalto e della chiusura dei lavori',
    ],
    image: asset('images/riuso-ferroviario.webp'),
    Icon: HardHat,
  },
];

type ServicePanel = typeof servicePanels[number];

type Project = {
  title: string;
  category: string;
  meta: string;
  image: string;
  images?: string[];
  description: string;
};

const projectDescription =
  "Descrizione approfondita del progetto: un breve testo che racconta l’intervento, il ruolo dello studio (dal rilievo e progettazione fino alla direzione dei lavori) e i risultati ottenuti. Testo di esempio da sostituire con la descrizione reale del progetto.";

const portfolioCategories = ['Tutti', 'Architettura', 'Strutture', 'Infrastrutture', 'Territorio'];

const portfolio: Project[] = [
  {
    title: 'Nuovo Ospedale Tiburtino',
    category: 'Architettura',
    meta: 'Struttura sanitaria · Roma – Tivoli (RM)',
    image: asset('progetti/tiburtino/tib-16.webp'),
    images: [asset('progetti/tiburtino/tib-16.webp'), asset('progetti/tiburtino/tib-06.webp'), asset('progetti/tiburtino/tib-07.webp'), asset('progetti/tiburtino/tib-15.webp'), asset('progetti/tiburtino/tib-05.webp'), asset('progetti/tiburtino/tib-08.webp')],
    description: "La nuova struttura sanitaria di Roma nel territorio limitrofo di Tivoli: un complesso dall’impianto curvo con corti verdi e terrazze terapeutiche, pensato per il benessere delle persone e la sostenibilità.",
  },
  {
    title: 'Adeguamento sismico dell’ITG di Vibo Valentia',
    category: 'Strutture',
    meta: 'Adeguamento sismico · Vibo Valentia (VV)',
    image: asset('progetti/vibo/vibo-01.webp'),
    images: [asset('progetti/vibo/vibo-01.webp'), asset('progetti/vibo/vibo-02.webp'), asset('progetti/vibo/vibo-03.webp'), asset('progetti/vibo/vibo-04.webp'), asset('progetti/vibo/vibo-05.webp'), asset('progetti/vibo/vibo-06.webp'), asset('progetti/vibo/vibo-07.webp'), asset('progetti/vibo/vibo-08.webp'), asset('progetti/vibo/vibo-09.webp'), asset('progetti/vibo/vibo-10.webp'), asset('progetti/vibo/vibo-11.webp')],
    description: "Adeguamento sismico e riqualificazione dell’Istituto Tecnico per Geometri: rinforzo delle strutture in cemento armato dei tre corpi di fabbrica secondo le NTC 2018 ed efficientamento energetico dell’edificio.",
  },
  {
    title: 'Centro pellegrinaggio di Subiaco',
    category: 'Strutture',
    meta: 'Struttura in legno · Subiaco (RM)',
    image: asset('progetti/copertura-1.webp'),
    images: [asset('progetti/copertura-1.webp'), asset('progetti/mattatoio-3.webp'), asset('progetti/mattatoio-1.webp'), asset('progetti/mattatoio-5.webp'), asset('progetti/mattatoio-4.webp'), asset('progetti/mattatoio-2.webp')],
    description: "Recupero dell’edificio comunale di Subiaco in un centro di pellegrinaggio: copertura in legno lamellare con tiranti metallici e lucernari, leggera e reversibile, e nuovi spazi di accoglienza.",
  },
  {
    title: 'Linee ferroviarie ad alta velocità (TAV)',
    category: 'Infrastrutture',
    meta: 'Alta velocità · Torino–Milano · Firenze–Bologna',
    image: asset('progetti/tav/tav-03.webp'),
    images: [asset('progetti/tav/tav-03.webp'), asset('progetti/tav/tav-01.webp'), asset('progetti/tav/tav-02.webp'), asset('progetti/tav/tav-04.webp'), asset('progetti/tav/tav-05.webp'), asset('progetti/tav/tav-06.webp'), asset('progetti/tav/tav-07.webp'), asset('progetti/tav/tav-08.webp'), asset('progetti/tav/tav-09.webp'), asset('progetti/tav/tav-10.webp'), asset('progetti/tav/tav-11.webp'), asset('progetti/tav/tav-12.webp')],
    description: "Coordinamento della sicurezza in fase di progettazione nei cantieri TAV: viadotti, pile e impalcati e gallerie lungo le linee ad alta velocità Torino–Milano e Firenze–Bologna.",
  },
  {
    title: 'Pista ciclopedonale del Lago di Canterno',
    category: 'Territorio',
    meta: 'Ambiente e paesaggio · Canterno (FR)',
    image: asset('progetti/canterno-1.webp'),
    images: [asset('progetti/canterno-1.webp'), asset('progetti/canterno-2.webp'), asset('progetti/canterno-3.webp'), asset('progetti/canterno-4.webp'), asset('progetti/canterno-5.webp'), asset('progetti/canterno-6.webp'), asset('progetti/canterno-7.webp')],
    description: "Percorso ciclopedonale lungo le rive del lago di Canterno: tracciato, staccionate in legno e opere di sistemazione per una fruizione accessibile del paesaggio.",
  },
  {
    title: 'Passerella pedonale in Valle di Comino',
    category: 'Infrastrutture',
    meta: 'Infrastrutture · Valle di Comino (FR)',
    image: asset('progetti/ponte-comino.webp'),
    images: [asset('progetti/ponte-comino.webp'), asset('progetti/passerella-comino.webp')],
    description: "Attraversamento pedonale in Valle di Comino: struttura metallica leggera e durevole per collegare in sicurezza le due sponde.",
  },
  {
    title: 'Scuola San Francesco d’Assisi — Bellegra',
    category: 'Architettura',
    meta: 'Edilizia scolastica · Bellegra (RM)',
    image: asset('progetti/bellegra/bel-07.webp'),
    images: [asset('progetti/bellegra/bel-07.webp'), asset('progetti/bellegra/bel-05.webp'), asset('progetti/bellegra/bel-08.webp'), asset('progetti/bellegra/bel-27.webp'), asset('progetti/bellegra/bel-29.webp'), asset('progetti/bellegra/bel-31.webp'), asset('progetti/bellegra/bel-34.webp')],
    description: "Progetto della scuola “San Francesco d’Assisi” a Bellegra: aule luminose, spazi comuni e aree gioco, con l’edificio che si adatta al pendio.",
  },
  {
    title: 'Ampliamento Scuola “Francesco da Fiano”',
    category: 'Architettura',
    meta: 'Edilizia scolastica · Fiano Romano (RM)',
    image: asset('progetti/fiano/fia-02.webp'),
    images: [asset('progetti/fiano/fia-02.webp'), asset('progetti/fiano/fia-01.webp')],
    description: "Ampliamento della Scuola Media “Francesco da Fiano”: nuovi spazi didattici e un auditorium integrati con l’edificio esistente.",
  },
  {
    title: 'Difesa e ricostruzione dei litorali del Lazio',
    category: 'Infrastrutture',
    meta: 'Opere di difesa costiera · Ostia e Ladispoli (RM)',
    image: asset('progetti/litorali/litorali-1.webp'),
    images: [asset('progetti/litorali/litorali-1.webp'), asset('progetti/litorali/litorali-2.webp'), asset('progetti/litorali/litorali-3.webp'), asset('progetti/litorali/litorali-4.webp'), asset('progetti/litorali/litorali-5.webp'), asset('progetti/litorali/litorali-6.webp'), asset('progetti/litorali/litorali-7.webp'), asset('progetti/litorali/litorali-8.webp')],
    description: "Ripascimenti, pennelli e scogliere per la ricostruzione delle spiagge di Ostia e Ladispoli, per Regione Lazio e ARDIS.",
  },
  {
    title: 'Traforo autostradale del Frejus',
    category: 'Infrastrutture',
    meta: 'Gallerie autostradali · Bardonecchia (TO)',
    image: asset('progetti/frejus/frejus-1.webp'),
    images: [asset('progetti/frejus/frejus-1.webp'), asset('progetti/frejus/frejus-2.webp'), asset('progetti/frejus/frejus-3.webp'), asset('progetti/frejus/frejus-4.webp')],
    description: "Coordinamento della sicurezza in esecuzione per i pozzetti sifonati di raccolta liquidi nel Traforo del Frejus, per S.I.T.A.F. S.p.A.",
  },
  {
    title: 'S.S. 7 Via Appia — risanamento della pavimentazione',
    category: 'Infrastrutture',
    meta: 'Coordinamento sicurezza (CSE) · ANAS · Itri (LT)',
    image: asset('progetti/anas-ss7/ss7-1.webp'),
    images: [asset('progetti/anas-ss7/ss7-1.webp'), asset('progetti/anas-ss7/ss7-2.webp'), asset('progetti/anas-ss7/ss7-3.webp'), asset('progetti/anas-ss7/ss7-4.webp'), asset('progetti/anas-ss7/ss7-5.webp')],
    description: "Coordinamento della sicurezza in fase di esecuzione per ANAS nei lavori di risanamento della pavimentazione della S.S. 7 Appia a Itri (LT), con lavorazioni diurne e notturne.",
  },
  {
    title: 'Rotatorie e messa in sicurezza della viabilità',
    category: 'Infrastrutture',
    meta: 'Viabilità · Fiuggi (FR) · Colleferro (RM)',
    image: asset('progetti/rotatorie/rotatorie-1.webp'),
    images: [asset('progetti/rotatorie/rotatorie-1.webp'), asset('progetti/rotatorie/rotatorie-2.webp'), asset('progetti/rotatorie/rotatorie-3.webp'), asset('progetti/rotatorie/rotatorie-4.webp'), asset('progetti/rotatorie/rotatorie-5.webp'), asset('progetti/rotatorie/rotatorie-6.webp')],
    description: "Rotatoria d’ingresso a Fiuggi sulla S.R. 155 Fiuggi–Alatri e rotatorie per ASTRAL sulla SP 21 e sulla SP 64a a Colleferro.",
  },
  {
    title: 'Piazza Carlo Alberto dalla Chiesa — Mentana',
    category: 'Territorio',
    meta: 'Riqualificazione urbana · Mentana (RM)',
    image: asset('progetti/piazza-mentana/piazza-mentana-1.webp'),
    images: [asset('progetti/piazza-mentana/piazza-mentana-1.webp'), asset('progetti/piazza-mentana/piazza-mentana-2.webp'), asset('progetti/piazza-mentana/piazza-mentana-3.webp'), asset('progetti/piazza-mentana/piazza-mentana-4.webp'), asset('progetti/piazza-mentana/piazza-mentana-5.webp'), asset('progetti/piazza-mentana/piazza-mentana-6.webp'), asset('progetti/piazza-mentana/piazza-mentana-7.webp')],
    description: "Riqualificazione urbana degli spazi pubblici di Mentana: nuovo «boulevard», pista ciclabile, giardini e un edificio polifunzionale per la cultura e l’aggregazione.",
  },
  {
    title: 'Scuola e palestra di Pizzo',
    category: 'Architettura',
    meta: 'Edilizia scolastica · Pizzo (VV)',
    image: asset('progetti/pizzo/pizzo-1.webp'),
    images: [asset('progetti/pizzo/pizzo-1.webp'), asset('progetti/pizzo/pizzo-2.webp'), asset('progetti/pizzo/pizzo-3.webp')],
    description: "Progetto esecutivo in BIM di una scuola con palestra a Pizzo (VV): nuovi spazi didattici e sportivi con campo polivalente regolamentare.",
  },
  {
    title: 'Palestra Brunelleschi — Mentana',
    category: 'Architettura',
    meta: 'Edilizia sportiva · Mentana (RM)',
    image: asset('progetti/mentana/mentana-1.webp'),
    images: [asset('progetti/mentana/mentana-1.webp'), asset('progetti/mentana/mentana-2.webp'), asset('progetti/mentana/mentana-3.webp'), asset('progetti/mentana/mentana-4.webp')],
    description: "Palestra scolastica del Nuovo Istituto Comprensivo di Via Brunelleschi: campo da basket regolamentare, spogliatoi e sistemazione delle aree esterne.",
  },
  {
    title: 'Palestra di Agosta',
    category: 'Architettura',
    meta: 'Edilizia sportiva · Agosta (RM)',
    image: asset('progetti/agosta/agosta-1.webp'),
    images: [asset('progetti/agosta/agosta-1.webp'), asset('progetti/agosta/agosta-2.webp'), asset('progetti/agosta/agosta-3.webp')],
    description: "Nuova palestra scolastica in Via Rufinelli ad Agosta, il «Centro sportivo dell’Alto Aniene»: campo regolamentare, parete di arrampicata e spazi per la comunità.",
  },
];

const certifications = [
  {
    code: 'ISO 9001:2015',
    title: 'Qualità',
    description:
      'Sistema di gestione della qualità: procedure controllate e miglioramento continuo a garanzia del risultato in ogni fase del lavoro.',
    body: 'CERT International',
    number: 'QMS-0912/B',
    valid: '23.02.2027',
    Icon: Award,
    pdf: 'certificati/iso-9001.pdf',
  },
  {
    code: 'ISO 14001:2015',
    title: 'Ambiente',
    description:
      'Sistema di gestione ambientale: attenzione agli impatti e uso responsabile delle risorse nelle attività dello studio.',
    body: 'CERT International',
    number: 'EMS-1255/A',
    valid: '14.12.2026',
    Icon: Leaf,
    pdf: 'certificati/iso-14001.pdf',
  },
  {
    code: 'UNI EN ISO 45001:2023',
    title: 'Salute e sicurezza',
    description:
      'Sistema di gestione della salute e sicurezza sul lavoro, per tutelare le persone in ufficio e in cantiere.',
    body: 'CERT International',
    number: 'OH&SMS-1253/C',
    valid: '06.12.2029',
    Icon: ShieldCheck,
    pdf: 'certificati/iso-45001.pdf',
  },
  {
    code: 'SA 8000:2014',
    title: 'Responsabilità sociale',
    description:
      'Standard di responsabilità sociale: rispetto dei diritti dei lavoratori e condizioni di lavoro eque ed etiche.',
    body: 'CERT International',
    number: 'SA-2363/A',
    valid: '26.02.2029',
    Icon: HeartHandshake,
    pdf: 'certificati/sa-8000.pdf',
  },
  {
    code: 'UNI/PdR 125:2022',
    title: 'Parità di genere',
    description:
      'Sistema di gestione per la parità di genere: pari opportunità, inclusione e valorizzazione delle persone.',
    body: 'Quality Italia',
    number: '053-PdR-2024',
    valid: '03.12.2027',
    Icon: Scale,
    pdf: 'certificati/uni-pdr-125.pdf',
    docs: [{ label: 'Politica per la parità di genere', file: 'documenti/parita-di-genere/politica-parita-di-genere-mod-01-d.pdf' }],
  },
  {
    code: 'UNI/PdR 74:2019',
    title: 'Sistema di gestione BIM',
    description:
      'Qualificazione BIM per la progettazione architettonica, strutturale e impiantistica di opere civili con metodo digitale.',
    body: 'NQA Italia',
    number: 'C-2024-006',
    valid: '26.12.2027',
    Icon: Boxes,
    pdf: 'certificati/uni-pdr-74.pdf',
  },
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand ${light ? 'brand--light' : ''}`} href={pageUrl()} aria-label="Studio Ingegneria Maggi, torna all’inizio">
      <img className="brand__emblem" src={brandEmblem} alt="Studio Ingegneria Maggi" />
      <span>Studio Ingegneria<br />Maggi S.r.l.</span>
    </a>
  );
}

function SectionHeading({
  eyebrow,
  children,
  inverse = false,
  as: Heading = 'h2',
}: {
  eyebrow: string;
  children: React.ReactNode;
  inverse?: boolean;
  as?: 'h1' | 'h2';
}) {
  return (
    <div className={`section-heading ${inverse ? 'section-heading--inverse' : ''}`}>
      <span className="section-heading__line" />
      <span className="eyebrow">{eyebrow}</span>
      <Heading>{children}</Heading>
    </div>
  );
}

type Work = {
  image: string;
  images?: string[];
  client: string;
  title: string;
  date: string;
  description: string;
  captions?: { kind: string; title: string; text: string }[];
};

const workDescription =
  "Descrizione approfondita del lavoro: un breve testo che racconta l’intervento, le fasi seguite dallo studio (dal rilievo alla direzione lavori) e i risultati ottenuti. Testo di esempio da sostituire con la descrizione reale.";

const works: Record<string, Work[]> = {
  architettura: [
    { image: asset('progetti/tiburtino/tib-16.webp'), images: [asset('progetti/tiburtino/tib-16.webp'), asset('progetti/tiburtino/tib-06.webp'), asset('progetti/tiburtino/tib-07.webp'), asset('progetti/tiburtino/tib-15.webp'), asset('progetti/tiburtino/tib-05.webp'), asset('progetti/tiburtino/tib-08.webp')], client: '', title: 'Nuovo Ospedale Tiburtino', date: 'Roma · Tivoli (RM)', description: "Il Nuovo Ospedale Tiburtino è la nuova struttura sanitaria di Roma, nel territorio limitrofo di Tivoli: nasce come un grande arco che abbraccia il paesaggio, un complesso dall’impianto curvo dove degenze, servizi e percorsi si affacciano su corti verdi e terrazze terapeutiche. Luce naturale, verde e benessere delle persone guidano ogni scelta, insieme a un progetto energetico orientato alla sostenibilità." },
    { image: asset('progetti/bellegra/bel-07.webp'), images: [asset('progetti/bellegra/bel-07.webp'), asset('progetti/bellegra/bel-05.webp'), asset('progetti/bellegra/bel-08.webp'), asset('progetti/bellegra/bel-27.webp'), asset('progetti/bellegra/bel-29.webp'), asset('progetti/bellegra/bel-31.webp'), asset('progetti/bellegra/bel-34.webp')], client: '', title: 'Scuola San Francesco d’Assisi — Bellegra', date: 'Bellegra (RM)', description: "Progetto della scuola “San Francesco d’Assisi” a Bellegra: un edificio che si adatta al pendio, con aule luminose, spazi comuni e aree gioco all’aperto, pensato per la sicurezza e il benessere dei bambini." },
    { image: asset('progetti/fiano/fia-02.webp'), images: [asset('progetti/fiano/fia-02.webp'), asset('progetti/fiano/fia-01.webp')], client: '', title: 'Ampliamento Scuola “Francesco da Fiano”', date: 'Fiano Romano (RM)', description: "Ampliamento della Scuola Media “Francesco da Fiano” a Fiano Romano (RM): nuovi spazi didattici e un auditorium integrati con l’edificio esistente e con il contesto." },
    { image: asset('progetti/pizzo/pizzo-1.webp'), images: [asset('progetti/pizzo/pizzo-1.webp'), asset('progetti/pizzo/pizzo-2.webp'), asset('progetti/pizzo/pizzo-3.webp')], client: '', title: 'Scuola e palestra di Pizzo', date: 'Pizzo (VV)', description: "Progetto esecutivo in BIM di una scuola con palestra a Pizzo (VV): nuovi spazi didattici e sportivi, palestra con campo polivalente regolamentare e sistemazioni esterne. In galleria render e piante di progetto." },
    { image: asset('progetti/mentana/mentana-1.webp'), images: [asset('progetti/mentana/mentana-1.webp'), asset('progetti/mentana/mentana-2.webp'), asset('progetti/mentana/mentana-3.webp'), asset('progetti/mentana/mentana-4.webp')], client: '', title: 'Palestra Brunelleschi — Mentana', date: 'Mentana (RM)', description: "Palestra scolastica a servizio del Nuovo Istituto Comprensivo di Via Brunelleschi a Mentana (RM): campo da basket regolamentare, blocco spogliatoi, parcheggi e sistemazione delle aree esterne a verde, in dialogo con la scuola esistente." },
    { image: asset('progetti/agosta/agosta-1.webp'), images: [asset('progetti/agosta/agosta-1.webp'), asset('progetti/agosta/agosta-2.webp'), asset('progetti/agosta/agosta-3.webp')], client: '', title: 'Palestra di Agosta — Centro sportivo dell’Alto Aniene', date: 'Agosta (RM)', description: "Nuova palestra scolastica in Via Rufinelli ad Agosta (RM), il «Centro sportivo dell’Alto Aniene»: campo regolamentare, parete di arrampicata e spazi aperti alla comunità in orario extra-scolastico, affacciati sul borgo." },
  ],
  strutture: [
    { image: asset('progetti/vibo/vibo-01.webp'), images: [asset('progetti/vibo/vibo-01.webp'), asset('progetti/vibo/vibo-02.webp'), asset('progetti/vibo/vibo-03.webp'), asset('progetti/vibo/vibo-04.webp'), asset('progetti/vibo/vibo-05.webp'), asset('progetti/vibo/vibo-06.webp'), asset('progetti/vibo/vibo-07.webp'), asset('progetti/vibo/vibo-08.webp'), asset('progetti/vibo/vibo-09.webp'), asset('progetti/vibo/vibo-10.webp'), asset('progetti/vibo/vibo-11.webp')], client: '', title: 'Adeguamento sismico dell’ITG di Vibo Valentia', date: 'Vibo Valentia (VV)', description: "Adeguamento sismico e riqualificazione dell’Istituto Tecnico per Geometri di Vibo Valentia. Sulla base di analisi pushover secondo le NTC 2018, rinforzo delle strutture in cemento armato dei tre corpi di fabbrica — ringrossi armati di pilastri, travi e fondazioni e adeguamento dei giunti sismici — insieme all’efficientamento energetico dell’edificio: cappotto termico, nuovi infissi a taglio termico, illuminazione a LED e impianto fotovoltaico. In galleria render di progetto, prospetti, sezioni, piante e particolari costruttivi." },
    { image: asset('progetti/copertura-1.webp'), images: [asset('progetti/copertura-1.webp'), asset('progetti/mattatoio-3.webp'), asset('progetti/mattatoio-1.webp'), asset('progetti/mattatoio-5.webp'), asset('progetti/mattatoio-4.webp'), asset('progetti/mattatoio-2.webp')], client: '', title: 'Centro pellegrinaggio di Subiaco', date: 'Subiaco (RM)', description: "Recupero dell’edificio comunale di Subiaco trasformato in un nuovo centro di pellegrinaggio: struttura di copertura in legno lamellare con tiranti metallici e lucernari — leggera, reversibile e integrata con la muratura esistente — e nuovi spazi di accoglienza al servizio del territorio e del Parco dei Monti Simbruini." },
  ],
  verifiche: [],
  cantiere: [
    { image: asset('progetti/anas-ss7/ss7-1.webp'), images: [asset('progetti/anas-ss7/ss7-1.webp'), asset('progetti/anas-ss7/ss7-2.webp'), asset('progetti/anas-ss7/ss7-3.webp'), asset('progetti/anas-ss7/ss7-4.webp'), asset('progetti/anas-ss7/ss7-5.webp')], client: 'ANAS S.p.A.', title: 'S.S. 7 Via Appia — risanamento della pavimentazione', date: 'Itri (LT) · 2026', description: "Coordinamento della sicurezza in fase di esecuzione (CSE) per ANAS S.p.A. nei lavori di risanamento della pavimentazione della S.S. 7 Via Appia nel territorio di Itri (LT): fresatura del manto esistente, stesa e rullatura del nuovo conglomerato bituminoso, con lavorazioni anche in orario notturno e gestione del traffico per ridurre l’impatto sulla circolazione." },
  ],
  indagini: [
    { image: asset('indagini/01_sclerometrica.webp'), images: [asset('indagini/01_sclerometrica.webp'), asset('indagini/02_pacometrica.webp'), asset('indagini/03_termografia.webp'), asset('indagini/04_endoscopia.webp'), asset('indagini/05_carotaggio.webp'), asset('indagini/06_pullout.webp'), asset('indagini/07_barre.webp'), asset('indagini/08_saggi.webp'), asset('indagini/09_martinetti.webp'), asset('indagini/10_gommone.webp'), asset('indagini/11_puntelli.webp')], client: '', title: 'Indagini e prove su materiali e strutture', date: 'Prove non distruttive · prelievi · prove di carico', description: "Campagne di indagine su edifici e opere esistenti per conoscerne materiali, geometrie e comportamento: prove non distruttive (sclerometriche, pacometriche, termografiche ed endoscopiche), prelievi e prove semi-distruttive (carotaggi, pull-out, estrazione di barre d’armatura, saggi diretti, martinetti piatti) e prove di carico sui solai. Scorri le foto: per ciascuna trovi la descrizione della prova.", captions: [{ kind: "Prova non distruttiva", title: "Prova sclerometrica", text: "Lo sclerometro misura l’indice di rimbalzo su più battute della superficie in calcestruzzo, per valutarne l’omogeneità e ottenere una stima indiretta della resistenza a compressione, da correlare con le prove dirette." }, { kind: "Indagine non distruttiva", title: "Indagine pacometrica", text: "Rilievo elettromagnetico non distruttivo di posizione, direzione e copriferro delle armature nel calcestruzzo: verifica la corrispondenza con il progetto e guida carotaggi e prelievi." }, { kind: "Indagine non distruttiva", title: "Indagine termografica", text: "La termocamera a infrarossi mappa, senza demolizioni, la tessitura muraria nascosta, discontinuità e distacchi, l’orditura dei solai e le zone interessate da umidità o degrado." }, { kind: "Indagine debolmente invasiva", title: "Indagine endoscopica", text: "Un videoscopio introdotto in un piccolo foro permette di osservare l’interno di murature, solai e intercapedini: stratigrafia, vuoti, distacchi e stato reale dei materiali." }, { kind: "Prelievo diretto", title: "Carotaggio", text: "Prelievo di carote cilindriche di calcestruzzo da sottoporre a compressione in laboratorio: la misura diretta della resistenza in opera dell’elemento strutturale esistente." }, { kind: "Prova semi-distruttiva", title: "Prova pull-out", text: "Si estrae un inserto ancorato nel calcestruzzo e dalla forza massima di estrazione si stima la resistenza a compressione del materiale direttamente in situ, con danno locale contenuto." }, { kind: "Prelievo diretto", title: "Estrazione barre d’armatura", text: "Prelievo di spezzoni d’armatura per caratterizzare l’acciaio in opera — diametro, snervamento, rottura, allungamento — con successivo ripristino del copriferro." }, { kind: "Saggio diretto", title: "Saggi diretti", text: "Aperture localizzate su murature, solai e fondazioni per rilevare tessitura, stratigrafia, orditura e tipologia fondale, verificando la reale configurazione della struttura." }, { kind: "Prova semi-distruttiva", title: "Martinetti piatti doppi", text: "Due martinetti idraulici inseriti tra i giunti di malta misurano in situ la deformabilità della muratura e il modulo elastico e, ove possibile, la resistenza a compressione." }, { kind: "Prova di carico", title: "Prova di carico con gommone", text: "Serbatoi flessibili riempiti d’acqua applicano un carico distribuito e finemente controllato sul solaio, misurandone frecce, rigidezza e recupero elastico in carico e scarico." }, { kind: "Prova di carico", title: "Prova di carico con puntelli", text: "Il carico è applicato con puntelli e le frecce rilevate in tempo reale da trasduttori wireless, per verificare la risposta del solaio e il recupero elastico dopo lo scarico." }] },
    { image: asset('progetti/piazza-mentana/piazza-mentana-1.webp'), images: [asset('progetti/piazza-mentana/piazza-mentana-1.webp'), asset('progetti/piazza-mentana/piazza-mentana-2.webp'), asset('progetti/piazza-mentana/piazza-mentana-3.webp'), asset('progetti/piazza-mentana/piazza-mentana-4.webp'), asset('progetti/piazza-mentana/piazza-mentana-5.webp'), asset('progetti/piazza-mentana/piazza-mentana-6.webp'), asset('progetti/piazza-mentana/piazza-mentana-7.webp')], client: '', title: 'Riqualificazione di Piazza Carlo Alberto dalla Chiesa — Mentana', date: 'Mentana (RM)', description: "Riqualificazione urbana di Piazza Carlo Alberto dalla Chiesa a Mentana: nuovi spazi pubblici per l’aggregazione e la cultura lungo una nuovo «boulevard», con pista ciclabile, giardini, area mercato e un edificio polifunzionale affiancato da un palco per le manifestazioni." },
    { image: asset('progetti/canterno-1.webp'), images: [asset('progetti/canterno-1.webp'), asset('progetti/canterno-2.webp'), asset('progetti/canterno-3.webp'), asset('progetti/canterno-4.webp'), asset('progetti/canterno-5.webp'), asset('progetti/canterno-6.webp'), asset('progetti/canterno-7.webp')], client: '', title: 'Pista ciclopedonale del Lago di Canterno', date: 'Lago di Canterno (FR)', description: "Percorso ciclopedonale lungo le rive del lago di Canterno: tracciato, staccionate in legno e opere di sistemazione pensati per una fruizione accessibile del paesaggio, con il minimo impatto sull’ambiente naturale." },
  ],
  infrastrutture: [
    { image: asset('progetti/tav/tav-03.webp'), images: [asset('progetti/tav/tav-03.webp'), asset('progetti/tav/tav-01.webp'), asset('progetti/tav/tav-02.webp'), asset('progetti/tav/tav-04.webp'), asset('progetti/tav/tav-05.webp')], client: '', title: 'Alta Velocità Torino–Milano: viadotti', date: 'Linea Torino–Venezia · tratta Torino–Milano', description: "Coordinamento della sicurezza in fase di progettazione nei cantieri della linea ferroviaria ad alta velocità Torino–Milano: viadotti a travata, pile a fungo in alveo, varo degli impalcati con carri di lancio e gru di grande portata." },
    { image: asset('progetti/tav/tav-06.webp'), images: [asset('progetti/tav/tav-06.webp'), asset('progetti/tav/tav-07.webp'), asset('progetti/tav/tav-08.webp'), asset('progetti/tav/tav-09.webp'), asset('progetti/tav/tav-10.webp'), asset('progetti/tav/tav-11.webp'), asset('progetti/tav/tav-12.webp')], client: '', title: 'Alta Velocità Firenze–Bologna: gallerie', date: 'Linea Napoli–Milano · tratta Firenze–Bologna', description: "Project management nell’ufficio del Coordinatore per la sicurezza dei cantieri in galleria della tratta appenninica Firenze–Bologna: scavo, consolidamento del fronte, rivestimenti e imbocchi, in un contesto di cantiere ad alta complessità." },
    { image: asset('progetti/litorali/litorali-1.webp'), images: [asset('progetti/litorali/litorali-1.webp'), asset('progetti/litorali/litorali-2.webp'), asset('progetti/litorali/litorali-3.webp'), asset('progetti/litorali/litorali-4.webp'), asset('progetti/litorali/litorali-5.webp'), asset('progetti/litorali/litorali-6.webp'), asset('progetti/litorali/litorali-7.webp'), asset('progetti/litorali/litorali-8.webp')], client: '', title: 'Difesa e ricostruzione dei litorali del Lazio', date: 'Ostia (RM) · Ladispoli (RM)', description: "Interventi di difesa e ricostruzione delle spiagge laziali per Regione Lazio e ARDIS: ripascimenti con sabbie dragate in mare, pennelli e scogliere, ricostruzione dell’arenile a Ostia e a Ladispoli – Torre Flavia." },
    { image: asset('progetti/frejus/frejus-1.webp'), images: [asset('progetti/frejus/frejus-1.webp'), asset('progetti/frejus/frejus-2.webp'), asset('progetti/frejus/frejus-3.webp'), asset('progetti/frejus/frejus-4.webp')], captions: [{ kind: 'Foto di repertorio', title: 'Imbocco italiano del Traforo del Frejus', text: '' }, { kind: 'Foto di repertorio', title: 'Portale della galleria di sicurezza SITAF', text: '' }, { kind: 'Foto di repertorio', title: 'Il traforo in costruzione', text: '' }, { kind: 'Foto di repertorio', title: 'Scavo in galleria', text: '' }], client: 'S.I.T.A.F. S.p.A.', title: 'Traforo autostradale del Frejus', date: 'Bardonecchia (TO) · 2003', description: "Coordinamento della sicurezza in fase di esecuzione, all’interno della soc. ISA, per la realizzazione di pozzetti sifonati per la raccolta dei liquidi in caso di sversamento all’interno del Traforo autostradale del Frejus. Committente: S.I.T.A.F. S.p.A." },
    { image: asset('progetti/rotatorie/rotatorie-1.webp'), images: [asset('progetti/rotatorie/rotatorie-1.webp'), asset('progetti/rotatorie/rotatorie-2.webp'), asset('progetti/rotatorie/rotatorie-3.webp'), asset('progetti/rotatorie/rotatorie-4.webp'), asset('progetti/rotatorie/rotatorie-5.webp'), asset('progetti/rotatorie/rotatorie-6.webp')], client: '', title: 'Rotatorie e messa in sicurezza della viabilità', date: 'Fiuggi (FR) · Colleferro (RM)', description: "Progettazione e direzione lavori di intersezioni a rotatoria: l’ampliamento e messa in sicurezza della S.R. 155 Fiuggi–Alatri con la rotatoria d’ingresso a Fiuggi (Provincia di Frosinone) e le rotatorie per ASTRAL sulla SP 21 allo svincolo SLO e sulla SP 64a a Colleferro." },
    { image: asset('progetti/ponte-comino.webp'), images: [asset('progetti/ponte-comino.webp'), asset('progetti/passerella-comino.webp')], client: '', title: 'Passerella pedonale in Valle di Comino', date: 'Valle di Comino (FR)', description: "Attraversamento pedonale in Valle di Comino, con struttura metallica leggera sul corso d’acqua." },
  ],
};

// Contenuti aggiuntivi della pagina "Verifiche di progetto".
// Nota: finché è in corso la pratica di accreditamento, questa pagina NON deve
// citare Accredia, la ISO/IEC 17020 o l'accreditamento (regolamento RG-09).
function VerificheDettaglio() {
  return (
    <div className="verifiche">
      <div className="verifiche__row">
        <div>
          <span className="eyebrow">Il servizio</span>
          <h2>Un controllo<br /><em>prima della validazione.</em></h2>
        </div>
        <div>
          <p>La verifica accerta che il progetto risponda alle esigenze espresse nel documento di indirizzo della progettazione e sia conforme alla normativa vigente. Si svolge sul livello di progettazione richiesto dalla stazione appaltante e può accompagnare lo sviluppo del progetto, così che le correzioni vengano introdotte quando costano meno.</p>
          <p>Al termine consegniamo al RUP il rapporto conclusivo di verifica, su cui si basa la validazione del progetto.</p>
          <div className="verifiche__iso">
            <strong>Sistema qualità certificato</strong>
            <p>La verifica della progettazione delle opere ai fini della validazione rientra nel campo di applicazione del nostro certificato UNI EN ISO 9001:2015 n. QMS-0912/B, rilasciato da CERT International.</p>
            <a className="text-link" href={pageUrl('certificazioni/')}>Vedi le certificazioni <ArrowRight size={16} /></a>
          </div>
        </div>
      </div>

      <div className="verifiche__row">
        <div>
          <span className="eyebrow">Come lavoriamo</span>
          <h2>Quattro passaggi<br /><em>tracciati.</em></h2>
        </div>
        <ol className="verifiche__steps">
          <li><strong>Accettazione dell’incarico</strong>Riesame della richiesta e verifica dell’assenza di conflitti di interesse con il progetto da controllare.</li>
          <li><strong>Piano dei controlli</strong>Elaborati, criteri e tempi della verifica, condivisi con il RUP.</li>
          <li><strong>Controlli e contraddittorio</strong>Rapporti intermedi con le osservazioni, confronto con i progettisti e verifica delle risposte.</li>
          <li><strong>Rapporto conclusivo</strong>Esito della verifica a supporto della validazione da parte del RUP.</li>
        </ol>
      </div>

      <div className="verifiche__row">
        <div>
          <span className="eyebrow">I nostri principi</span>
          <h2>Indipendenza<br /><em>prima di tutto.</em></h2>
        </div>
        <div className="verifiche__cards">
          <div><h3>Indipendenza</h3><p>Non verifichiamo mai progetti redatti dallo Studio, né progetti alla cui redazione abbiano partecipato i nostri tecnici o soggetti a noi collegati. Chi verifica un progetto non ha preso parte alla sua progettazione.</p></div>
          <div><h3>Imparzialità</h3><p>Prima di ogni incarico valutiamo i possibili conflitti di interesse. Il compenso non dipende dall’esito della verifica e nessuna pressione commerciale o di altro tipo può influenzarne il risultato.</p></div>
          <div><h3>Riservatezza</h3><p>Documenti e informazioni ricevuti per la verifica sono usati solo per questo scopo e non vengono comunicati a terzi senza il consenso della stazione appaltante, salvo obblighi di legge.</p></div>
          <div><h3>Competenza del personale</h3><p>Le verifiche sono svolte da ingegneri, architetti e geologi con esperienza nelle categorie di opere controllate, qualificati internamente e aggiornati con continuità.</p></div>
        </div>
      </div>
    </div>
  );
}

function ServiceDetail({ service }: { service: ServicePanel }) {
  const { Icon } = service;
  const [openWork, setOpenWork] = useState<Work | null>(null);
  const [lbIndex, setLbIndex] = useState(0);

  return (
    <section className="service-detail">
      <div className="service-detail__top">
        <a className="service-detail__back" href={pageUrl('servizi/')}>
          <ArrowRight size={16} /> Torna ai servizi
        </a>
        <span className="service-detail__index">Servizio {service.number} / {String(servicePanels.length).padStart(2, '0')}</span>
      </div>
      <div className="service-detail__hero">
        <div className="service-detail__copy">
          <div className="section-tag"><span>{service.number}</span><span className="section-rule" /> Servizi</div>
          <Icon className="service-detail__icon" size={54} strokeWidth={1.15} />
          <h1>{service.title}</h1>
          <p className="service-detail__lead">{service.description}</p>
          <a className="button button--primary" href={pageUrl('contatti/#progetto')}>Parliamo del progetto <ArrowRight size={17} /></a>
        </div>
        <div className="service-detail__image">
          <img src={service.image} alt={`Studio Ingegneria Maggi, ${service.title}`} />
          <span>{service.detail}</span>
        </div>
      </div>
      <div className="service-detail__body">
        <div>
          {service.slug === 'verifiche' ? (
            <>
              <span className="eyebrow">Cosa controlliamo</span>
              <h2>Ogni elaborato,<br /><em>con lo stesso metodo.</em></h2>
            </>
          ) : (
            <>
              <span className="eyebrow">Cosa seguiamo</span>
              <h2>Prestazioni coordinate,<br /><em>un unico incarico.</em></h2>
            </>
          )}
        </div>
        <ul>
          {service.activities.map((activity) => (
            <li key={activity}><ArrowRight size={17} />{activity}</li>
          ))}
        </ul>
      </div>
      {service.slug === 'verifiche' && <VerificheDettaglio />}
      {works[service.slug] && works[service.slug].length > 0 && (
        <div className="service-detail__works">
          <div className="works-grid">
            {works[service.slug].map((work) => (
              <article
                className="work-card"
                key={work.title}
                role="button"
                tabIndex={0}
                onClick={() => { setOpenWork(work); setLbIndex(0); }}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenWork(work); setLbIndex(0); } }}
              >
                <div className="work-card__image">
                  <img src={work.image} alt={work.title} />
                </div>
                <div className="work-card__caption">
                  <span className="work-card__client">{work.client}</span>
                  <h3>{work.title}</h3>
                  <span className="work-card__date">{work.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
      {openWork && (
        <div className="work-lightbox" onClick={() => setOpenWork(null)}>
          <div className="work-lightbox__panel" onClick={(e) => e.stopPropagation()}>
            <button className="work-lightbox__close" type="button" aria-label="Chiudi" onClick={() => setOpenWork(null)}>
              <X size={22} />
            </button>
            <div className="work-lightbox__image">
              <img src={(openWork.images && openWork.images[lbIndex]) || openWork.image} alt={openWork.title} />
              {openWork.images && openWork.images.length > 1 && (
                <>
                  <button
                    className="work-lightbox__nav work-lightbox__nav--prev"
                    type="button"
                    aria-label="Foto precedente"
                    onClick={() => setLbIndex((i) => { const n = openWork.images?.length ?? 1; return (i - 1 + n) % n; })}
                  >
                    <ArrowLeft size={24} />
                  </button>
                  <button
                    className="work-lightbox__nav work-lightbox__nav--next"
                    type="button"
                    aria-label="Foto successiva"
                    onClick={() => setLbIndex((i) => { const n = openWork.images?.length ?? 1; return (i + 1) % n; })}
                  >
                    <ArrowRight size={24} />
                  </button>
                  <span className="work-lightbox__counter">{lbIndex + 1} / {openWork.images.length}</span>
                </>
              )}
            </div>
            <div className="work-lightbox__body">
              <span className="work-card__client">{openWork.client}</span>
              <h3>{openWork.title}</h3>
              <span className="work-card__date">{openWork.date}</span>
              <p>{openWork.description}</p>
              {openWork.captions && openWork.captions[lbIndex] && (
                <div className="work-lightbox__caption">
                  <span>{openWork.captions[lbIndex].kind}</span>
                  <strong>{openWork.captions[lbIndex].title}</strong>
                  {openWork.captions[lbIndex].text && <p>{openWork.captions[lbIndex].text}</p>}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

const certSeals = [
  { top: 'ISO', main: '9001', year: '2015', pdf: 'certificati/iso-9001.pdf' },
  { top: 'ISO', main: '14001', year: '2015', pdf: 'certificati/iso-14001.pdf' },
  { top: 'ISO', main: '45001', year: '2023', pdf: 'certificati/iso-45001.pdf' },
  { top: 'SA', main: '8000', year: '2014', pdf: 'certificati/sa-8000.pdf' },
  { top: 'UNI/PdR', main: '125', year: '2022', pdf: 'certificati/uni-pdr-125.pdf' },
  { top: 'UNI/PdR', main: '74', year: '2019', pdf: 'certificati/uni-pdr-74.pdf' },
];

function CertBadge({ top, main, year }: { top: string; main: string; year: string }) {
  return (
    <svg
      className="cert-badge__seal"
      viewBox="0 0 120 120"
      role="img"
      aria-label={`Certificazione ${top} ${main}:${year}`}
    >
      <circle className="cert-badge__ring-outer" cx="60" cy="60" r="57" />
      <circle className="cert-badge__ring-inner" cx="60" cy="60" r="48" />
      <text className="cert-badge__top" x="60" y="46" textAnchor="middle">{top}</text>
      <text className="cert-badge__main" x="60" y="73" textAnchor="middle">{main}</text>
      <text className="cert-badge__year" x="60" y="89" textAnchor="middle">{year}</text>
      <path className="cert-badge__check" d="M53 101 l4.5 4.5 l10 -10" />
    </svg>
  );
}

const mapsUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

function ItalyMap() {
  return (
    <svg className="locations__map" viewBox={ITALY_VIEWBOX} role="group" aria-label="Mappa delle sedi">
      <path className="italy-outline" d={ITALY_PATH} />
      {ITALY_SEDI.map((p) => (
        <a className="sede-marker" key={p.name} href={mapsUrl(`Studio Ingegneria Maggi, ${p.address.replace(' — ', ', ')}`)} target="_blank" rel="noopener noreferrer" aria-label={`Sede di ${p.name}: apri in Google Maps`}>
          <circle className="sede-halo" cx={p.cx} cy={p.cy} r="26" />
          <circle className="sede-dot" cx={p.cx} cy={p.cy} r="12" />
          <text className="sede-label" x={p.cx + 32} y={p.cy + 9}>{p.name}</text>
          <g className="sede-tooltip" transform={`translate(${p.cx}, ${p.cy})`}>
            <rect className="sede-tooltip__bg" x="-150" y="-146" width="300" height="124" rx="12" />
            <text className="sede-tooltip__name" x="-132" y="-112">{p.name}</text>
            <text className="sede-tooltip__line sede-tooltip__link" x="-132" y="-84">{p.phone}</text>
            <text className="sede-tooltip__line sede-tooltip__link" x="-132" y="-60">{p.email}</text>
            <text className="sede-tooltip__line" x="-132" y="-36">Apri in Google Maps ↗</text>
          </g>
        </a>
      ))}
    </svg>
  );
}

function PortfolioCarousel({ items, onOpen }: { items: Project[]; onOpen: (p: Project) => void }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const visibleRef = useRef(true);
  const posRef = useRef(0);
  const resumeTimer = useRef<number | undefined>(undefined);
  useEffect(() => {
    const el = trackRef.current;
    const wrap = wrapRef.current;
    if (!el || !wrap) return;
    // Su telefoni e tablet niente scorrimento automatico (appesantisce la pagina): si scorre col dito.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(hover: none)').matches;
    posRef.current = el.scrollLeft;
    const io = new IntersectionObserver((entries) => { visibleRef.current = entries[0].isIntersecting; }, { threshold: 0.02 });
    io.observe(wrap);
    let raf = 0;
    const tick = () => {
      if (el && !pausedRef.current && visibleRef.current && !reduce) {
        const half = el.scrollWidth / 2;
        posRef.current += 0.5;
        if (half > 0 && posRef.current >= half) posRef.current -= half;
        el.scrollLeft = posRef.current;
      }
      raf = requestAnimationFrame(tick);
    };
    if (!reduce) raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); if (resumeTimer.current) window.clearTimeout(resumeTimer.current); };
  }, []);
  const syncPos = () => { const el = trackRef.current; if (el) posRef.current = el.scrollLeft; };
  const nudge = (dir: number) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * 380, behavior: 'smooth' });
  };
  const pauseFor = (ms: number) => {
    pausedRef.current = true;
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => { syncPos(); pausedRef.current = false; }, ms);
  };
  const loop = [...items, ...items];
  return (
    <div
      className="portfolio-carousel"
      ref={wrapRef}
      onMouseEnter={() => { pausedRef.current = true; }}
      onMouseLeave={() => { syncPos(); pausedRef.current = false; }}
      onTouchStart={() => { pausedRef.current = true; }}
      onTouchEnd={() => pauseFor(2600)}
    >
      <button type="button" className="portfolio-carousel__arrow portfolio-carousel__arrow--prev" aria-label="Progetto precedente" onClick={() => { nudge(-1); pauseFor(2600); }}>
        <ChevronLeft size={22} />
      </button>
      <div className="portfolio-carousel__track" ref={trackRef}>
        {loop.map((project, i) => (
          <article
            className="portfolio-slide"
            key={`${project.title}-${i}`}
            role="button"
            tabIndex={0}
            onClick={() => onOpen(project)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(project); } }}
          >
            <div className="portfolio-slide__image">
              <img src={project.image} alt={project.title} loading="lazy" />
            </div>
            <div className="portfolio-slide__caption">
              <span className="portfolio-card__cat">{project.category}</span>
              <h3>{project.title}</h3>
              <span className="portfolio-card__meta">{project.meta}</span>
            </div>
          </article>
        ))}
      </div>
      <button type="button" className="portfolio-carousel__arrow portfolio-carousel__arrow--next" aria-label="Progetto successivo" onClick={() => { nudge(1); pauseFor(2600); }}>
        <ChevronRight size={22} />
      </button>
    </div>
  );
}

const metodoSteps = [
  { n: '01', title: 'Gara e offerta', text: 'Analizziamo il bando e prepariamo l’offerta tecnica ed economica, con la documentazione richiesta dall’appalto pubblico.' },
  { n: '02', title: 'Rilievo e progettazione', text: 'Indagini, rilievi e progetti di fattibilità tecnico-economica ed esecutivo, coordinando strutture, impianti e discipline specialistiche.' },
  { n: '03', title: 'Verifica dei progetti', text: 'Verifica della progettazione delle opere ai fini della validazione, condotta secondo la normativa vigente prima dell’affidamento e dell’avvio dei lavori.' },
  { n: '04', title: 'Direzione lavori e sicurezza', text: 'Seguiamo il cantiere con direzione dei lavori, coordinamento della sicurezza e controllo di tempi, costi e qualità.' },
  { n: '05', title: 'Collaudo e consegna', text: 'Verifiche finali, collaudo e consegna dell’opera all’ente committente, con la documentazione completa.' },
];

function CountUp({ value, suffix = '', duration = 1500 }: { value: number; suffix?: string; duration?: number }) {
  const [display, setDisplay] = useState(typeof window === 'undefined' ? value : 0);
  const ref = useRef<HTMLElement>(null);
  const done = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setDisplay(value); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !done.current) {
        done.current = true;
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(eased * value));
          if (t < 1) requestAnimationFrame(step);
          else setDisplay(value);
        };
        requestAnimationFrame(step);
        io.disconnect();
      }
    }, { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, [value, duration]);
  return <strong ref={ref}>{display}{suffix}</strong>;
}

function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let accepted = false;
    try { accepted = localStorage.getItem('sim-cookie-consent') === '1'; } catch { accepted = false; }
    if (!accepted) setShow(true);
  }, []);
  const accept = () => {
    try { localStorage.setItem('sim-cookie-consent', '1'); } catch { /* no-op */ }
    setShow(false);
  };
  if (!show) return null;
  return (
    <div className="cookie-banner" role="dialog" aria-label="Informativa cookie">
      <p className="cookie-banner__text">
        Questo sito utilizza solo cookie tecnici necessari al suo funzionamento.
        Non usiamo cookie di profilazione. Maggiori dettagli nella <a href={pageUrl('cookie/')}>Cookie Policy</a>.
      </p>
      <button type="button" className="button button--primary cookie-banner__ok" onClick={accept}>Ho capito</button>
    </div>
  );
}

function LegalPage({ page }: { page: 'privacy' | 'cookie' }) {
  const updated = 'Novembre 2026';
  return (
    <article className="legal section-pad">
      <a className="legal__back" href={pageUrl()}><ArrowLeft size={16} /> Torna al sito</a>
      {page === 'privacy' ? (
        <div className="legal__body">
          <span className="legal__eyebrow">Note legali</span>
          <h1>Informativa sulla privacy</h1>
          <p className="legal__lead">Informativa resa ai sensi degli artt. 13 e 14 del Regolamento (UE) 2016/679 (GDPR) a chi consulta questo sito e utilizza i moduli di contatto.</p>

          <h2>1. Titolare del trattamento</h2>
          <p>Studio Ingegneria Maggi S.r.l., con sede in Via Casavetere 25 bis/a, 03014 Fiuggi (FR). P.IVA IT02334940604 · PEC studioingegneriamaggi@pec.it · Email <a href="mailto:info@studioingegneriamaggi.it">info@studioingegneriamaggi.it</a> · Tel. +39 0775 504019.</p>

          <h2>2. Dati personali trattati</h2>
          <p><strong>Dati di navigazione.</strong> I sistemi informatici e le procedure preposte al funzionamento del sito acquisiscono, nel corso del normale esercizio, alcuni dati tecnici la cui trasmissione è implicita nell&rsquo;uso dei protocolli di comunicazione di Internet (ad esempio indirizzo IP, tipo di browser e dispositivo, data e ora della richiesta, pagine visitate). Questi dati sono utilizzati al solo fine di garantire il funzionamento e la sicurezza del sito.</p>
          <p><strong>Dati forniti volontariamente.</strong> Quando compili il modulo &laquo;Parliamo del progetto&raquo; o ci scrivi via email, trattiamo i dati che ci comunichi: nome, indirizzo email, eventuale numero di telefono e il contenuto del messaggio.</p>
          <p><strong>Candidature.</strong> Se ci invii una candidatura con il modulo &laquo;Lavora con noi&raquo; o via email, trattiamo i dati indicati (nome, cognome, email, eventuale telefono, profilo professionale, messaggio) e quelli contenuti nel curriculum o portfolio allegato: dati anagrafici e di contatto, percorso di studi ed esperienze professionali. Ti chiediamo di non inserire nel curriculum dati particolari (ad esempio relativi alla salute) se non strettamente necessari.</p>

          <h2>3. Finalità e basi giuridiche</h2>
          <p>Rispondere alle richieste inviate tramite il modulo o via email e gestire i relativi contatti (art. 6, par. 1, lett. b — riscontro a una richiesta dell&rsquo;interessato; e lett. f — legittimo interesse a gestire le comunicazioni). Valutare le candidature spontanee ricevute ed eventualmente contattare il candidato per un colloquio (art. 6, par. 1, lett. b — misure precontrattuali adottate su richiesta dell&rsquo;interessato). Garantire il funzionamento, la manutenzione e la sicurezza del sito (art. 6, par. 1, lett. f). Adempiere a eventuali obblighi di legge (art. 6, par. 1, lett. c), ove applicabili.</p>

          <h2>4. Natura del conferimento</h2>
          <p>Il conferimento dei dati tramite il modulo di contatto è facoltativo; il mancato conferimento comporta l&rsquo;impossibilità di dare seguito alla richiesta.</p>

          <h2>5. Modalità del trattamento</h2>
          <p>Il trattamento avviene con strumenti elettronici, adottando misure tecniche e organizzative adeguate a proteggere i dati da accessi non autorizzati, perdita o divulgazione.</p>

          <h2>6. Destinatari dei dati</h2>
          <p>I dati possono essere trattati da soggetti che forniscono servizi tecnici per conto del Titolare (ad esempio il fornitore di hosting e il servizio FormSubmit &mdash; formsubmit.co &mdash; che inoltra via email allo studio i messaggi e gli allegati inviati con i moduli del sito, senza conservare gli allegati), nominati responsabili del trattamento ove previsto dall&rsquo;art. 28 GDPR. I dati non sono diffusi né ceduti a terzi per loro finalità.</p>

          <h2>7. Trasferimenti verso Paesi terzi</h2>
          <p>Il sito è ospitato su GitHub Pages (GitHub, Inc., USA) e utilizza il servizio FormSubmit per l&rsquo;inoltro dei moduli, che può comportare il trattamento dei dati al di fuori dell&rsquo;Unione europea. Gli eventuali trasferimenti di dati verso gli Stati Uniti avvengono sulla base di garanzie adeguate ai sensi degli artt. 44 e ss. GDPR (Clausole Contrattuali Standard e/o adesione al Data Privacy Framework).</p>

          <h2>8. Periodo di conservazione</h2>
          <p>I dati inviati tramite il modulo sono conservati per il tempo necessario a gestire la richiesta e ad assolvere eventuali obblighi di legge; i curricula ricevuti per un periodo massimo di 24 mesi, salvo diversa richiesta dell&rsquo;interessato; i dati tecnici di navigazione per il tempo strettamente necessario alle finalità indicate.</p>

          <h2>9. Diritti dell&rsquo;interessato</h2>
          <p>Puoi esercitare in ogni momento i diritti previsti dagli artt. 15-22 GDPR: accesso, rettifica, cancellazione, limitazione, opposizione al trattamento e portabilità dei dati, oltre alla revoca del consenso ove il trattamento vi si basi. Per esercitarli scrivi a <a href="mailto:info@studioingegneriamaggi.it">info@studioingegneriamaggi.it</a>. Hai inoltre il diritto di proporre reclamo al Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">www.garanteprivacy.it</a>).</p>

          <h2>10. Modifiche</h2>
          <p>Il Titolare si riserva di aggiornare la presente informativa; le modifiche saranno pubblicate su questa pagina.</p>
          <p className="legal__updated">Ultimo aggiornamento: {updated}</p>
        </div>
      ) : (
        <div className="legal__body">
          <span className="legal__eyebrow">Note legali</span>
          <h1>Cookie Policy</h1>
          <p className="legal__lead">Informativa sull&rsquo;uso dei cookie e delle tecnologie analoghe su questo sito.</p>

          <h2>1. Cosa sono i cookie</h2>
          <p>I cookie sono piccoli file di testo che i siti visitati inviano al dispositivo dell&rsquo;utente, dove vengono memorizzati per essere ritrasmessi agli stessi siti alla visita successiva. Esistono cookie tecnici (necessari al funzionamento) e cookie di profilazione (usati per tracciare l&rsquo;utente a fini pubblicitari).</p>

          <h2>2. Cookie utilizzati da questo sito</h2>
          <p>Questo sito <strong>non utilizza cookie di profilazione</strong> né strumenti di tracciamento pubblicitario o statistico.</p>
          <p><strong>Archiviazione tecnica.</strong> Il sito memorizza localmente nel browser (localStorage) unicamente la tua scelta relativa al banner cookie, per non riproporlo a ogni visita. È un dato tecnico, non richiede consenso e non consente di identificarti.</p>
          <p><strong>Risorse di terze parti.</strong> I caratteri tipografici sono ospitati direttamente sul sito: non vengono caricati da servizi esterni. L&rsquo;hosting su GitHub Pages registra log tecnici necessari all&rsquo;erogazione del servizio.</p>

          <h2>3. Come gestire i cookie</h2>
          <p>Puoi gestire o eliminare i cookie e i dati dei siti dalle impostazioni del tuo browser. Le istruzioni sono disponibili nelle guide di <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Chrome</a>, <a href="https://support.mozilla.org/it/kb/Attivare%20e%20disattivare%20i%20cookie" target="_blank" rel="noopener noreferrer">Firefox</a>, <a href="https://support.apple.com/it-it/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">Safari</a> ed <a href="https://support.microsoft.com/it-it/microsoft-edge" target="_blank" rel="noopener noreferrer">Edge</a>.</p>

          <h2>4. Aggiornamenti</h2>
          <p>Qualora in futuro il sito introduca strumenti statistici o di terze parti che utilizzano cookie (ad esempio statistiche di traffico o mappe incorporate), questa policy sarà aggiornata e verrà richiesto il consenso preventivo dove necessario.</p>
          <p className="legal__updated">Ultimo aggiornamento: {updated}</p>
          <p>Per informazioni sul trattamento dei dati personali consulta l&rsquo;<a href={pageUrl('privacy/')}>Informativa sulla privacy</a>.</p>
        </div>
      )}
    </article>
  );
}

function CertificationsPage() {
  return (
    <article className="certifications cert-page section-pad">
      <a className="legal__back" href={pageUrl()}><ArrowLeft size={16} /> Torna al sito</a>
      <div className="certifications__heading">
        <SectionHeading eyebrow="Qualità verificata" as="h1">
          Standard riconosciuti,<br /><em>impegni concreti.</em>
        </SectionHeading>
        <div className="certifications__intro">
          <p>Il nostro modo di lavorare è verificato da enti indipendenti. Sei certificazioni attestano qualità, ambiente, sicurezza, responsabilità sociale, parità di genere e metodo BIM: un impegno rinnovato nel tempo verso committenti pubblici e privati.</p>
        </div>
      </div>
      <div className="certifications__grid">
        {certifications.map(({ code, title, description, body, number, valid, pdf, Icon, docs }) => (
          <div className="cert-card" key={code}>
            <div className="cert-card__top">
              <Icon className="cert-card__icon" size={30} strokeWidth={1.4} />
              <span className="cert-card__code">{code}</span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="cert-card__ref">Certificato n° {number}</div>
            <div className="cert-card__meta">
              <span><small>Ente</small>{body}</span>
              <span><small>Valida fino al</small>{valid}</span>
            </div>
            <a className="cert-card__open" href={asset(pdf)} target="_blank" rel="noopener noreferrer">Apri il certificato <ArrowRight size={14} /></a>
            {docs && docs.length > 0 && (
              <ul className="cert-card__docs">
                {docs.map((d) => (
                  <li key={d.file}>
                    <a href={asset(d.file)} target="_blank" rel="noopener noreferrer">{d.label} <ArrowRight size={14} /></a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
      <p className="certifications__note">Certificazioni rilasciate da organismi di certificazione accreditati e soggette a sorveglianza periodica.</p>
    </article>
  );
}

// Moduli del sito: il sito è statico (GitHub Pages), quindi i moduli vengono
// inoltrati via email a info@ dal servizio gratuito FormSubmit (formsubmit.co).
// Al primo invio FormSubmit manda a info@ un'email di attivazione da confermare.
const STUDIO_EMAIL = 'info@studioingegneriamaggi.it';
const FORM_ENDPOINT = `https://formsubmit.co/${STUDIO_EMAIL}`;
const MAX_CV_BYTES = 10 * 1024 * 1024;
const returnUrl = (hash: string) => `${typeof window !== 'undefined' ? window.location.origin : SITE_URL}${BASE}${hash}`;

function FormHiddenFields({ subject, next }: { subject: string; next: string }) {
  return (
    <>
      <input type="hidden" name="_subject" value={subject} />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_next" value={returnUrl(next)} />
      {/* campo trappola anti-spam: le persone non lo vedono */}
      <input type="text" name="_honey" className="form-honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    </>
  );
}

function PrivacyCheck({ after = '' }: { after?: string }) {
  return (
    <label className="form-check">
      <input type="checkbox" name="privacy" value="Presa visione dell'informativa" required />
      <span>Ho letto l’<a href={pageUrl('privacy/')} target="_blank" rel="noopener noreferrer">informativa sulla privacy</a>{after}.</span>
    </label>
  );
}

function ApplyForm({ done, onReset }: { done: boolean; onReset: () => void }) {
  const [fileError, setFileError] = useState('');
  const [sending, setSending] = useState(false);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    const input = event.currentTarget.elements.namedItem('curriculum') as HTMLInputElement | null;
    const file = input?.files?.[0];
    if (file && file.size > MAX_CV_BYTES) {
      event.preventDefault();
      setFileError('Il file supera i 10 MB: allega un PDF più leggero.');
      return;
    }
    setSending(true);
  };
  if (done) {
    return (
      <div className="apply-success" role="status">
        <Check size={28} />
        <h4>Candidatura inviata.</h4>
        <p>Grazie! Abbiamo ricevuto i tuoi dati e il curriculum: ti ricontatteremo se il tuo profilo è in linea con le nostre ricerche.</p>
        <button type="button" onClick={onReset}>Invia un’altra candidatura</button>
      </div>
    );
  }
  return (
    <form className="apply-form" action={FORM_ENDPOINT} method="POST" encType="multipart/form-data" onSubmit={onSubmit}>
      <FormHiddenFields subject="Candidatura dal sito — Lavora con noi" next="lavora-con-noi/#candidatura-inviata" />
      <div className="apply-form__row">
        <label><span>Nome *</span><input required name="nome" autoComplete="given-name" /></label>
        <label><span>Cognome *</span><input required name="cognome" autoComplete="family-name" /></label>
      </div>
      <div className="apply-form__row">
        <label><span>Email *</span><input required type="email" name="email" autoComplete="email" /></label>
        <label><span>Telefono</span><input type="tel" name="telefono" autoComplete="tel" /></label>
      </div>
      <label>
        <span>Profilo *</span>
        <select required name="profilo" defaultValue="">
          <option value="" disabled>Scegli…</option>
          {careerRoles.map((r) => <option key={r} value={r}>{r}</option>)}
          <option value="Altro">Altro</option>
        </select>
      </label>
      <label>
        <span>Curriculum / Portfolio * <small>PDF o Word, max 10 MB</small></span>
        <input required type="file" name="curriculum" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={() => setFileError('')} />
        {fileError && <em className="apply-form__error">{fileError}</em>}
      </label>
      <label><span>Due righe su di te</span><textarea name="messaggio" rows={3} /></label>
      <PrivacyCheck after=" e acconsento al trattamento dei miei dati personali ai fini della selezione" />
      <button className="button button--primary" type="submit" disabled={sending}>
        {sending ? 'Invio in corso…' : <>Invia candidatura <ArrowRight size={17} /></>}
      </button>
    </form>
  );
}

// ---------------------------------------------------------------------------
// Pagine del sito: ogni indirizzo è una pagina HTML vera, preparata in fase di
// pubblicazione (scripts/prerender.mjs), così il testo compare subito e Google
// legge ogni servizio, progetto e certificazione come pagina a sé.
// ---------------------------------------------------------------------------
export type SitePage = 'servizi' | 'studio' | 'progetti' | 'lavora-con-noi' | 'contatti';
const SITE_PAGES: SitePage[] = ['servizi', 'studio', 'progetti', 'lavora-con-noi', 'contatti'];

export type Route =
  | { kind: 'home' }
  | { kind: 'page'; page: SitePage }
  | { kind: 'service'; slug: string }
  | { kind: 'project'; slug: string }
  | { kind: 'certs' }
  | { kind: 'legal'; page: 'privacy' | 'cookie' };

const projectSlug = (p: Project) => slugify(p.title);

export function parseRoute(pathname: string): Route {
  let rest = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname.replace(/^\/+/, '');
  rest = rest.replace(/index\.html$/, '').replace(/\/+$/, '');
  const [a, b] = rest.split('/');
  if (a === 'servizi' && servicePanels.some((x) => x.slug === b)) return { kind: 'service', slug: b };
  if (a === 'progetti' && portfolio.some((x) => projectSlug(x) === b)) return { kind: 'project', slug: b };
  if (!b && (SITE_PAGES as string[]).includes(a)) return { kind: 'page', page: a as SitePage };
  if (a === 'certificazioni') return { kind: 'certs' };
  if (a === 'privacy' || a === 'cookie') return { kind: 'legal', page: a };
  return { kind: 'home' };
}

export function allRoutes(): string[] {
  return [
    '',
    ...SITE_PAGES.map((x) => `${x}/`),
    ...servicePanels.map((x) => `servizi/${x.slug}/`),
    ...portfolio.map((x) => `progetti/${projectSlug(x)}/`),
    'certificazioni/',
    'privacy/',
    'cookie/',
  ];
}

const cut = (t: string, n = 158) => (t.length <= n ? t : `${t.slice(0, n - 1).replace(/\s+\S*$/, '')}…`);
const BRAND = 'Studio Ingegneria Maggi';

export function pageMeta(route: Route): { title: string; description: string; image?: string } {
  switch (route.kind) {
    case 'service': {
      const sv = servicePanels.find((x) => x.slug === route.slug)!;
      return { title: `${sv.title} — ${sv.detail} | ${BRAND}`, description: cut(sv.description), image: sv.image };
    }
    case 'project': {
      const pr = portfolio.find((x) => projectSlug(x) === route.slug)!;
      return { title: `${pr.title} | Portfolio | ${BRAND}`, description: cut(`${pr.description} ${pr.meta}.`), image: pr.image };
    }
    case 'page':
      return {
        servizi: { title: `Servizi di ingegneria e architettura | ${BRAND}`, description: 'Infrastrutture, architettura, strutture, indagini e geologia, verifiche di progetto, direzione lavori e sicurezza in cantiere: i servizi dello Studio Ingegneria Maggi.' },
        studio: { title: `Lo studio | ${BRAND}`, description: 'Studio Ingegneria Maggi: società di ingegneria dal 2004, con sedi a Fiuggi, Nola e Rieti. Metodo di lavoro, numeri e committenti.' },
        progetti: { title: `Portfolio progetti | ${BRAND}`, description: 'Una selezione di opere dello Studio Ingegneria Maggi: infrastrutture, architettura, strutture e territorio.' },
        'lavora-con-noi': { title: `Lavora con noi | ${BRAND}`, description: 'Candidati per lavorare con lo Studio Ingegneria Maggi: ingegneri, architetti, geologi e tecnici. Invia il tuo curriculum.' },
        contatti: { title: `Contatti | ${BRAND}`, description: 'Contatta lo Studio Ingegneria Maggi: sedi di Fiuggi, Nola e Rieti, telefoni, email e modulo per richiedere un preventivo.' },
      }[route.page];
    case 'certs':
      return { title: `Certificazioni ISO, SA8000, parità di genere e BIM | ${BRAND}`, description: 'Le certificazioni dello Studio Ingegneria Maggi: qualità ISO 9001, ambiente ISO 14001, salute e sicurezza ISO 45001, SA8000, parità di genere UNI/PdR 125 e sistema di gestione BIM.' };
    case 'legal':
      return route.page === 'privacy'
        ? { title: `Informativa sulla privacy | ${BRAND}`, description: 'Informativa sul trattamento dei dati personali di chi visita il sito e utilizza i moduli di contatto e candidatura dello Studio Ingegneria Maggi.' }
        : { title: `Cookie Policy | ${BRAND}`, description: 'Cookie e archiviazione tecnica utilizzati dal sito dello Studio Ingegneria Maggi.' };
    default:
      return { title: '', description: '' };
  }
}

function ProjectPage({ project }: { project: Project }) {
  const images = project.images && project.images.length ? project.images : [project.image];
  const [current, setCurrent] = useState(0);
  const idx = portfolio.indexOf(project);
  const next = portfolio[(idx + 1) % portfolio.length];
  return (
    <article className="project-page">
      <div className="service-detail__top">
        <a className="service-detail__back" href={pageUrl('progetti/')}>
          <ArrowRight size={16} /> Torna al portfolio
        </a>
        <span className="service-detail__index">{project.category}</span>
      </div>
      <header className="project-page__head">
        <div className="section-tag"><span>{String(idx + 1).padStart(2, '0')}</span><span className="section-rule" /> Portfolio</div>
        <h1>{project.title}</h1>
        <p className="project-page__meta">{project.meta}</p>
      </header>
      <div className="project-page__gallery">
        <figure className="project-page__main">
          <img src={images[current]} alt={`${project.title} — foto ${current + 1} di ${images.length}`} />
          {images.length > 1 && (
            <>
              <button className="work-lightbox__nav work-lightbox__nav--prev" type="button" aria-label="Foto precedente" onClick={() => setCurrent((i) => (i - 1 + images.length) % images.length)}><ArrowLeft size={24} /></button>
              <button className="work-lightbox__nav work-lightbox__nav--next" type="button" aria-label="Foto successiva" onClick={() => setCurrent((i) => (i + 1) % images.length)}><ArrowRight size={24} /></button>
              <span className="work-lightbox__counter">{current + 1} / {images.length}</span>
            </>
          )}
        </figure>
        {images.length > 1 && (
          <div className="project-page__thumbs">
            {images.map((src, i) => (
              <button key={src} type="button" className={i === current ? 'is-active' : ''} onClick={() => setCurrent(i)} aria-label={`Mostra foto ${i + 1}`}>
                <img src={src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="project-page__body">
        <p className="service-detail__lead">{project.description}</p>
        <div className="project-page__actions">
          <a className="button button--primary" href={pageUrl('contatti/#progetto')}>Parliamo del progetto <ArrowRight size={17} /></a>
          <a className="text-link" href={pageUrl(`progetti/${projectSlug(next)}/`)}>Progetto successivo: {next.title} <ArrowRight size={16} /></a>
        </div>
      </div>
    </article>
  );
}

// Pagine social dello Studio: inserire l'indirizzo completo (https://...).
// Se un indirizzo è vuoto, la relativa icona non compare.
const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://www.facebook.com/studioingegneriamaggi/', Icon: Facebook },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/studio-maggi-a87030140/', Icon: Linkedin },
].filter((x) => x.href.startsWith('https://'));

function SocialLinks({ className = '' }: { className?: string }) {
  if (SOCIAL_LINKS.length === 0) return null;
  return (
    <div className={`social-links ${className}`}>
      {SOCIAL_LINKS.map(({ label, href, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (si apre in una nuova scheda)`} title={label}>
          <Icon size={18} strokeWidth={1.8} />
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
}

const pageHeads: Record<SitePage, { eyebrow: string; title: string; lead: string }> = {
  servizi: { eyebrow: 'Servizi', title: 'Servizi', lead: 'Dalle indagini sul territorio alla direzione dei lavori: sei ambiti di competenza per opere pubbliche e private, seguiti da un unico gruppo di lavoro.' },
  studio: { eyebrow: 'Chi siamo', title: 'Lo studio', lead: 'Società di ingegneria dal 2004, con sede a Fiuggi e uffici a Nola e Rieti: un metodo concreto per trasformare la complessità in luoghi che durano.' },
  progetti: { eyebrow: 'I nostri progetti', title: 'Portfolio', lead: 'Una selezione di opere progettate, verificate e seguite in cantiere dallo Studio: infrastrutture, architettura, strutture e territorio.' },
  'lavora-con-noi': { eyebrow: 'Carriere', title: 'Lavora con noi', lead: 'Cerchiamo ingegneri, architetti, geologi e tecnici che vogliono crescere in una squadra multidisciplinare.' },
  contatti: { eyebrow: 'Contatti', title: 'Contatti', lead: 'Raccontaci il tuo progetto o scrivici: ti rispondiamo dalle sedi di Fiuggi, Nola e Rieti.' },
};

function PageHead({ page }: { page: SitePage }) {
  const h = pageHeads[page];
  return (
    <header className="page-head">
      <div className="page-head__inner">
        <div className="section-tag"><span>—</span><span className="section-rule" /> {h.eyebrow}</div>
        <h1>{h.title}</h1>
        <p>{h.lead}</p>
      </div>
    </header>
  );
}

function ProjectsGrid() {
  const [cat, setCat] = useState('Tutti');
  const list = cat === 'Tutti' ? portfolio : portfolio.filter((p) => p.category === cat);
  return (
    <section id="progetti" className="projects-grid section-pad" aria-label="Tutti i progetti">
      <div className="portfolio__filters" role="tablist" aria-label="Filtra i progetti">
        {portfolioCategories.map((c) => {
          const count = c === 'Tutti' ? portfolio.length : portfolio.filter((p) => p.category === c).length;
          if (count === 0) return null;
          return (
            <button type="button" key={c} className={`portfolio__filter ${cat === c ? 'is-active' : ''}`} aria-pressed={cat === c} onClick={() => setCat(c)}>
              {c}<span className="portfolio__filter-count">{count}</span>
            </button>
          );
        })}
      </div>
      <div className="projects-grid__list">
        {list.map((pr) => (
          <a className="projects-grid__card" key={pr.title} href={pageUrl(`progetti/${projectSlug(pr)}/`)}>
            <div className="projects-grid__img"><img src={pr.image} alt="" loading="lazy" /></div>
            <span className="projects-grid__cat">{pr.category}</span>
            <h3>{pr.title}</h3>
            <p>{pr.meta}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

function HomeCta() {
  return (
    <section className="home-cta" aria-label="Contatti">
      <div className="home-cta__inner">
        <div>
          <h2>Hai un progetto da sviluppare <em>o da verificare?</em></h2>
          <p>Raccontaci l’intervento, i tempi e il livello di progettazione: ti rispondiamo con una proposta.</p>
        </div>
        <div className="home-cta__actions">
          <a className="button button--primary" href={pageUrl('contatti/')}>Contattaci <ArrowRight size={17} /></a>
          <a className="text-link" href={pageUrl('lavora-con-noi/')}>Lavora con noi <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}

function App({ path }: { path: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [applied, setApplied] = useState(false);
  const [sending, setSending] = useState(false);
  const route = parseRoute(path);
  const activeServiceSlug = route.kind === 'service' ? route.slug : null;
  const activeProject = route.kind === 'project' ? portfolio.find((x) => projectSlug(x) === route.slug) ?? null : null;
  const [activeCategory, setActiveCategory] = useState<string | null>('Tutti');
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const [pIndex, setPIndex] = useState(0);
  useEffect(() => { setPIndex(0); }, [openProject]);
  const [scrolled, setScrolled] = useState(false);
  const legalPage = route.kind === 'legal' ? route.page : null;
  const showCerts = route.kind === 'certs';
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const el = progressRef.current;
      if (el) {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        el.style.transform = `scaleX(${h > 0 ? Math.min(1, window.scrollY / h) : 0})`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  useEffect(() => {
    if (route.kind !== 'home' && route.kind !== 'page') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = Array.from(document.querySelectorAll('.section-pad, .impact'));
    els.forEach((el) => el.classList.add('reveal'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el) => io.observe(el));

    const steps = document.querySelector('.metodo__steps');
    let io2: IntersectionObserver | undefined;
    if (steps) {
      steps.classList.add('anim-steps');
      io2 = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) { steps.classList.add('is-in'); io2?.disconnect(); }
      }, { threshold: 0.2 });
      io2.observe(steps);
    }
    return () => { io.disconnect(); io2?.disconnect(); };
  }, [route.kind]);

  useEffect(() => {
    const h = window.location.hash;
    // Vecchi indirizzi con # (link già condivisi): portano alla pagina nuova
    const legacy =
      h.startsWith('#servizio-') ? `servizi/${h.slice('#servizio-'.length)}/`
      : h === '#certificazioni' ? 'certificazioni/'
      : h === '#privacy' ? 'privacy/'
      : h === '#cookie' ? 'cookie/'
      : h === '#studio' ? 'studio/'
      : h === '#metodo' ? 'studio/#metodo'
      : h === '#lavora' || h === '#careers-cta' ? 'lavora-con-noi/'
      : h === '#candidatura-inviata' ? 'lavora-con-noi/#candidatura-inviata'
      : h === '#contatti' ? 'contatti/'
      : h === '#progetto' ? 'contatti/#progetto'
      : h === '#richiesta-inviata' ? 'contatti/#richiesta-inviata'
      : h === '#sedi' ? 'contatti/#sedi'
      : null;
    if (legacy !== null && route.kind === 'home') { window.location.replace(pageUrl(legacy)); return; }
    // Ritorno da FormSubmit dopo l'invio di un modulo
    if (h === '#candidatura-inviata') setApplied(true);
    if (h === '#richiesta-inviata') setSent(true);
    const target = h === '#candidatura-inviata' ? 'careers-cta' : h === '#richiesta-inviata' ? 'progetto' : h.length > 1 ? decodeURIComponent(h.slice(1)) : null;
    if (target) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        document.getElementById(target)?.scrollIntoView({ block: 'start' });
      }));
    }
  }, []);

  const pageKey: SitePage | 'home' = route.kind === 'page' ? route.page : 'home';
  const on = (...keys: Array<SitePage | 'home'>) => keys.includes(pageKey);
  const sediSection = (
            <section id="sedi" className="locations section-pad">
              <ItalyMap />
              <div className="locations__heading">
                <div className="section-tag"><span>03</span><span className="section-rule" /> Dove lavoriamo</div>
                <SectionHeading eyebrow="Una presenza più vicina">
                  Tre punti di vista,<br /><em>un’unica squadra.</em>
                </SectionHeading>
              </div>
              <div className="locations__intro">
                <p>
                  Alla sede di Fiuggi si sono affiancate le sedi operative di Nola e Rieti, nate con l’intenzione di espandere le nostre attività e riuscire a seguire meglio i lavori nei diversi territori.
                </p>
                <a className="text-link" href={pageUrl('contatti/#progetto')}>Parliamo di un progetto <ArrowRight size={16} /></a>
              </div>
              <div className="locations__list">
                <article className="location-card">
                  <span>01 / Sede principale</span>
                  <h3>Fiuggi</h3>
                  <p>Il punto di partenza dello studio, dove si incontrano esperienza, progettazione e coordinamento.</p>
                  <div className="location-card__info">
                    <a className="location-card__addr location-card__maps" href={mapsUrl('Studio Ingegneria Maggi, Via Casavetere 25 bis/a, 03014 Fiuggi (FR)')} target="_blank" rel="noopener noreferrer" title="Apri in Google Maps">Via Casavetere, 25 bis/a<br />03014 Fiuggi (FR) <span aria-hidden="true">↗</span></a>
                    <a href="tel:+390775504019">+39 0775 504019</a>
                    <a href="mailto:info@studioingegneriamaggi.it">info@studioingegneriamaggi.it</a>
                  </div>
                </article>
                <article className="location-card">
                  <span>02 / Sede operativa</span>
                  <h3>Nola</h3>
                  <p>Una presenza pensata per ampliare il raggio d’azione e seguire con maggiore continuità i lavori nel territorio campano.</p>
                  <div className="location-card__info">
                    <a className="location-card__addr location-card__maps" href={mapsUrl('Studio Ingegneria Maggi, Via San Massimo 216, 80035 Nola (NA)')} target="_blank" rel="noopener noreferrer" title="Apri in Google Maps">Via San Massimo, 216<br />80035 Nola (NA) <span aria-hidden="true">↗</span></a>
                    <a href="tel:+3908117557574">+39 081 17557574</a>
                  </div>
                </article>
                <article className="location-card">
                  <span>03 / Sede operativa</span>
                  <h3>Rieti</h3>
                  <p>Un presidio sul territorio per essere più vicini a committenti, cantieri e nuove opportunità nel reatino.</p>
                  <div className="location-card__info">
                    <a className="location-card__addr location-card__maps" href={mapsUrl('Studio Ingegneria Maggi, Via Pennina 11/a, 02100 Rieti (RI)')} target="_blank" rel="noopener noreferrer" title="Apri in Google Maps">Via Pennina, 11/a<br />02100 Rieti (RI) <span aria-hidden="true">↗</span></a>
                    <a href="tel:+390746246759">+39 0746 246759</a>
                  </div>
                </article>
              </div>
            </section>);

  const clearFormHash = () => {
    if (window.location.hash.endsWith('-inviata')) history.replaceState(null, '', window.location.pathname + window.location.search);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div id="top" className="site-shell">
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="site-header__inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Navigazione principale">
            {navItems.map((item, index) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="header-cta" href={pageUrl('contatti/#progetto')}>
            Parliamo del progetto <ArrowRight size={16} />
          </a>
          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      </header>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Navigazione mobile">
          {navItems.map((item, index) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}<ArrowRight size={17} />
            </a>
          ))}
        </nav>
      )}

      <main>
        {legalPage ? (
          <LegalPage page={legalPage} />
        ) : showCerts ? (
          <CertificationsPage />
        ) : activeProject ? (
          <ProjectPage project={activeProject} />
        ) : activeServiceSlug ? (
          <ServiceDetail service={servicePanels.find((service) => service.slug === activeServiceSlug) ?? servicePanels[0]} />
        ) : (
          <>
            {on('home') ? <h1 className="visually-hidden">Studio Ingegneria Maggi: ingegneria, architettura e territorio a Fiuggi, Nola e Rieti</h1> : <PageHead page={pageKey as SitePage} />}
            {on('home', 'servizi') && (
            <section id="servizi" className="services-hero" aria-label="Servizi dello Studio Ingegneria Maggi">
              {servicePanels.map(({ slug, number, title, detail, image, Icon }) => (
                <a className="service-panel" href={pageUrl(`servizi/${slug}/`)} key={number}>
                  <img src={image} alt="" />
                  <div className="service-panel__shade" />
                  <div className="service-panel__content">
                    <span className="service-panel__number">{number}</span>
                    <Icon className="service-panel__icon" size={52} strokeWidth={1.15} />
                    <h2>{title}</h2>
                    <p>{detail}</p>
                    <span className="service-panel__link">Scopri <ArrowRight size={15} /></span>
                  </div>
                </a>
              ))}
            </section>
            )}

            {on('home', 'studio') && (
            <section className="clients" aria-label="Principali clienti dello studio">
              <p className="clients__label">Hanno scelto lo Studio</p>
              <div className="clients__track">
                <div className="clients__row">
                  {clientLogos.map((c) => (
                    <span className={`clients__item${c.name === 'Comune di Matera' ? ' clients__item--lg' : ''}${c.src ? '' : ' clients__item--text'}`} key={c.name}>
                      {c.src ? <img src={asset(c.src)} alt={c.name} loading="lazy" /> : <span className="clients__name">{c.name}</span>}
                    </span>
                  ))}
                  {clientLogos.map((c) => (
                    <span className={`clients__item${c.name === 'Comune di Matera' ? ' clients__item--lg' : ''}${c.src ? '' : ' clients__item--text'}`} key={`${c.name}-dup`} aria-hidden="true">
                      {c.src ? <img src={asset(c.src)} alt="" loading="lazy" /> : <span className="clients__name">{c.name}</span>}
                    </span>
                  ))}
                </div>
              </div>
            </section>
            )}

            {on('home', 'studio') && (
            <section id="studio" className="studio section-pad">
          <div className="studio__label"><span>01</span><span className="section-rule" /> Lo studio</div>
          <div className="studio__content">
            <SectionHeading eyebrow="Una pratica indipendente">
              La tecnica è il nostro modo di prenderci <em>cura dei luoghi.</em>
            </SectionHeading>
            <div className="studio__grid">
              <p>
                Studio Ingegneria Maggi S.r.l. nasce a Fiuggi nel 2004 dalla volontà di mettere la competenza tecnica al servizio dei luoghi e delle persone. In oltre vent’anni siamo cresciuti progetto dopo progetto, affiancando enti pubblici, imprese e privati in ogni fase: dall’ascolto del territorio alle indagini, dalla progettazione alla direzione dei lavori. Per essere sempre più vicini a cantieri e committenti, alla sede storica di Fiuggi abbiamo affiancato le sedi operative di Nola e Rieti.
              </p>
              <p>
                Siamo ingegneri, architetti, geologi e tecnici: competenze diverse riunite da una sola responsabilità — trasformare la complessità in risposte chiare, misurabili e durature, capaci di reggere la prova del tempo e del contesto reale. Tre sedi, un’unica squadra, un metodo condiviso su tutto il territorio.
              </p>
            </div>
          </div>
          <img className="studio__mark" src={architectureMark} alt="" aria-hidden="true" />
            </section>
            )}

            {on('home', 'studio') && (
            <section className="impact" aria-label="Numeri dello studio">
              <div className="impact__inner">
                <div className="impact__item"><CountUp value={2004} /><span>Anno di fondazione</span></div>
                <div className="impact__item"><CountUp value={20} suffix="+" /><span>Anni di esperienza</span></div>
                <div className="impact__item"><CountUp value={3} /><span>Sedi operative</span></div>
                <div className="impact__item"><CountUp value={servicePanels.length} /><span>Ambiti di intervento</span></div>
              </div>
            </section>
            )}

            {on('studio', 'servizi') && (
            <section id="metodo" className="metodo section-pad">
              <div className="metodo__heading">
                <div className="section-tag"><span>02</span><span className="section-rule" /> Come lavoriamo</div>
                <SectionHeading eyebrow="Dal bando all’opera">
                  Un metodo chiaro,<br /><em>dalla gara alla consegna.</em>
                </SectionHeading>
                <p className="metodo__intro">Lavoriamo principalmente per committenti pubblici — enti, comuni, province e amministrazioni — con alcune commesse private. Ogni incarico segue un percorso ordinato e verificabile in ogni fase.</p>
              </div>
              <div className="metodo__steps">
                {metodoSteps.map((step) => (
                  <article className="metodo-step" key={step.n}>
                    <span className="metodo-step__num">{step.n}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </article>
                ))}
              </div>
            </section>
            )}

            {on('studio') && sediSection}

            {on('home') && (
            <section id="progetti" className="projects section-pad">
              <div className="projects__heading">
                <div className="projects__lead">
                  <div className="section-tag"><span>04</span><span className="section-rule" /> Portfolio</div>
                  <SectionHeading eyebrow="Selezione di opere">
                    Le opere<br /><em>realizzate.</em>
                  </SectionHeading>
                </div>
                <div className="projects__heading-copy">
                  <p>Una selezione di opere, studi e visioni che raccontano il lavoro dello studio attraverso infrastrutture, architettura, strutture e territorio. Scorri le opere o filtra per ambito; apri un progetto per la scheda completa.</p>
                  {on('home') && <a className="text-link" href={pageUrl('progetti/')}>Vedi tutto il portfolio <ArrowRight size={16} /></a>}
                </div>
              </div>

              <div className="portfolio__filters" role="tablist" aria-label="Filtra i progetti">
                {portfolioCategories.map((cat) => {
                  const count = cat === 'Tutti' ? portfolio.length : portfolio.filter((p) => p.category === cat).length;
                  if (count === 0) return null;
                  return (
                    <button
                      type="button"
                      key={cat}
                      className={`portfolio__filter ${activeCategory === cat ? 'is-active' : ''}`}
                      aria-pressed={activeCategory === cat}
                      onClick={() => setActiveCategory(cat)}
                    >
                      {cat}<span className="portfolio__filter-count">{count}</span>
                    </button>
                  );
                })}
              </div>

              {activeCategory === 'Tutti' || activeCategory === null ? (
                <PortfolioCarousel items={portfolio} onOpen={setOpenProject} />
              ) : (
              <div className="portfolio__grid">
                {portfolio
                  .filter((p) => p.category === activeCategory)
                  .map((project) => (
                    <article
                      className="portfolio-card"
                      key={project.title}
                      role="button"
                      tabIndex={0}
                      onClick={() => setOpenProject(project)}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenProject(project); } }}
                    >
                      <div className="portfolio-card__image">
                        <img src={project.image} alt={project.title} loading="lazy" />
                      </div>
                      <div className="portfolio-card__overlay">
                        <span className="portfolio-card__cat">{project.category}</span>
                        <h3>{project.title}</h3>
                        <span className="portfolio-card__meta">{project.meta}</span>
                        <span className="portfolio-card__open">Apri il progetto <ArrowRight size={15} /></span>
                      </div>
                    </article>
                  ))}
              </div>
              )}

              {openProject && (
                <div className="work-lightbox" onClick={() => setOpenProject(null)}>
                  <div className="work-lightbox__panel" onClick={(e) => e.stopPropagation()}>
                    <button className="work-lightbox__close" type="button" aria-label="Chiudi" onClick={() => setOpenProject(null)}>
                      <X size={22} />
                    </button>
                    <div className="work-lightbox__image">
                      <img src={(openProject.images && openProject.images[pIndex]) || openProject.image} alt={openProject.title} />
                      {openProject.images && openProject.images.length > 1 && (
                        <>
                          <button
                            className="work-lightbox__nav work-lightbox__nav--prev"
                            type="button"
                            aria-label="Foto precedente"
                            onClick={() => setPIndex((i) => { const n = openProject.images?.length ?? 1; return (i - 1 + n) % n; })}
                          >
                            <ArrowLeft size={24} />
                          </button>
                          <button
                            className="work-lightbox__nav work-lightbox__nav--next"
                            type="button"
                            aria-label="Foto successiva"
                            onClick={() => setPIndex((i) => { const n = openProject.images?.length ?? 1; return (i + 1) % n; })}
                          >
                            <ArrowRight size={24} />
                          </button>
                          <span className="work-lightbox__counter">{pIndex + 1} / {openProject.images.length}</span>
                        </>
                      )}
                    </div>
                    <div className="work-lightbox__body">
                      <span className="work-card__client">{openProject.category}</span>
                      <h3>{openProject.title}</h3>
                      <span className="work-card__date">{openProject.meta}</span>
                      <p>{openProject.description}</p>
                      <a className="text-link work-lightbox__page" href={pageUrl(`progetti/${projectSlug(openProject)}/`)}>Pagina del progetto <ArrowRight size={16} /></a>
                    </div>
                  </div>
                </div>
              )}
            </section>
            )}

            {on('progetti') && <ProjectsGrid />}
            {on('lavora-con-noi') && (
            <section id="lavora" className="careers section-pad">
              <div className="careers__heading">
                <div className="section-tag"><span>05</span><span className="section-rule" /> Lavora con noi</div>
                <SectionHeading eyebrow="Unisciti allo studio">
                  Le persone fanno<br /><em>la differenza.</em>
                </SectionHeading>
              </div>
              <div className="careers__intro">
                <p>
                  Cresciamo scegliendo con cura le persone giuste. Cerchiamo professionisti curiosi e rigorosi che vogliano mettere la propria competenza al servizio di progetti reali, con la voglia di imparare e la responsabilità di fare bene. Se ti riconosci in questo, ci piacerebbe conoscerti.
                </p>
                <a className="text-link" href="#careers-cta">Invia la tua candidatura <ArrowRight size={16} /></a>
              </div>

              <div className="careers__benefits">
                {careerBenefits.map((b, i) => (
                  <article className="careers-benefit" key={b.title}>
                    <span className="careers-benefit__num">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{b.title}</h3>
                    <p>{b.text}</p>
                  </article>
                ))}
              </div>

              <div className="careers__apply">
                <div className="careers-roles">
                  <span className="careers-roles__label">Le figure che cerchiamo</span>
                  <ul className="careers-roles__list">
                    {careerRoles.map((r) => (
                      <li key={r}><ArrowRight size={15} />{r}</li>
                    ))}
                  </ul>
                </div>
                <div className="careers-cta" id="careers-cta">
                  <span className="eyebrow">Candidatura spontanea</span>
                  <h3>Mandaci il tuo curriculum.</h3>
                  <p>Compila il modulo e allega il tuo curriculum e/o portfolio. Non trovi la tua figura nell’elenco? Scrivici comunque: valutiamo con attenzione ogni candidatura spontanea.</p>
                  <ApplyForm done={applied} onReset={() => { setApplied(false); clearFormHash(); }} />
                  <p className="careers-cta__hint">Problemi con il modulo? Scrivi a <a href="mailto:info@studioingegneriamaggi.it">info@studioingegneriamaggi.it</a></p>
                </div>
              </div>
            </section>
            )}

            {on('contatti') && (
            <section id="progetto" className="contact section-pad">
          <div className="contact__intro">
            <div className="section-tag"><span>06</span><span className="section-rule" /> Parliamo del progetto</div>
            <SectionHeading eyebrow="Iniziamo da qui">
              Hai un progetto?<br /><em>Parliamone.</em>
            </SectionHeading>
            <div className="contact__details">
              <a href="mailto:info@studioingegneriamaggi.it">info@studioingegneriamaggi.it</a>
              <a href={mapsUrl('Studio Ingegneria Maggi, Via Casavetere 25 bis/a, 03014 Fiuggi (FR)')} target="_blank" rel="noopener noreferrer" title="Apri in Google Maps">Via Casavetere, 25 bis/a<br />03014 Fiuggi (FR), Italia</a>
            </div>
          </div>
          <form className="contact-form" action={FORM_ENDPOINT} method="POST" onSubmit={() => setSending(true)}>
            {sent ? (
              <div className="form-success" role="status">
                <Check size={28} />
                <span>Messaggio inviato</span>
                <h3>Grazie, ti risponderemo presto.</h3>
                <p>Abbiamo ricevuto la tua richiesta: lo studio ti risponderà all’indirizzo email che hai indicato.</p>
                <button type="button" onClick={() => { setSent(false); setSending(false); clearFormHash(); }}>Invia un altro messaggio</button>
              </div>
            ) : (
              <>
                <FormHiddenFields subject="Richiesta dal sito — Parliamo del progetto" next="contatti/#richiesta-inviata" />
                <p className="form-label">Scrivici una nota</p>
                <label><span>Nome e cognome</span><input required name="nome" placeholder="Come possiamo chiamarti?" autoComplete="name" /></label>
                <label><span>Email</span><input required type="email" name="email" placeholder="La tua email" autoComplete="email" /></label>
                <label><span>Telefono (facoltativo)</span><input type="tel" name="telefono" placeholder="Per richiamarti" autoComplete="tel" /></label>
                <label><span>Il progetto</span><textarea required name="messaggio" rows={4} placeholder="Raccontaci brevemente la tua esigenza..." /></label>
                <PrivacyCheck />
                <button className="button button--primary" type="submit" disabled={sending}>{sending ? 'Invio in corso…' : <>Invia la richiesta <ArrowRight size={17} /></>}</button>
              </>
            )}
          </form>
            </section>
            )}

            {on('contatti') && (
            <section id="contatti" className="contacts section-pad">
              <div className="contact__intro">
                <div className="section-tag"><span>07</span><span className="section-rule" /> Contatti</div>
                <SectionHeading eyebrow="Come raggiungerci">
                  Restiamo<br /><em>in contatto.</em>
                </SectionHeading>
              </div>
              <div className="contacts__channels">
                <div className="contacts__channel">
                  <span>Email</span>
                  <a href="mailto:info@studioingegneriamaggi.it">info@studioingegneriamaggi.it</a>
                </div>
                <div className="contacts__channel">
                  <span>PEC</span>
                  <a href="mailto:studioingegneriamaggi@pec.it">studioingegneriamaggi@pec.it</a>
                </div>
                <div className="contacts__channel">
                  <span>Telefono</span>
                  <a href="tel:+390775504019">+39 0775 504019</a>
                </div>
                <div className="contacts__channel">
                  <span>Dati fiscali</span>
                  <p>P.IVA IT02334940604</p>
                </div>
              </div>
              <div className="contacts__sedi">
                <span className="contacts__sedi-label">Le sedi</span>
                <p><strong>Fiuggi</strong> <a href="tel:+390775504019">0775 504019</a> · <strong>Nola</strong> <a href="tel:+3908117557574">081 17557574</a> · <strong>Rieti</strong> <a href="tel:+390746246759">0746 246759</a></p>
                <a className="text-link" href="#sedi">Indirizzi e mappa <ArrowRight size={16} /></a>
              </div>
              {SOCIAL_LINKS.length > 0 && (
                <div className="contacts__social">
                  <span className="contacts__sedi-label">Seguici</span>
                  <SocialLinks />
                </div>
              )}
            </section>
            )}
            {on('contatti') && sediSection}
            {on('home') && <HomeCta />}
          </>
        )}
      </main>

      <section className="cert-strip" aria-label="Certificazioni dello studio">
        <div className="cert-strip__inner">
          <div className="cert-strip__badges">
            {certSeals.map(({ pdf, ...seal }) => (
              <a
                key={`${seal.top}-${seal.main}`}
                className="cert-seal-link"
                href={asset(pdf)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Apri il certificato ${seal.top} ${seal.main}`}
              >
                <CertBadge {...seal} />
              </a>
            ))}
          </div>
          <p className="cert-strip__note">
            Studio Ingegneria Maggi opera con sistemi di gestione certificati da enti
            accreditati per qualità (ISO 9001:2015), ambiente (ISO 14001:2015), salute e
            sicurezza sul lavoro (ISO 45001:2023), responsabilità sociale (SA 8000:2014),
            parità di genere (UNI/PdR 125:2022) e gestione BIM (UNI/PdR 74:2019).
          </p>
          <div className="cert-strip__issuers">
            <span className="cert-strip__issuers-label">Enti certificatori</span>
            <div className="cert-strip__logos">
              <img src={asset('loghi/cert-international.webp')} alt="CERT International" />
              <img src={asset('loghi/quality-italia.webp')} alt="Quality Italia" />
              <img src={asset('loghi/nqa.webp')} alt="NQA Italia" />
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer__top">
          <Logo light />
          <p className="site-footer__sedi">Fiuggi · Nola · Rieti</p>
          <SocialLinks className="social-links--footer" />
          <a className="site-footer__totop" href="#top">Torna su <ArrowRight size={15} /></a>
        </div>
        <div className="site-footer__legal">
          <p>Studio Ingegneria Maggi S.r.l. — Via Casavetere 25 bis/a, 03014 Fiuggi (FR) · P.IVA IT02334940604 · PEC studioingegneriamaggi@pec.it</p>
          <nav className="site-footer__links" aria-label="Note legali">
            <a href={pageUrl('privacy/')}>Privacy Policy</a>
            <span aria-hidden="true">·</span>
            <a href={pageUrl('cookie/')}>Cookie Policy</a>
          </nav>
        </div>
      </footer>
      <CookieBanner />
    </div>
  );
}

export default App;