import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "nav": { "inicio": "Home", "paquetes": "Packages", "nosotros": "About Us", "contacto": "Contact", "reservar": "Book Now" },
      "hero": {
        "tag": "Travel Boutique Agency",
        "title1": "Travel",
        "title2": "Without Limits.",
        "desc1": "At",
        "desc2": "we design signature itineraries for those seeking the true essence of the Caribbean.",
        "btn": "Explore Packages"
      },
      "nosotros": {
        "tag": "Our Philosophy",
        "title": "More than an agency,",
        "subtitle": "we are your guides.",
        "desc": "Tropika was born to break the mold of conventional tourism. We don't just sell hotel rooms; we curate experiences that connect you with local culture.",
        "feat1": "Local Destination Experts",
        "feat2": "24/7 VIP Support"
      },
      "paquetes_sec": { "title": "Exclusive", "subtitle": "Collections", "btn": "View Full Itinerary" },
      "p1": { "tag": "Popular", "titulo": "Sun & Breeze", "sub": "Total Relax in Punta Cana", "desc": "5★ All-inclusive resorts with the exclusive Tropika mini-itinerary.", "feat": ["All Inclusive", "VIP Transfers", "5★ Resort"] },
      "p2": { "tag": "Adventure", "titulo": "Roots & Beaches", "sub": "The Heart of DR", "desc": "A multi-channel journey connecting Santo Domingo's history with Samana's peace.", "feat": ["History Tour", "Saona Island", "Samaná"] },
      "p3": { "tag": "Luxury", "titulo": "TropiLuxury", "sub": "Riviera Maya & Cancun", "desc": "Premium experience designed for honeymoons and special trips.", "feat": ["Romantic Dinner", "Private Spa", "Concierge"] },
      "p4": { "tag": "Exclusive", "titulo": "Hidden Paradise", "sub": "Secret Samana", "desc": "Discover waterfalls and pristine beaches off the common tourist radar.", "feat": ["Boutique Hotels", "Hiking", "Cayo Levantado"] },
      "bento": {
        "trust": "Trust",
        "tag": "Tropika Excellence",
        "desc1": "Redefining the",
        "desc2": "luxury standard",
        "desc3": "in the Caribbean.",
        "b1_tag": "01 / Own Style", "b1_title": "Boutique Curation.", "b1_desc": "We don't work with mass chains. We select properties with local architecture, conscious design, and service that feels like home.",
        "b2_tag": "02 / Activities", "b2_title": "Signature Moments.", "b2_btn": "View Experiences",
        "b3_title": "Invisible Logistics.", "b3_desc": "VIP transfers and private 24/7 support without complications.",
        "b4_travelers": "+500 Travelers", "b4_trust": "Have trusted our vision"
      },
      "footer": {
        "desc": "We design trips that transcend the conventional. Experts in the Dominican and Mexican Caribbean.",
        "contact": "Contact", "social": "Social", "privacy": "Privacy", "terms": "Terms"
      }
    }
  },
  es: {
    translation: {
      "nav": { "inicio": "Inicio", "paquetes": "Paquetes", "nosotros": "Nosotros", "contacto": "Contacto", "reservar": "Reservar" },
      "hero": {
        "tag": "Travel Boutique Agency",
        "title1": "Viaja",
        "title2": "Sin Límites.",
        "desc1": "En",
        "desc2": "diseñamos itinerarios de autor para quienes buscan la verdadera esencia del Caribe.",
        "btn": "Explorar Paquetes"
      },
      "nosotros": {
        "tag": "Nuestra Filosofía",
        "title": "Más que una agencia,",
        "subtitle": "somos tus guías.",
        "desc": "Tropika nace para romper el molde del turismo convencional. No vendemos simples habitaciones de hotel; curamos experiencias que te conectan con la cultura local.",
        "feat1": "Expertos en Destinos Locales",
        "feat2": "Soporte 24/7 VIP"
      },
      "paquetes_sec": { "title": "Colecciones", "subtitle": "Exclusivas", "btn": "Ver Itinerario Completo" },
      "p1": { "tag": "Popular", "titulo": "Sol y Brisa", "sub": "Relax Total en Punta Cana", "desc": "Resorts 5★ con todo incluido y el exclusivo mini itinerario Tropika.", "feat": ["Todo Incluido", "Traslados VIP", "Resort 5★"] },
      "p2": { "tag": "Aventura", "titulo": "Raíces y Playas", "sub": "El Corazón de Dominicana", "desc": "Un viaje multicanal que conecta la historia de Sto. Dgo con la paz de Samaná.", "feat": ["Tour Histórico", "Isla Saona", "Samaná"] },
      "p3": { "tag": "Lujo", "titulo": "TropiLuxury", "sub": "Riviera Maya & Cancún", "desc": "Experiencia premium diseñada para lunas de miel y viajes especiales.", "feat": ["Cena Romántica", "Spa Privado", "Concierge"] },
      "p4": { "tag": "Exclusivo", "titulo": "Paraíso Oculto", "sub": "Samaná Secreto", "desc": "Descubre cascadas y playas vírgenes fuera del radar turístico común.", "feat": ["Hoteles Boutique", "Senderismo", "Cayo Levantado"] },
      "bento": {
        "trust": "Confianza",
        "tag": "Excelencia Tropika",
        "desc1": "Redefiniendo el",
        "desc2": "estándar del lujo",
        "desc3": "en el Caribe.",
        "b1_tag": "01 / Estilo Propio", "b1_title": "Curaduría Boutique.", "b1_desc": "No trabajamos con hoteles de cadena masiva. Seleccionamos propiedades con arquitectura local, diseño consciente y un servicio que se siente como estar en casa.",
        "b2_tag": "02 / Actividades", "b2_title": "Momentos de Autor.", "b2_btn": "Ver Experiencias",
        "b3_title": "Logística Invisible.", "b3_desc": "Traslados VIP y soporte privado 24/7 sin complicaciones.",
        "b4_travelers": "+500 Viajeros", "b4_trust": "Han confiado en nuestra visión"
      },
      "footer": {
        "desc": "Diseñamos viajes que trascienden lo convencional. Expertos en el Caribe Dominicano y Mexicano.",
        "contact": "Contacto", "social": "Social", "privacy": "Privacidad", "terms": "Términos"
      }
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: "es",
  interpolation: { escapeValue: false }
});

export default i18n;