// Single place to edit all clinic details. Replace PLACEHOLDER values before launch.
export const site = {
  name: "Madina Health & Wellness Centre",
  url: "https://madinahealtheducation.com",
  // TODO(client): real WhatsApp number in international format, digits only (e.g. 919876543210)
  whatsapp: "910000000000",
  phoneDisplay: "+91 00000 00000", // TODO(client)
  email: "info@madinahealtheducation.com", // TODO(client): confirm
  hours: "Mon – Sat · 10:00 AM – 7:00 PM", // TODO(client): confirm
  address: ["No.21, Muhammed Hussain Khan Lane,", "Dr. Besant Road, Royapettah,", "Chennai – 600 014"],
  mapQuery: "Muhammed Hussain Khan Lane, Dr. Besant Road, Royapettah, Chennai 600014",
  instagram: "https://www.instagram.com/", // TODO(client): replace with the clinic profile URL
  youtube: "https://www.youtube.com/", // TODO(client): replace with the clinic channel URL
};

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const stats = [
  { value: 5000, suffix: "+", label: "Happy Clients" },
  { value: 4.8, suffix: "★", label: "Google Rating", decimals: 1 },
  { value: 12, suffix: "", label: "Years Experience" },
  { value: 5, suffix: "k+", label: "Social Followers" },
];

export const conditions = [
  ["Metabolic Syndrome & Fatty Liver", "Liver health restoration"],
  ["Anaemia", "Iron & B12 deficiency"],
  ["High Cholesterol", "Lipid management"],
  ["Skin Allergies", "Gentle, root-cause care"],
  ["Vitamin D Deficiency", "Nutrition & lifestyle correction"],
  ["Arthritis & Rheumatism", "Joint pain relief"],
  ["Gastritis & Ulcer", "Digestive healing"],
  ["PCOS", "Hormonal balance"],
  ["Thyroid Disorders", "Diet & lifestyle support"],
  ["Low Immunity", "Build natural resilience"],
  ["Anxiety Disorder", "Mind & body balance"],
  ["Mood & Behavioural Disorders", "Counselling & therapy"],
];

export const services = [
  { icon: "salad", title: "Personalised Diet Plans", text: "One-on-one clinical nutrition designed around your body, medical history and daily routine." },
  { icon: "leaf", title: "Lifestyle Therapy", text: "Sleep, stress, movement and habit coaching that treats the root cause, not just symptoms." },
  { icon: "hands", title: "Acupressure Therapy", text: "Meridian-based pressure point treatment for pain, stress and metabolic concerns." },
  { icon: "cupping", title: "Hijama (Cupping)", text: "Traditional Prophetic wet & dry cupping with strict hygiene and careful patient management." },
];

export const steps = [
  ["Book Consultation", "Schedule a 1-on-1 online session with our therapist at your convenience."],
  ["Health Assessment", "Thorough analysis of your medical history, diet, and lifestyle patterns."],
  ["Personalised Plan", "Receive a custom diet, lifestyle & medicine plan tailored to your body."],
  ["Track & Progress", "Regular follow-ups, progress charts, and ongoing support."],
];

export const courses = [
  {
    title: "Thibb & Acupressure Course",
    text: "Learn the concepts of Thibb (Prophetic Medicine), healing Thibb foods, along with the science and art of acupressure — meridian theory, point location, and treatment protocols for pain, stress, and metabolic disorders.",
    tags: ["Thibb", "Acupressure", "Meridian Theory", "Protocols"],
  },
  {
    title: "Diet & Lifestyle Therapy Course",
    text: "A course in clinical nutrition covering therapeutic diet planning, disease management through food, supplement science, and counselling techniques for real-world patient care.",
    tags: ["Diet Planning", "Lifestyle Therapy", "Counselling"],
  },
  {
    title: "Hijama (Cupping Therapy) Workshop",
    text: "A comprehensive workshop on the traditional Islamic healing practice of Hijama. Learn wet cupping, dry cupping, protocols, hygiene, and patient management.",
    tags: ["Wet Cupping", "Dry Cupping", "Protocols", "Hygiene"],
  },
];

export const founderPoints = [
  "Certified Acupuncturist (M.Acu)",
  "Cupping Therapy – Hijama Practitioner",
  "Dietitian & Nutritionist",
  "Counselling Therapist",
  "Trained hundreds of practitioners",
  "Online & offline consultations",
];

export const credentials = [
  ["Master Diploma in Acupuncture", "BSS Certified Practitioner"],
  ["Diploma in Nutrition & Dietetics", "SYPA · IICPR"],
  ["Diploma in Counselling Psychology", "SYPA · IICPR"],
  ["Approved & Recognised (Reg. No: 72/2016)", "Traditional Hijama Acupuncture Acupressure Hakeem Allied Association (THAAHAA)"],
];

// TODO(client): replace with real, permission-approved testimonials
export const testimonials = [
  { name: "Client name", place: "Chennai", text: "Placeholder — replace with a genuine client review before launch." },
  { name: "Client name", place: "Online client", text: "Placeholder — replace with a genuine client review before launch." },
  { name: "Client name", place: "Dubai", text: "Placeholder — replace with a genuine client review before launch." },
];

export const faqs = [
  ["Do you offer online consultations?", "Yes. Consultations are available online (anywhere in India and abroad) as well as in person at our Royapettah, Chennai centre."],
  ["What happens in the first session?", "We review your medical history, reports, diet and lifestyle, then build a personalised plan and schedule your follow-ups."],
  ["Is Hijama safe?", "Hijama is performed by trained practitioners using single-use sterile equipment and strict hygiene protocols. We assess suitability before every session."],
  ["Who can join the courses?", "Anyone who wants to care for themselves and their family at home — no medical background is required for the Home Therapist programmes."],
  ["Will I get a certificate?", "Please enquire on WhatsApp for current course duration, schedule, fees and certification details."],
];
