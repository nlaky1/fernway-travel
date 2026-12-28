// Fernway Brand & Site Configuration
// Centralized configuration for all contact info, numbers, and destinations

export const SITE_CONFIG = {
  name: "Fernway",
  tagline: "Travel Freely • Travel Safely • Travel in Style",
  subTagline: "Women Who Wander",
  founder: "Pallavi Vyas",
  founderRole: "Founder & Chief Wanderer",
  
  // Contact Numbers
  phone: {
    raw: "+917999919170",
    display: "+91 79999 19170",
    whatsappNumber: "917999919170",
    defaultMessage: "Hi Fernway, I'd love to know more about your upcoming women-only trips!",
  },
  
  email: {
    general: "hello@fernway.in",
    trips: "trips@fernway.in",
    founder: "pallavi@fernway.in",
  },
  
  domain: {
    production: "https://www.fernway.in",
    vercel: "https://fernway-site-red.vercel.app",
  },
  
  social: {
    instagram: "https://instagram.com/fernway.in",
    instagramHandle: "@fernway.in",
  },

  // Registration payment step. Put Pallavi's real UPI QR in /public/brand/ and set its
  // path here (e.g. "/brand/upi_qr.png"); while null, /register shows a DEMO QR placeholder.
  payment: {
    upiQrImage: "/brand/upi_qr.png" as string | null,
    upiId: "pal9170@axisbank",
  },

  // Google OAuth *Web client ID* (public, not a secret) for "Continue with Google" on /register.
  // Created in Google Cloud under fernwayindia@gmail.com. While null, the Google button is hidden.
  googleClientId: "1089207728157-gif85ec0vbfojs3dcfd50kiu5g4j043h.apps.googleusercontent.com" as string | null,

  cohortLimits: {
    min: 8,
    max: 20,
  },
};

export const getWhatsAppLink = (customMessage?: string) => {
  const message = customMessage || SITE_CONFIG.phone.defaultMessage;
  return `https://wa.me/${SITE_CONFIG.phone.whatsappNumber}?text=${encodeURIComponent(message)}`;
};
