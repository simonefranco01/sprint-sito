// Dati del sito in un solo posto.
// Tutto ciò che è tra parentesi quadre è un segnaposto: resta evidente finché Roberto non lo fornisce.

export const site = {
  name: 'Sprint by Roberto Spirlì',
  shortName: 'Sprint',
  payoff: 'Dal problema al pezzo.',
  person: 'Roberto Spirlì',
  // Segnaposti: telefono e WhatsApp in formato internazionale senza spazi.
  phoneDisplay: '[telefono]',
  phoneHref: 'tel:+390000000000',
  whatsappHref: 'https://wa.me/390000000000',
  email: '[info@dominio.it]',
  location: '[sede]',
  legalName: '[Ragione sociale]',
  vat: '[00000000000]',
  responseTime: '[tempo]',
};

export const nav = [
  { label: 'Servizi', href: '/servizi' },
  { label: 'Come lavoro', href: '/#come' },
  { label: 'Chi è Roberto', href: '/roberto-spirli' },
  { label: 'FAQ', href: '/domande-frequenti' },
];

export const quoteHref = '/preventivo';

/** Le quattro strade del passaggio 1 del form. */
export const starts = [
  {
    key: 'problema',
    title: 'Ho solo un problema',
    text: 'Un pezzo manca, si rompe o va inventato.',
    cta: 'Inizi da qui',
    icon: 'wrench',
  },
  {
    key: 'pezzo',
    title: 'Ho il pezzo o un campione',
    text: 'Anche rotto: lo misuro e lo riprogetto.',
    cta: 'Invii le foto',
    icon: 'nut',
  },
  {
    key: 'disegno',
    title: 'Ho un disegno o uno schizzo',
    text: 'Quotato, in PDF o a mano con le misure.',
    cta: 'Carichi il disegno',
    icon: 'ruler',
  },
  {
    key: 'file',
    title: 'Ho già un file 3D',
    text: 'STEP, STL o 3MF: lo controllo prima di stampare.',
    cta: 'Carichi il file',
    icon: 'file',
  },
] as const;

/** I cinque servizi confermati, con l'ancora della pagina /servizi. */
export const services = [
  {
    id: 'ricambi',
    title: 'Ricambi fuori produzione',
    text: 'Il pezzo non si trova più e la macchina è ferma. Lo ricostruisco dal campione o da foto quotate.',
  },
  {
    id: 'prototipi',
    title: 'Prototipi funzionali',
    text: 'Pezzi da montare e provare, non modelli da guardare.',
  },
  {
    id: 'attrezzature',
    title: 'Attrezzature, dime e supporti',
    text: 'Dime di montaggio e controllo, supporti e utensili per la linea.',
  },
  {
    id: 'piccole-serie',
    title: 'Piccole serie',
    text: 'Da un pezzo a [quantità massima], senza stampo.',
  },
  {
    id: 'progettazione',
    title: 'Progettazione e modifica',
    text: 'Un componente nuovo o la modifica di uno esistente, con le scelte tecniche spiegate.',
  },
] as const;

/** Domande mostrate in Home (le altre sono in /domande-frequenti). */
export const homeFaq = [
  {
    q: "Il pezzo stampato sarà resistente quanto l'originale?",
    a: 'Valuto carico e temperatura prima e scelgo il materiale. Se non basta, lo scrivo nel preventivo.',
  },
  {
    q: 'Non ho il disegno: si può fare lo stesso?',
    a: 'Sì. Si parte dal pezzo, da foto con le misure o dal problema.',
  },
  {
    q: 'Fa anche un solo pezzo?',
    a: 'Sì, il pezzo singolo è il lavoro più frequente.',
  },
  {
    q: 'Lavora con tutta Italia?',
    a: 'Sì: file e foto online, pezzo con spedizione tracciata.',
  },
];

/** Modulo preventivo.
 *  formEndpoint vuoto = backend non ancora scelto: il modulo non invia nulla
 *  e lo dice chiaramente. Da compilare dopo la scelta con Simone. */
export const quoteForm = {
  formEndpoint: '',
  maxFileLabel: '[limite] MB per file',
  accept: '.jpg,.jpeg,.png,.heic,.heif,.pdf,.dxf,.dwg,.step,.stp,.stl,.3mf,.iges,.igs,.zip',
  acceptLabel: 'JPG, PNG, HEIC, PDF, DXF, DWG, STEP/STP, STL, 3MF, IGES, ZIP',
  quantities: [
    { value: '1', label: '1 pezzo' },
    { value: '2-10', label: '2–10' },
    { value: '11-50', label: '11–50' },
    { value: 'oltre-50', label: 'Oltre 50' },
  ],
  environments: ['Sotto carico o sforzo', 'Temperatura alta o bassa', 'Olio, grasso o sostanze chimiche', "All'esterno"],
};
