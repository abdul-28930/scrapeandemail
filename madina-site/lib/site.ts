// Single place to edit clinic details. Replace PLACEHOLDER values before launch.
// All visible copy (English / Tamil / Urdu) lives in lib/i18n.ts.
export const site = {
  name: "Madina Health & Wellness Centre",
  url: "https://madinahealtheducation.com",
  // TODO(client): real WhatsApp number in international format, digits only (e.g. 919876543210)
  whatsapp: "910000000000",
  phone: "+910000000000", // TODO(client): real number for tel: links (click-to-call)
  phoneDisplay: "+91 00000 00000", // TODO(client)
  email: "info@madinahealtheducation.com", // TODO(client): confirm
  address: ["No.21, Muhammed Hussain Khan Lane,", "Dr. Besant Road, Royapettah,", "Chennai – 600 014"],
  mapQuery: "Muhammed Hussain Khan Lane, Dr. Besant Road, Royapettah, Chennai 600014",
  instagram: "https://www.instagram.com/", // TODO(client): replace with the clinic profile URL
  youtube: "https://www.youtube.com/", // TODO(client): replace with the clinic channel URL
};

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const stats = [
  { value: 5000, suffix: "+" },
  { value: 4.8, suffix: "★", decimals: 1 },
  { value: 12, suffix: "" },
  { value: 5, suffix: "k+" },
];

export const serviceIcons = ["salad", "leaf", "hands", "cupping"] as const;
export const courseIcons = ["leaf", "salad", "cupping"] as const;
