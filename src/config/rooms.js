// Dati delle camere: usati dalla lista (/camere), dalle pagine di dettaglio e dalle rotte
export const rooms = [
  {
    slug: 'chiara',
    name: 'Camera Chiara',
    price: 60,
    cover: 'camera-chiara-letto.jpeg',
    // Card nella lista camere
    summary: 'Camera luminosa e accogliente con vista sul giardino, perfetta per coppie.',
    capacity: 2,
    beds: 'Letto matrimoniale',
    bathroom: 'Bagno privato',
    cardAmenities: ['Wi-Fi', 'TV', 'Aria condizionata', 'Armadio', 'Camera accessibile per persone con disabilità', 'Bagno finestrato', 'Scrivania'],
    // Pagina di dettaglio
    description: 'La Camera Chiara è una camera luminosa e accogliente, perfetta per coppie che cercano un rifugio tranquillo. Con la sua vista sul giardino e l\'atmosfera rilassante, questa camera offre tutto il comfort necessario per un soggiorno indimenticabile.',
    features: [
      { icon: '👥', label: 'Capacità', value: '2 persone' },
      { icon: '🛏️', label: 'Letto', value: 'Letto matrimoniale' },
      { icon: '🚿', label: 'Bagno', value: 'Bagno privato finestrato' },
    ],
    amenities: ['Wi-Fi gratuito', 'TV', 'Aria condizionata', 'Armadio', 'Accessibile per persone con disabilità', 'Scrivania', 'Asciugacapelli', 'Set cortesia']
  },
  {
    slug: 'elena',
    name: 'Camera Elena',
    price: 60,
    cover: 'camera-elena-letto.jpeg',
    // Card nella lista camere
    summary: 'Elegante camera doppia con arredi raffinati e atmosfera rilassante.',
    capacity: 2,
    beds: 'Letto matrimoniale',
    bathroom: 'Bagno privato',
    cardAmenities: ['Wi-Fi', 'TV', 'Aria condizionata', 'Armadio', 'Camera accessibile per persone con disabilità', 'Scrivania'],
    // Pagina di dettaglio
    description: 'La Camera Elena si distingue per i suoi arredi raffinati e l\'atmosfera elegante. Progettata per offrire il massimo comfort, questa camera doppia è ideale per chi cerca un\'esperienza di soggiorno di classe in un ambiente rilassante e curato nei minimi dettagli.',
    features: [
      { icon: '👥', label: 'Capacità', value: '2 persone' },
      { icon: '🛏️', label: 'Letto', value: 'Letto matrimoniale' },
      { icon: '🚿', label: 'Bagno', value: 'Bagno privato' },
    ],
    amenities: ['Wi-Fi gratuito', 'TV', 'Aria condizionata', 'Armadio', 'Accessibile per persone con disabilità', 'Scrivania', 'Asciugacapelli', 'Set cortesia']
  },
  {
    slug: 'giovanna',
    name: 'Camera Giovanna',
    price: 60,
    cover: 'camera-giovanna-letto.jpeg',
    // Card nella lista camere
    summary: 'Briosa e luminosa camera ideale per coppie.',
    capacity: 4,
    beds: 'Letto matrimoniale',
    bathroom: 'Bagno privato',
    cardAmenities: ['Wi-Fi', 'TV', 'Aria condizionata', 'Armadio', 'Scrivania', 'Mini frigo', 'Bagno finestrato'],
    // Pagina di dettaglio
    description: 'La Camera Giovanna è una camera briosa e luminosa, perfetta per coppie che desiderano un ambiente vivace e accogliente. Con i suoi colori allegri e la luce naturale che pervade gli spazi, questa camera offre un\'atmosfera piacevole e rilassante per il vostro soggiorno.',
    features: [
      { icon: '👥', label: 'Capacità', value: '2 persone' },
      { icon: '🛏️', label: 'Letto', value: 'Letto matrimoniale' },
      { icon: '🚿', label: 'Bagno', value: 'Bagno privato finestrato' },
    ],
    amenities: ['Wi-Fi gratuito', 'TV', 'Aria condizionata', 'Armadio', 'Scrivania', 'Mini frigo', 'Bagno finestrato', 'Asciugacapelli', 'Set cortesia']
  },
  {
    slug: 'francesco',
    name: 'Camera Francesco',
    price: 104,
    cover: 'camera-francesco-vista-laterale.jpeg',
    // Card nella lista camere
    summary: 'Camera spaziosa con letti confortevoli, ideale per famiglie o gruppi.',
    capacity: 4,
    beds: 'Letto matrimoniale e 2 letti singoli',
    bathroom: 'Bagno privato',
    cardAmenities: ['Wi-Fi', 'TV', 'Aria condizionata', 'Armadio', 'Scrivania', 'Mini frigo', 'Zona Giorno', 'Affaccio Cortile'],
    // Pagina di dettaglio
    description: 'La Camera Francesco è la nostra camera più spaziosa, perfetta per famiglie o gruppi. Con i suoi letti confortevoli, una zona giorno dedicata e un affaccio sul cortile, offre tutto lo spazio e il comfort necessario per un soggiorno indimenticabile. La vista panoramica sulla campagna umbra completa l\'esperienza.',
    features: [
      { icon: '👥', label: 'Capacità', value: '4 persone' },
      { icon: '🛏️', label: 'Letti', value: '1 matrimoniale + 2 singoli' },
      { icon: '🚿', label: 'Bagno', value: 'Bagno privato' },
    ],
    amenities: ['Wi-Fi gratuito', 'TV', 'Aria condizionata', 'Armadio', 'Scrivania', 'Mini frigo', 'Zona Giorno', 'Affaccio Cortile', 'Asciugacapelli', 'Set cortesia']
  },
  {
    slug: 'alice',
    name: 'Camera Alice',
    price: 60,
    cover: 'camera-alice-letto-2.jpeg',
    // Card nella lista camere
    summary: 'Briosa e luminosa camera ideale per coppie.',
    capacity: 2,
    beds: 'Letto matrimoniale',
    bathroom: 'Bagno privato',
    cardAmenities: ['Wi-Fi', 'TV', 'Aria condizionata', 'Armadio', 'Scrivania', 'Mini frigo', 'Bagno finestrato'],
    // Pagina di dettaglio
    description: 'La Camera Alice è una camera briosa e luminosa che conquista con la sua atmosfera allegra e accogliente. Perfetta per coppie che cercano un ambiente vivace e confortevole, questa camera offre tutti i comfort moderni con un tocco di personalità che la rende unica.',
    features: [
      { icon: '👥', label: 'Capacità', value: '2 persone' },
      { icon: '🛏️', label: 'Letto', value: 'Letto matrimoniale' },
      { icon: '🚿', label: 'Bagno', value: 'Bagno privato finestrato' },
    ],
    amenities: ['Wi-Fi gratuito', 'TV', 'Aria condizionata', 'Armadio', 'Scrivania', 'Mini frigo', 'Bagno finestrato', 'Asciugacapelli', 'Set cortesia']
  },
]
