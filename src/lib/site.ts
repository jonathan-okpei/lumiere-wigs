export const SITE = {
  brand: "Lumière",
  tagline: "Luxury Hair, Reimagined",
  whatsapp: "2348012345678", // hypothetical Nigerian number
  whatsappDisplay: "+234 801 234 5678",
  email: "hello@lumiere-hair.com",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  pinterest: "https://pinterest.com",
};

export const waLink = (msg = "Hi Lumière, I'd love to learn more about your wigs.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
