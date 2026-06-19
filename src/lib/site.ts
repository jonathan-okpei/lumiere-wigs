export const SITE = {
  brand: "Lumière",
  tagline: "Luxury Hair, Reimagined",
  whatsapp: "15551234567", // placeholder — replace with your number
  whatsappDisplay: "+1 (555) 123-4567",
  email: "hello@lumiere-hair.com",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  pinterest: "https://pinterest.com",
};

export const waLink = (msg = "Hi Lumière, I'd love to learn more about your wigs.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
