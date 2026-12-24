/**
 * Configurazione Globale - Cascina della Vachina
 * 
 * File centralizzato per gestire tutte le informazioni di contatto,
 * orari e altre costanti utilizzate nel sito.
 * 
 * IMPORTANTE: Modifica questo file per aggiornare le info in tutto il sito.
 */

export const siteConfig = {
  // ========== INFORMAZIONI STRUTTURA ==========
  name: 'Cascina della Vachina',
  tagline: 'Il tuo B&B nel cuore della campagna',
  description: 'Bed & breakfast immerso nella natura, dove tradizione e comfort si incontrano per offrirvi un\'esperienza unica.',
  
  // ========== DATI SOCIETÀ (titolare, privacy policy, footer) ==========
  company: {
    legalName: 'Azienda Agricola Mostarda Maria Cristina',
    street: 'Via Fonte Giovannone, 4',
    postalCode: '02018',
    city: 'Poggio Bustone',
    province: 'RI',
    vatNumber: '01037350574', // Partita IVA
    taxCode: 'MSTMCR73L64H282S' // Codice fiscale
  },

  // ========== CONTATTI ==========
  contact: {
    phone: '+39 348 5240803',
    phoneRaw: '+393485240803', // Per link tel:
    email: 'lacascinadellavachina@gmail.com',
    whatsapp: '+393470787959', // Per link WhatsApp
    
    // Orari di disponibilità telefonica
    phoneHours: 'Dalle 8:00 alle 20:00'
  },
  
  // ========== INDIRIZZO ==========
  address: {
    street: 'Località Pescatore nr 3',
    city: 'Poggio Bustone',
    province: 'Rieti',
    postalCode: '02018',
    country: 'Italia',
    
    // Coordinate per la mappa
    coordinates: {
      lat: 42.488457926979315,
      lng: 12.855819076584838
    },
    
    // URL Google Maps embed
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2942.1455631651697!2d12.855819076584838!3d42.488457926979315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132e545619965773%3A0x959c9d1964af84f6!2sBed%20and%20Breakfast%20La%20Cascina%20della%20Vachina!5e0!3m2!1sit!2sit!4v1778748521711!5m2!1sit!2sit'
  },
  
  // ========== COME RAGGIUNGERCI ==========
  directions: {
    byCar: 'Uscita superstrada Piediluco a 10 km, seguire le indicazioni per Poggio Bustone',
    byTrain: 'Stazione di Rieti a 13 km ',
    parking: 'Parcheggio privato gratuito disponibile'
  },
  
  // ========== ORARI CHECK-IN/OUT ==========
  checkIn: {
    from: '10:00',
    to: '12:00',
    note: 'Per arrivi fuori orario, contattaci in anticipo'
  },
  
  checkOut: {
    time: '10:00',
    note: 'Check-out flessibile su richiesta'
  },
  
  // ========== POLITICHE ==========
  policies: {
    cancellation: 'Cancellazione gratuita fino a 3 giorni prima dell\'arrivo',
    pets: {
      allowed: false,
      description: 'Animali domestici non ammessi per garantire il comfort di tutti gli ospiti',
      fee: '10€ al giorno'
    },
    minStay: 1, // Notti minime
    maxGuests: 10 // Ospiti massimi totali
  },
  
  // ========== PRENOTAZIONI ==========
  booking: {
    url: 'https://www.booking.com/hotel/it/la-cascina-della-vachina.it.html?aid=311091&label=la-cascina-della-vachina-GALqNRVG6Wc3UzFeLRE67wS338505876930%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-383043018947%3Alp9214825%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YR10fBTovuitU5KVyXYg8iQ&sid=842f7197c5bd277ca0922c641772550e&dest_id=-125109&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1797614723&srpvid=dd0dc99eb81ef9fd51ae642fb30ab543&type=total&ucfs=1&' // Link alla pagina Booking.com della struttura: il bottone in Contatti compare solo se valorizzato
  },

  // ========== SOCIAL MEDIA ==========
  social: {
    facebook: {
      url: 'https://www.facebook.com/lacascinadellavachina',
      handle: '@lacascinadellavachina'
    },
    instagram: {
      url: 'https://www.instagram.com/la_cascina_della_vachina?igsh=bWVxazI3ZmtlNG54',
      handle: '@la_cascina_della_vachina'
    },
    tripadvisor: {
      url: 'https://www.tripadvisor.it/Hotel_Review-g1997021-d13006960-Reviews-La_Cascina_della_Vachina-Poggio_Bustone_Province_of_Rieti_Lazio.html'
    }
  },
  
  // ========== RECENSIONI ==========
  // Punteggi e frasi si aggiornano a mano (pagina /recensioni). Con score null la card mostra solo il pulsante.
  // Le frasi vanno copiate dalla recensione originale, con autore, piattaforma e data.
  reviews: {
    platforms: [
      { id: 'google', name: 'Google', url: 'https://maps.app.goo.gl/5ZC6puHsu7ti9ysJ6', score: '4,4', scale: 5, count: 53 },
      { id: 'tripadvisor', name: 'Tripadvisor', url: null, score: '4,4', scale: 5, count: 12 }, // url: vedi social.tripadvisor.url
      { id: 'booking', name: 'Booking.com', url: null, score: '8,5', scale: 10, count: 84 } // url: vedi booking.url
    ],
    quotes: [
      { text: 'La pulizia, l\'accoglienza, il luogo silenzioso e la colazione abbondante e genuina.', author: 'Fiorenzo', platform: 'Booking.com', date: 'giugno 2026' },
      { text: 'Persone eccezionali disponibili ad ogni richiesta empatici mille volte oltre le mie aspettative ci torneremo sicuramente consigliandolo a tutti', author: 'Zasso', platform: 'Booking.com', date: 'maggio 2026' },
      { text: 'Titolare gentile e disponibile, stanza pulita e accogliente, colazione varia sia salata che dolce con prodotti di qualità.', author: 'Rubin', platform: 'Booking.com', date: 'giugno 2025' },
      { text: 'Ci siamo trovati benissimo in questo B&B situato in un luogo molto tranquillo tra i campi di girasoli. La stanza e il bagno sono molto spaziosi e puliti, dotati di tutto ciò che serve. La proprietaria è stata gentilissima e molto disponibile. La colazione (servita in giardino con il bel tempo) è davvero abbondante e provvista di tanti prodotti per celiaci, vegani, allergici e intolleranti (cosa molto gradita e non scontata). In poco tempo si raggiungono numerosi e interessanti luoghi. Consigliato!', author: 'MV', platform: 'Tripadvisor', date: 'agosto 2023' },
      { text: 'Qualità prezzo ottimo in tutto..... camere accoglienti ,colazione ottima ricotta e fichi una delizia.... crostata, succhi di frutta, salame e formaggio etc... signora molto gentile e accogliente. Posto tranquillo....', author: 'Pietro Simone D', platform: 'Tripadvisor', date: 'luglio 2023' },
      { text: 'Location tranquilla e curata, anche la stanza era accogliente e pulita', author: 'Milena', platform: 'Booking.com', date: 'agosto 2025' }
    ]
  },

  // ========== SERVIZI OFFERTI ==========
  services: [
    {
      id: 1,
      icon: '🥐',
      title: 'Colazione',
      description: 'La colazione è un buffet genuino di prodotti freschi: dal dolce al salato, caffè e bevande calde, con opzioni per celiaci, intolleranti al lattosio e vegetariani. Nei mesi più caldi potete farla all\'aperto. Vi servite da soli, e per questo vi chiediamo la cortesia di lavare le stoviglie che usate.',
      details: [
        'Prodotti freschi e locali',
        'Caffè e bevande calde',
        'Opzioni per celiaci, intolleranti al lattosio e vegetariani',
        'Possibilità di colazione all\'aperto nei mesi più caldi'
      ]
    },
    {
      id: 2,
      icon: '🅿️',
      title: 'Parcheggio',
      description: 'Parcheggio privato gratuito per tutti gli ospiti',
      details: [
        'Ampio parcheggio interno',
        'Accesso custodito',
        'Posti auto riservati'
      ]
    },
    {
      id: 3,
      icon: '📶',
      title: 'Wi-Fi Gratuito',
      description: 'Connessione internet veloce in tutta la struttura',
      details: [
        'Fibra ottica ad alta velocità',
        'Copertura in tutte le camere',
        'Rete sicura e protetta'
      ]
    },
    {
      id: 4,
      icon: '🌳',
      title: 'Spazi Esterni',
      description: 'Rilassati nei nostri spazi verdi',
      details: [
        'Giardino con zona relax',
        'Area barbecue',
        'Tavoli e sedie da esterno',
        'Giochi per bambini'
      ]
    },
    {
      id: 5,
      icon: '🛎️',
      title: 'I nostri comfort',
      description: 'Per rendere il tuo soggiorno ancora più piacevole',
      details: [
        'Camere climatizzate',
        'Bagno privato in tutte le camere',
        'Finestre panoramiche con vista',
        'Set cortesia di alta qualità',
        'Atmosfera rilassante immersa nella natura',
        'Privacy e tranquillità',
        'Camere per ospiti con disabilità',
      ]
    },
    {
      id: 6,
      icon: 'ℹ️',
      title: 'Info Turistiche',
      description: 'Ti aiutiamo a scoprire il territorio',
      details: [
        'Consigli su itinerari e visite',
        'Mappe e guide turistiche',
        'Prenotazione ristoranti',
        'Informazioni su eventi locali',
        'Attività convenzionate e sconti per attrazioni turistiche',
      ]
    }
  ],
  
  amenities: {
    general: [
      'Wi-Fi gratuito',
      'Parcheggio privato',
      'Colazione inclusa',
      'Giardino',
      'Aria condizionata'
    ],
    room: [
      'Bagno privato',
      'TV',
      'Armadio',
      'Biancheria inclusa'
    ]
  },
  
  // ========== LINGUE PARLATE ==========
  languages: ['Italiano', 'Inglese', 'Spagnolo'],
  
  // ========== ORDINE CATEGORIE GALLERY ==========
  galleryCategories: ['Camere', 'Location', 'Gallery'],
  
  // ========== ATTRAZIONI NELLE VICINANZE ==========
  attractions: [
    {
      id: 1,
      icon: '🏰',
      name: 'Centro Storico',
      distance: '6 km',
      description: 'Borghi medievali e architetture storiche da scoprire'
    },
    {
      id: 2,
      icon: '🍷',
      name: 'Cantine Vinicole',
      distance: '4 km',
      description: 'Degustazioni di vini locali e visite guidate'
    },
    {
      id: 3,
      icon: '⛰️',
      name: 'Sentieri Naturalistici',
      distance: '0 km',
      description: 'Percorsi di trekking e mountain bike nella natura'
    },
    {
      id: 4,
      icon: '🏛️',
      name: 'Musei',
      distance: '13 km',
      description: 'Arte e cultura locale da esplorare'
    },
    {
      id: 5,
      icon: '🏖️',
      name: 'Lago',
      distance: '1 km',
      description: 'Relax e sport acquatici sul lago'
    },
    {
      id: 6,
      icon: '🍝',
      name: 'Ristoranti Tipici',
      distance: '1-5 km',
      description: 'Cucina tradizionale e specialità locali'
    }
  ],
  
  // ========== DISTANZE DA SERVIZI ==========
  distances: [
    { place: 'Centro città', distance: '13 km' },
    { place: 'Stazione ferroviaria', distance: '13 km' },
    { place: 'Aeroporto più vicino', distance: '100 km' },
    { place: 'Supermercato', distance: '2 km' },
    { place: 'Farmacia', distance: '3 km' },
    { place: 'Ospedale', distance: '16 km' }
  ],

  
  //TODO: Rivedere Seo, mi serve indicizazzione per b&B Rieti e poggio bustone
  // ========== SEO & METADATA ==========
  seo: {
    title: 'Cascina della Vachina - B&B nel cuore della campagna',
    description: 'Bed & breakfast immerso nella natura. Camere confortevoli, colazione genuina e accoglienza familiare.',
    keywords: ['b&b', 'bed and breakfast', 'agriturismo', 'natura', 'relax'],
    author: 'Cascina della Vachina',
    image: '/og-image.jpg' // Immagine per Open Graph/social sharing
  },
  
  // ========== LINK UTILI ==========
  links: {
    privacyPolicy: '/privacy-policy',
    termsAndConditions: '/termini-e-condizioni',
    cookiePolicy: '/cookie-policy'
  }
}

// Helper function per formattare l'indirizzo completo
export const getFullAddress = () => {
  const { street, postalCode, city, province } = siteConfig.address
  return `${street}, ${postalCode} ${city} (${province})`
}

// Helper function per la sede legale della società
export const getCompanyAddress = () => {
  const { street, postalCode, city, province } = siteConfig.company
  return `${street}, ${postalCode} ${city} (${province})`
}

// Helper function per ottenere il link tel:
export const getPhoneLink = () => {
  return `tel:${siteConfig.contact.phoneRaw}`
}

// Helper function per ottenere il link mailto:
export const getEmailLink = () => {
  return `mailto:${siteConfig.contact.email}`
}

// Helper function per ottenere il link WhatsApp
export const getWhatsAppLink = (message = '') => {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, '')}${message ? `?text=${encoded}` : ''}`
}

export default siteConfig
