// All visible copy in English, Tamil and Urdu. Tamil/Urdu are first-draft translations:
// have a native speaker review them before launch. Brand names, address and registration stay in English.
export type Lang = "en" | "ta" | "ur";
export const langs: Lang[] = ["en", "ta", "ur"];
export const langPath: Record<Lang, string> = { en: "/", ta: "/ta", ur: "/ur" };
export const langLabel: Record<Lang, string> = { en: "EN", ta: "தமிழ்", ur: "اردو" };
export const dirOf = (l: Lang) => (l === "ur" ? "rtl" : "ltr");
export const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");

const en = {
  meta: {
    title: "Madina Health & Wellness Centre | Diet, Hijama & Acupressure in Chennai",
    description: "One-on-one personalised diet plans, lifestyle therapy, acupressure and Hijama (cupping) in Chennai & online — plus Thibb, acupressure and Hijama courses. 12+ years, 5000+ happy clients.",
    locale: "en_IN",
  },
  nav: { conditions: "Conditions", services: "Services", courses: "Courses", about: "About", faq: "FAQ", contact: "Contact", book: "Book Consultation", menu: "Toggle menu", language: "Language", call: "Call us" },
  hero: {
    l1: "Your health is in", good: "good", hands: "hands",
    sub: "One-on-one personalised diet plans, lifestyle therapy, acupressure & cupping (Hijama) — to improve your health and heal modern-day diseases, naturally.",
    cta1: "Become a client", cta2: "Explore courses",
    chat: "Chat with us on WhatsApp and get a free first-call guidance.", chatBtn: "Message us",
  },
  stats: ["Happy Clients", "Google Rating", "Years Experience", "Social Followers"],
  marquee: "✦ Personalised Diet Plans ✦ Hijama (Cupping) ✦ Acupressure ✦ Lifestyle Therapy ✦ Thibb Courses ✦ Online & In-Clinic ✦ PCOS · Thyroid · Fatty Liver ✦ ",
  conditions: {
    eyebrow: "What we help with", title1: "Conditions we", title2: "care for",
    sub: "From metabolic disorders to chronic pain — our holistic therapies are designed to support you naturally and sustainably.",
    items: [
      ["Metabolic Syndrome & Fatty Liver", "Liver health restoration"], ["Anaemia", "Iron & B12 deficiency"], ["High Cholesterol", "Lipid management"],
      ["Skin Allergies", "Gentle, root-cause care"], ["Vitamin D Deficiency", "Nutrition & lifestyle correction"], ["Arthritis & Rheumatism", "Joint pain relief"],
      ["Gastritis & Ulcer", "Digestive healing"], ["PCOS", "Hormonal balance"], ["Thyroid Disorders", "Diet & lifestyle support"],
      ["Low Immunity", "Build natural resilience"], ["Anxiety Disorder", "Mind & body balance"], ["Mood & Behavioural Disorders", "Counselling & therapy"],
    ],
    featureText: "Personalised nutrition and lifestyle plans to restore liver health and balance your metabolism.",
    ctaTitle: "Not sure what applies to you?", ctaBtn: "Ask us on WhatsApp",
  },
  services: {
    eyebrow: "Our services", title: "Traditional healing and an individual approach to each client",
    a: { small: "What we offer", title: "Personalised diet & lifestyle therapy", text: "One-on-one clinical nutrition and habit coaching designed around your body, history and routine — treating the root cause, not just symptoms.", btn: "Book a diet consult" },
    b: { title: "Choose your therapy", note: "Acupressure and Hijama sessions are performed by trained practitioners with strict hygiene.", btn: "See availability", tap: "Tap to enquire" },
    items: [
      { title: "Personalised Diet Plans", text: "One-on-one clinical nutrition designed around your body, medical history and daily routine." },
      { title: "Lifestyle Therapy", text: "Sleep, stress, movement and habit coaching that treats the root cause, not just symptoms." },
      { title: "Acupressure Therapy", text: "Meridian-based pressure point treatment for pain, stress and metabolic concerns." },
      { title: "Hijama (Cupping)", text: "Traditional Prophetic wet & dry cupping with strict hygiene and careful patient management." },
    ],
  },
  journey: {
    eyebrow: "Our process", title1: "Your care journey,", title2: "at a glance", sub: "From the first message to your follow-ups — here is how we look after you.",
    flower: { belief: "Our belief", title: "Wellness begins at home", btn: "Meet the founder" },
    media: { title: "Natural healing, planned around you", text: "One-on-one diet plans, lifestyle therapy, acupressure and Hijama — guided by a practitioner with 12+ years of experience.", small: "Online & in-clinic · Chennai", book: "Book consultation", courses: "View courses" },
    chart: { title: "Track your progress", tag: "Illustrative", text: "Regular follow-ups and progress charts keep you on track." },
    book: { title: "Book a session" },
    steps: { title: "How we work", items: [
      ["Book Consultation", "Schedule a 1-on-1 online session with our therapist at your convenience."],
      ["Health Assessment", "Thorough analysis of your medical history, diet, and lifestyle patterns."],
      ["Personalised Plan", "Receive a custom diet, lifestyle & medicine plan tailored to your body."],
      ["Track & Progress", "Regular follow-ups, progress charts, and ongoing support."],
    ] },
    pills: { clients: "Happy clients", rating: "Google rating" },
  },
  courses: {
    eyebrow: "Education & training", title1: "Learn to care for your family,", title2: "at home",
    sub: "Gain skills in Thibb, cupping therapy and clinical nutrition from an experienced practitioner.",
    badge: "Home Therapist Programme", enquire: "Enquire now",
    items: [
      { title: "Thibb & Acupressure Course", text: "Learn the concepts of Thibb (Prophetic Medicine), healing Thibb foods, along with the science and art of acupressure — meridian theory, point location, and treatment protocols for pain, stress, and metabolic disorders.", tags: ["Thibb", "Acupressure", "Meridian Theory", "Protocols"] },
      { title: "Diet & Lifestyle Therapy Course", text: "A course in clinical nutrition covering therapeutic diet planning, disease management through food, supplement science, and counselling techniques for real-world patient care.", tags: ["Diet Planning", "Lifestyle Therapy", "Counselling"] },
      { title: "Hijama (Cupping Therapy) Workshop", text: "A comprehensive workshop on the traditional Islamic healing practice of Hijama. Learn wet cupping, dry cupping, protocols, hygiene, and patient management.", tags: ["Wet Cupping", "Dry Cupping", "Protocols", "Hygiene"] },
    ],
    join: { title: "Who can join?", points: ["Anyone who wants to care for their family at home", "Learn practical, hands-on protocols", "Taught by a practitioner with 12+ years of experience"], btn: "Ask for dates & fees" },
    pills: { trained: "Practitioners trained", trainedVal: "Hundreds", offered: "Programmes offered", offeredVal: "3 courses" },
  },
  about: {
    eyebrow: "About us", title1: "Wellness begins", title2: "at home",
    storyTitle: "Holistic, personalised care rooted in natural healing",
    p1: "At Madina Health & Wellness Centre we combine modern dietetics, lifestyle therapy, Thibb, acupressure and cupping to address the root cause of illness — not just symptoms.",
    p2a: "We teach time-tested practices of Thibb, Acupressure and Aromatherapy so everyday people can step into the role of a ", p2b: "“home therapist”", p2c: " — caring for themselves and their loved ones, and addressing minor ailments before they escalate.",
    founder: { label: "Founder", name: "Syed Abdul Ahad", text: "With over 12 years of hands-on clinical experience, he combines evidence-based modern dietetics with traditional Islamic healing practices — treating patients across India & abroad and training hundreds of practitioners.", btn: "Book with him", photoAlt: "Photo of Syed Abdul Ahad (to be added)" },
    practises: "What he practises",
    points: ["Certified Acupuncturist (M.Acu)", "Cupping Therapy – Hijama Practitioner", "Dietitian & Nutritionist", "Counselling Therapist", "Trained hundreds of practitioners", "Online & offline consultations"],
    pills: { exp: "Clinical experience", expVal: "12+ years", trained: "Trained", trainedVal: "Hundreds" },
    quote: "“Compassionate, holistic care — always just a touch or a breath away.”", visit: "Visit the clinic",
  },
  credentials: {
    eyebrow: "Credentials", title: "Certified & recognised",
    regTitle: "Approved & Recognised", regNo: "Reg. No: 72/2016", regOrg: "Traditional Hijama Acupuncture Acupressure Hakeem Allied Association (THAAHAA)",
    items: [["Master Diploma in Acupuncture", "BSS Certified Practitioner"], ["Diploma in Nutrition & Dietetics", "SYPA · IICPR"], ["Diploma in Counselling Psychology", "SYPA · IICPR"]],
  },
  testimonials: {
    eyebrow: "Kind words", title: "Stories from our clients",
    items: [
      { name: "Client name", place: "Chennai", text: "Placeholder — replace with a genuine client review before launch." },
      { name: "Client name", place: "Online client", text: "Placeholder — replace with a genuine client review before launch." },
      { name: "Client name", place: "Dubai", text: "Placeholder — replace with a genuine client review before launch." },
    ],
    rating: "Google rating", ratingNote: "Rated by 5000+ happy clients", shareTitle: "Been treated by us?", shareBtn: "Share your experience",
  },
  faq: {
    eyebrow: "Questions", title: "Frequently asked",
    items: [
      ["Do you offer online consultations?", "Yes. Consultations are available online (anywhere in India and abroad) as well as in person at our Royapettah, Chennai centre."],
      ["What happens in the first session?", "We review your medical history, reports, diet and lifestyle, then build a personalised plan and schedule your follow-ups."],
      ["Is Hijama safe?", "Hijama is performed by trained practitioners using single-use sterile equipment and strict hygiene protocols. We assess suitability before every session."],
      ["Who can join the courses?", "Anyone who wants to care for themselves and their family at home — no medical background is required for the Home Therapist programmes."],
      ["Will I get a certificate?", "Please enquire on WhatsApp for current course duration, schedule, fees and certification details."],
    ],
  },
  contact: {
    eyebrow: "Visit or message us", title: "Begin your healing journey", address: "Address", hours: "Hours", hoursVal: "Mon – Sat · 10:00 AM – 7:00 PM", phone: "Phone", mapTitle: "Map to Madina Health & Wellness Centre", call: "Call now",
    form: { title: "Send an enquiry", name: "Your name", interest: "I'm interested in", brief: "Tell us briefly (optional)", btn: "Continue on WhatsApp",
      options: ["Diet consultation", "Acupressure therapy", "Hijama (cupping)", "Thibb & Acupressure course", "Diet & Lifestyle Therapy course", "Hijama workshop", "Something else"] },
  },
  footer: { recognised: "Approved & recognised · Reg. No: 72/2016 · THAAHAA", disclaimer: "Information on this site is educational and is not a substitute for professional medical advice, diagnosis or emergency care. Consult your doctor before changing medication.", rights: "All rights reserved." },
  wa: {
    book: "Assalamu alaikum, I would like to book a consultation.",
    bookWith: "Assalamu alaikum, I would like to book a consultation with Syed Abdul Ahad.",
    course: "Assalamu alaikum, I'd like to enquire about the \"{x}\".",
    allCourses: "Assalamu alaikum, please share details of all your courses (duration, fees, schedule).",
    service: "Assalamu alaikum, I would like to book: {x}.",
    learn: "Assalamu alaikum, I would like to know more about {x}.",
    ask: "Assalamu alaikum, I'd like some guidance about my health concern.",
    share: "Assalamu alaikum, I'd like to share my experience with the clinic.",
    hello: "Assalamu alaikum",
    form: "Assalamu alaikum, I'm {name}. I'd like to enquire about: {topic}.",
  },
};
export type Dict = typeof en;

const ta: Dict = {
  meta: {
    title: "மதீனா ஹெல்த் & வெல்னஸ் சென்டர் | சென்னையில் உணவு, ஹிஜாமா & அக்குபிரஷர்",
    description: "தனிப்பட்ட உணவுத் திட்டங்கள், வாழ்வியல் சிகிச்சை, அக்குபிரஷர் மற்றும் ஹிஜாமா (கப்பிங்) — சென்னையிலும் ஆன்லைனிலும். திப், அக்குபிரஷர், ஹிஜாமா படிப்புகள். 12+ ஆண்டு அனுபவம், 5000+ மகிழ்ச்சியான வாடிக்கையாளர்கள்.",
    locale: "ta_IN",
  },
  nav: { conditions: "நோய்கள்", services: "சேவைகள்", courses: "படிப்புகள்", about: "எங்களைப் பற்றி", faq: "கேள்விகள்", contact: "தொடர்புக்கு", book: "ஆலோசனை பெறுங்கள்", menu: "மெனுவை மாற்று", language: "மொழி", call: "அழைக்கவும்" },
  hero: {
    l1: "உங்கள் ஆரோக்கியம்", good: "நல்ல", hands: "கைகளில்",
    sub: "தனிப்பட்ட உணவுத் திட்டங்கள், வாழ்வியல் சிகிச்சை, அக்குபிரஷர் மற்றும் ஹிஜாமா (கப்பிங்) சிகிச்சை மூலம் இன்றைய கால நோய்களிலிருந்து இயற்கையாக நலம் பெற உதவுகிறோம்.",
    cta1: "வாடிக்கையாளராகுங்கள்", cta2: "படிப்புகளைப் பாருங்கள்",
    chat: "வாட்ஸ்அப்பில் பேசுங்கள்; முதல் அழைப்பில் இலவச வழிகாட்டுதல் பெறுங்கள்.", chatBtn: "செய்தி அனுப்புங்கள்",
  },
  stats: ["மகிழ்ச்சியான வாடிக்கையாளர்கள்", "கூகுள் மதிப்பீடு", "ஆண்டு அனுபவம்", "சமூக வலைதள பின்தொடர்பவர்கள்"],
  marquee: "✦ தனிப்பட்ட உணவுத் திட்டம் ✦ ஹிஜாமா (கப்பிங்) ✦ அக்குபிரஷர் ✦ வாழ்வியல் சிகிச்சை ✦ திப் படிப்புகள் ✦ ஆன்லைன் & நேரடி ஆலோசனை ✦ PCOS · தைராய்டு · கொழுப்பு கல்லீரல் ✦ ",
  conditions: {
    eyebrow: "நாங்கள் உதவும் பிரச்சனைகள்", title1: "நாங்கள் கவனிக்கும்", title2: "பிரச்சனைகள்",
    sub: "வளர்சிதை மாற்றக் கோளாறுகள் முதல் நாள்பட்ட வலி வரை — இயற்கையாகவும் நீடித்த முறையிலும் உங்களுக்கு துணை நிற்கும் முழுமையான சிகிச்சைகள்.",
    items: [
      ["வளர்சிதை மாற்ற நோய் & கொழுப்பு கல்லீரல்", "கல்லீரல் ஆரோக்கிய மீட்பு"], ["இரத்தசோகை", "இரும்பு & B12 குறைபாடு"], ["அதிக கொலஸ்ட்ரால்", "கொழுப்பு மேலாண்மை"],
      ["தோல் ஒவ்வாமை", "மென்மையான, மூல காரண பராமரிப்பு"], ["வைட்டமின் D குறைபாடு", "ஊட்டச்சத்து & வாழ்க்கைமுறை சீரமைப்பு"], ["மூட்டுவலி & வாத நோய்", "மூட்டு வலி நிவாரணம்"],
      ["இரைப்பை அழற்சி & புண்", "செரிமான நலம்"], ["PCOS", "ஹார்மோன் சமநிலை"], ["தைராய்டு பிரச்சனைகள்", "உணவு & வாழ்க்கைமுறை ஆதரவு"],
      ["குறைந்த நோய் எதிர்ப்பு சக்தி", "இயற்கை எதிர்ப்பு சக்தியை வளர்த்தல்"], ["மனப்பதற்றக் கோளாறு", "மனம் & உடல் சமநிலை"], ["மனநிலை & நடத்தை கோளாறுகள்", "ஆலோசனை & சிகிச்சை"],
    ],
    featureText: "கல்லீரல் ஆரோக்கியத்தை மீட்டு, வளர்சிதை மாற்றத்தை சமநிலைப்படுத்தும் தனிப்பட்ட ஊட்டச்சத்து மற்றும் வாழ்வியல் திட்டங்கள்.",
    ctaTitle: "உங்களுக்கு எது பொருந்தும் என்று தெரியவில்லையா?", ctaBtn: "வாட்ஸ்அப்பில் கேளுங்கள்",
  },
  services: {
    eyebrow: "எங்கள் சேவைகள்", title: "பாரம்பரிய மருத்துவமும் ஒவ்வொருவருக்கும் ஏற்ற அணுகுமுறையும்",
    a: { small: "நாங்கள் வழங்குவது", title: "தனிப்பட்ட உணவு & வாழ்வியல் சிகிச்சை", text: "உங்கள் உடல், மருத்துவ வரலாறு, அன்றாட வாழ்க்கைக்கு ஏற்ப வடிவமைக்கப்படும் மருத்துவ ஊட்டச்சத்து மற்றும் பழக்கவழக்க வழிகாட்டுதல் — அறிகுறிகளை மட்டுமல்ல, மூல காரணத்தை நோக்கி.", btn: "உணவு ஆலோசனை பதிவு செய்யுங்கள்" },
    b: { title: "உங்கள் சிகிச்சையைத் தேர்ந்தெடுங்கள்", note: "அக்குபிரஷர் மற்றும் ஹிஜாமா அமர்வுகள் பயிற்சி பெற்றவர்களால், கடுமையான சுகாதார நெறிமுறைகளுடன் நடத்தப்படுகின்றன.", btn: "நேரங்களைப் பாருங்கள்", tap: "தொட்டு விசாரிக்கவும்" },
    items: [
      { title: "தனிப்பட்ட உணவுத் திட்டம்", text: "உங்கள் உடல், மருத்துவ வரலாறு, அன்றாட வாழ்க்கைக்கு ஏற்ப வடிவமைக்கப்படும் ஒருவருக்கு ஒருவர் மருத்துவ ஊட்டச்சத்து." },
      { title: "வாழ்வியல் சிகிச்சை", text: "தூக்கம், மன அழுத்தம், உடற்பயிற்சி, பழக்கவழக்க வழிகாட்டுதல் — மூல காரணத்தை நோக்கிய அணுகுமுறை." },
      { title: "அக்குபிரஷர் சிகிச்சை", text: "வலி, மன அழுத்தம், வளர்சிதை மாற்றப் பிரச்சனைகளுக்கான மெரிடியன் அடிப்படையிலான அழுத்தப்புள்ளி சிகிச்சை." },
      { title: "ஹிஜாமா (கப்பிங்)", text: "கடுமையான சுகாதாரத்துடனும் கவனமான நோயாளி பராமரிப்புடனும் நபிவழி ஈரமான & உலர் கப்பிங்." },
    ],
  },
  journey: {
    eyebrow: "எங்கள் செயல்முறை", title1: "உங்கள் சிகிச்சைப் பயணம்,", title2: "ஒரே பார்வையில்", sub: "முதல் செய்தி முதல் தொடர் கண்காணிப்பு வரை — நாங்கள் உங்களை எப்படிக் கவனிக்கிறோம் என்பது இங்கே.",
    flower: { belief: "எங்கள் நம்பிக்கை", title: "ஆரோக்கியம் வீட்டிலிருந்தே தொடங்குகிறது", btn: "நிறுவனரைச் சந்திக்கவும்" },
    media: { title: "இயற்கை சிகிச்சை, உங்களுக்காகத் திட்டமிடப்பட்டது", text: "தனிப்பட்ட உணவுத் திட்டம், வாழ்வியல் சிகிச்சை, அக்குபிரஷர், ஹிஜாமா — 12+ ஆண்டு அனுபவமுள்ள நிபுணரின் வழிகாட்டுதலுடன்.", small: "ஆன்லைன் & நேரடி · சென்னை", book: "ஆலோசனை பதிவு", courses: "படிப்புகளைப் பாருங்கள்" },
    chart: { title: "உங்கள் முன்னேற்றத்தைக் கண்காணியுங்கள்", tag: "எடுத்துக்காட்டு", text: "தொடர் பின்தொடர்தலும் முன்னேற்ற அட்டவணையும் உங்களை சரியான பாதையில் வைத்திருக்கும்." },
    book: { title: "அமர்வு பதிவு செய்யுங்கள்" },
    steps: { title: "நாங்கள் செயல்படும் விதம்", items: [
      ["ஆலோசனை பதிவு", "உங்களுக்கு வசதியான நேரத்தில் எங்கள் சிகிச்சையாளருடன் ஆன்லைன் ஆலோசனை."],
      ["ஆரோக்கிய மதிப்பீடு", "உங்கள் மருத்துவ வரலாறு, உணவு, வாழ்க்கைமுறை குறித்த முழுமையான ஆய்வு."],
      ["தனிப்பட்ட திட்டம்", "உங்கள் உடலுக்கு ஏற்ற உணவு, வாழ்வியல் & மருந்துத் திட்டம்."],
      ["கண்காணிப்பு & முன்னேற்றம்", "தொடர் பின்தொடர்தல், முன்னேற்ற அட்டவணை, தொடர்ந்த ஆதரவு."],
    ] },
    pills: { clients: "மகிழ்ச்சியான வாடிக்கையாளர்கள்", rating: "கூகுள் மதிப்பீடு" },
  },
  courses: {
    eyebrow: "கல்வி & பயிற்சி", title1: "உங்கள் குடும்பத்தைப் பராமரிக்கக் கற்றுக்கொள்ளுங்கள்,", title2: "வீட்டிலேயே",
    sub: "அனுபவமிக்க நிபுணரிடமிருந்து திப், கப்பிங் சிகிச்சை, மருத்துவ ஊட்டச்சத்து திறன்களைப் பெறுங்கள்.",
    badge: "ஹோம் தெரபிஸ்ட் திட்டம்", enquire: "விசாரிக்கவும்",
    items: [
      { title: "திப் & அக்குபிரஷர் படிப்பு", text: "திப் (நபிவழி மருத்துவம்) கருத்துகள், குணமளிக்கும் திப் உணவுகள், மேலும் அக்குபிரஷரின் அறிவியலும் கலையும் — மெரிடியன் கோட்பாடு, புள்ளிகளைக் கண்டறிதல், வலி, மன அழுத்தம், வளர்சிதை மாற்றப் பிரச்சனைகளுக்கான சிகிச்சை நெறிமுறைகள்.", tags: ["திப்", "அக்குபிரஷர்", "மெரிடியன் கோட்பாடு", "நெறிமுறைகள்"] },
      { title: "உணவு & வாழ்வியல் சிகிச்சை படிப்பு", text: "சிகிச்சை உணவுத் திட்டமிடல், உணவின் மூலம் நோய் மேலாண்மை, சப்ளிமெண்ட் அறிவியல், நடைமுறை ஆலோசனை நுட்பங்கள் அடங்கிய மருத்துவ ஊட்டச்சத்துப் படிப்பு.", tags: ["உணவுத் திட்டமிடல்", "வாழ்வியல் சிகிச்சை", "ஆலோசனை"] },
      { title: "ஹிஜாமா (கப்பிங்) பயிலரங்கு", text: "பாரம்பரிய இஸ்லாமிய சிகிச்சை முறையான ஹிஜாமா குறித்த விரிவான பயிலரங்கு. ஈரமான & உலர் கப்பிங், நெறிமுறைகள், சுகாதாரம், நோயாளி மேலாண்மை.", tags: ["ஈரமான கப்பிங்", "உலர் கப்பிங்", "நெறிமுறைகள்", "சுகாதாரம்"] },
    ],
    join: { title: "யார் சேரலாம்?", points: ["தங்கள் குடும்பத்தை வீட்டிலேயே பராமரிக்க விரும்பும் எவரும்", "நடைமுறை, கைவழிப் பயிற்சி நெறிமுறைகளைக் கற்கலாம்", "12+ ஆண்டு அனுபவமுள்ள நிபுணர் நடத்துகிறார்"], btn: "தேதி & கட்டணம் கேளுங்கள்" },
    pills: { trained: "பயிற்சி பெற்றவர்கள்", trainedVal: "நூற்றுக்கணக்கானோர்", offered: "வழங்கப்படும் திட்டங்கள்", offeredVal: "3 படிப்புகள்" },
  },
  about: {
    eyebrow: "எங்களைப் பற்றி", title1: "ஆரோக்கியம் தொடங்குவது", title2: "வீட்டிலிருந்தே",
    storyTitle: "இயற்கை சிகிச்சையில் வேரூன்றிய முழுமையான, தனிப்பட்ட பராமரிப்பு",
    p1: "மதீனா ஹெல்த் & வெல்னஸ் சென்டரில் நவீன உணவியல், வாழ்வியல் சிகிச்சை, திப், அக்குபிரஷர், கப்பிங் ஆகியவற்றை இணைத்து, அறிகுறிகளை மட்டுமல்ல நோயின் மூல காரணத்தையும் கவனிக்கிறோம்.",
    p2a: "திப், அக்குபிரஷர், அரோமாதெரபி ஆகிய காலத்தால் சோதிக்கப்பட்ட முறைகளைக் கற்றுத்தருகிறோம் — சாதாரண மக்களும் ", p2b: "“ஹோம் தெரபிஸ்ட்”", p2c: " ஆகி, தங்களையும் தங்கள் அன்பானவர்களையும் பராமரிக்கவும், சிறிய உடல்நலக் குறைகள் பெரிதாகும் முன் கவனிக்கவும்.",
    founder: { label: "நிறுவனர்", name: "சையத் அப்துல் அஹத்", text: "12 ஆண்டுகளுக்கும் மேலான நேரடி மருத்துவ அனுபவத்துடன், ஆதார அடிப்படையிலான நவீன உணவியலையும் பாரம்பரிய இஸ்லாமிய சிகிச்சை முறைகளையும் இணைக்கிறார் — இந்தியாவிலும் வெளிநாடுகளிலும் நோயாளிகளுக்கு சிகிச்சை அளித்து, நூற்றுக்கணக்கானோருக்குப் பயிற்சி அளித்துள்ளார்.", btn: "அவருடன் பதிவு செய்யுங்கள்", photoAlt: "சையத் அப்துல் அஹத் புகைப்படம் (சேர்க்கப்படும்)" },
    practises: "அவர் செய்யும் பணிகள்",
    points: ["சான்றிதழ் பெற்ற அக்குபங்சரிஸ்ட் (M.Acu)", "கப்பிங் சிகிச்சை – ஹிஜாமா நிபுணர்", "டயட்டீஷியன் & ஊட்டச்சத்து நிபுணர்", "ஆலோசனை சிகிச்சையாளர்", "நூற்றுக்கணக்கான நிபுணர்களுக்குப் பயிற்சி", "ஆன்லைன் & நேரடி ஆலோசனை"],
    pills: { exp: "மருத்துவ அனுபவம்", expVal: "12+ ஆண்டுகள்", trained: "பயிற்சி அளித்தவர்கள்", trainedVal: "நூற்றுக்கணக்கானோர்" },
    quote: "“அன்பும் அக்கறையும் நிறைந்த முழுமையான பராமரிப்பு — எப்போதும் ஒரு தொடுதல், ஒரு சுவாசம் தூரத்தில்.”", visit: "கிளினிக்கிற்கு வாருங்கள்",
  },
  credentials: {
    eyebrow: "சான்றுகள்", title: "சான்றளிக்கப்பட்ட & அங்கீகரிக்கப்பட்ட",
    regTitle: "அங்கீகரிக்கப்பட்டது", regNo: "பதிவு எண்: 72/2016", regOrg: "Traditional Hijama Acupuncture Acupressure Hakeem Allied Association (THAAHAA)",
    items: [["அக்குபங்சரில் மாஸ்டர் டிப்ளமோ", "BSS சான்றளிக்கப்பட்ட நிபுணர்"], ["ஊட்டச்சத்து & உணவியல் டிப்ளமோ", "SYPA · IICPR"], ["ஆலோசனை உளவியல் டிப்ளமோ", "SYPA · IICPR"]],
  },
  testimonials: {
    eyebrow: "அன்பான வார்த்தைகள்", title: "எங்கள் வாடிக்கையாளர்களின் அனுபவங்கள்",
    items: [
      { name: "வாடிக்கையாளர் பெயர்", place: "சென்னை", text: "மாதிரி உரை — தொடங்குவதற்கு முன் உண்மையான வாடிக்கையாளர் கருத்தால் மாற்றவும்." },
      { name: "வாடிக்கையாளர் பெயர்", place: "ஆன்லைன் வாடிக்கையாளர்", text: "மாதிரி உரை — தொடங்குவதற்கு முன் உண்மையான வாடிக்கையாளர் கருத்தால் மாற்றவும்." },
      { name: "வாடிக்கையாளர் பெயர்", place: "துபாய்", text: "மாதிரி உரை — தொடங்குவதற்கு முன் உண்மையான வாடிக்கையாளர் கருத்தால் மாற்றவும்." },
    ],
    rating: "கூகுள் மதிப்பீடு", ratingNote: "5000+ மகிழ்ச்சியான வாடிக்கையாளர்கள்", shareTitle: "எங்களிடம் சிகிச்சை பெற்றீர்களா?", shareBtn: "உங்கள் அனுபவத்தைப் பகிருங்கள்",
  },
  faq: {
    eyebrow: "கேள்விகள்", title: "அடிக்கடி கேட்கப்படுபவை",
    items: [
      ["ஆன்லைன் ஆலோசனை உண்டா?", "ஆம். இந்தியாவிலும் வெளிநாடுகளிலும் எங்கிருந்தும் ஆன்லைனில், அல்லது சென்னை ராயப்பேட்டை மையத்தில் நேரடியாக ஆலோசனை பெறலாம்."],
      ["முதல் அமர்வில் என்ன நடக்கும்?", "உங்கள் மருத்துவ வரலாறு, அறிக்கைகள், உணவு, வாழ்க்கைமுறையை ஆய்வு செய்து, தனிப்பட்ட திட்டம் அமைத்து, தொடர் சந்திப்புகளைத் திட்டமிடுவோம்."],
      ["ஹிஜாமா பாதுகாப்பானதா?", "பயிற்சி பெற்றவர்கள், ஒருமுறை பயன்படுத்தும் கிருமிநீக்கம் செய்யப்பட்ட கருவிகள் மற்றும் கடுமையான சுகாதார நெறிமுறைகளுடன் ஹிஜாமா செய்கிறார்கள். ஒவ்வொரு அமர்வுக்கும் முன் உங்கள் தகுதியை மதிப்பிடுகிறோம்."],
      ["படிப்புகளில் யார் சேரலாம்?", "தங்களையும் குடும்பத்தையும் வீட்டிலேயே பராமரிக்க விரும்பும் எவரும் — ஹோம் தெரபிஸ்ட் திட்டங்களுக்கு மருத்துவப் பின்னணி தேவையில்லை."],
      ["சான்றிதழ் கிடைக்குமா?", "படிப்பின் காலம், அட்டவணை, கட்டணம், சான்றிதழ் விவரங்களுக்கு வாட்ஸ்அப்பில் விசாரிக்கவும்."],
    ],
  },
  contact: {
    eyebrow: "வருகை தாருங்கள் அல்லது செய்தி அனுப்புங்கள்", title: "உங்கள் நலப் பயணத்தைத் தொடங்குங்கள்", address: "முகவரி", hours: "நேரம்", hoursVal: "திங்கள் – சனி · காலை 10:00 – மாலை 7:00", phone: "தொலைபேசி", mapTitle: "மதீனா ஹெல்த் & வெல்னஸ் சென்டர் வரைபடம்", call: "இப்போது அழைக்கவும்",
    form: { title: "விசாரணை அனுப்புங்கள்", name: "உங்கள் பெயர்", interest: "எதில் ஆர்வம்?", brief: "சுருக்கமாகச் சொல்லுங்கள் (விருப்பம்)", btn: "வாட்ஸ்அப்பில் தொடரவும்",
      options: ["உணவு ஆலோசனை", "அக்குபிரஷர் சிகிச்சை", "ஹிஜாமா (கப்பிங்)", "திப் & அக்குபிரஷர் படிப்பு", "உணவு & வாழ்வியல் சிகிச்சை படிப்பு", "ஹிஜாமா பயிலரங்கு", "வேறு ஏதாவது"] },
  },
  footer: { recognised: "அங்கீகரிக்கப்பட்டது · பதிவு எண்: 72/2016 · THAAHAA", disclaimer: "இந்த இணையதளத்தில் உள்ள தகவல்கள் கல்வி நோக்கத்திற்கானவை; தொழில்முறை மருத்துவ ஆலோசனை, நோயறிதல் அல்லது அவசர சிகிச்சைக்கு மாற்றல்ல. மருந்துகளை மாற்றும் முன் உங்கள் மருத்துவரை அணுகுங்கள்.", rights: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை." },
  wa: {
    book: "அஸ்ஸலாமு அலைக்கும், நான் ஆலோசனைக்குப் பதிவு செய்ய விரும்புகிறேன்.",
    bookWith: "அஸ்ஸலாமு அலைக்கும், சையத் அப்துல் அஹத் அவர்களுடன் ஆலோசனைக்குப் பதிவு செய்ய விரும்புகிறேன்.",
    course: "அஸ்ஸலாமு அலைக்கும், \"{x}\" பற்றி விசாரிக்க விரும்புகிறேன்.",
    allCourses: "அஸ்ஸலாமு அலைக்கும், உங்கள் அனைத்து படிப்புகளின் விவரங்களையும் (காலம், கட்டணம், அட்டவணை) பகிரவும்.",
    service: "அஸ்ஸலாமு அலைக்கும், நான் பதிவு செய்ய விரும்புவது: {x}.",
    learn: "அஸ்ஸலாமு அலைக்கும், {x} பற்றி மேலும் அறிய விரும்புகிறேன்.",
    ask: "அஸ்ஸலாமு அலைக்கும், என் உடல்நலப் பிரச்சனை குறித்து வழிகாட்டுதல் தேவை.",
    share: "அஸ்ஸலாமு அலைக்கும், கிளினிக்குடன் என் அனுபவத்தைப் பகிர விரும்புகிறேன்.",
    hello: "அஸ்ஸலாமு அலைக்கும்",
    form: "அஸ்ஸலாமு அலைக்கும், நான் {name}. நான் விசாரிக்க விரும்புவது: {topic}.",
  },
};

const ur: Dict = {
  meta: {
    title: "مدینہ ہیلتھ اینڈ ویلنس سینٹر | چنئی میں ڈائٹ، حجامہ اور ایکوپریشر",
    description: "ذاتی ڈائٹ پلان، لائف اسٹائل تھراپی، ایکوپریشر اور حجامہ (کپنگ) — چنئی اور آن لائن۔ طب، ایکوپریشر اور حجامہ کے کورسز۔ 12+ سال کا تجربہ، 5000+ مطمئن کلائنٹس۔",
    locale: "ur_IN",
  },
  nav: { conditions: "امراض", services: "خدمات", courses: "کورسز", about: "ہمارے بارے میں", faq: "سوالات", contact: "رابطہ", book: "مشورہ بُک کریں", menu: "مینو کھولیں/بند کریں", language: "زبان", call: "کال کریں" },
  hero: {
    l1: "آپ کی صحت", good: "محفوظ", hands: "ہاتھوں میں",
    sub: "ون ٹو ون ذاتی ڈائٹ پلان، لائف اسٹائل تھراپی، ایکوپریشر اور حجامہ (کپنگ) کے ذریعے جدید دور کی بیماریوں سے قدرتی طور پر شفا پانے میں آپ کی مدد۔",
    cta1: "ہمارے کلائنٹ بنیں", cta2: "کورسز دیکھیں",
    chat: "واٹس ایپ پر بات کریں اور پہلی کال میں مفت رہنمائی حاصل کریں۔", chatBtn: "پیغام بھیجیں",
  },
  stats: ["مطمئن کلائنٹس", "گوگل ریٹنگ", "سال کا تجربہ", "سوشل فالوورز"],
  marquee: "✦ ذاتی ڈائٹ پلان ✦ حجامہ (کپنگ) ✦ ایکوپریشر ✦ لائف اسٹائل تھراپی ✦ طب کے کورسز ✦ آن لائن اور کلینک میں ✦ پی سی او ایس · تھائیرائیڈ · فیٹی لیور ✦ ",
  conditions: {
    eyebrow: "ہم کس میں مدد کرتے ہیں", title1: "جن مسائل میں", title2: "ہم مدد کرتے ہیں",
    sub: "میٹابولک مسائل سے لے کر دائمی درد تک — ہماری ہمہ گیر تھراپیاں آپ کو قدرتی اور پائیدار طریقے سے سہارا دینے کے لیے بنائی گئی ہیں۔",
    items: [
      ["میٹابولک سنڈروم اور فیٹی لیور", "جگر کی صحت کی بحالی"], ["خون کی کمی (انیمیا)", "آئرن اور B12 کی کمی"], ["ہائی کولیسٹرول", "چکنائی کا انتظام"],
      ["جلد کی الرجی", "نرم، بنیادی وجہ پر مبنی دیکھ بھال"], ["وٹامن ڈی کی کمی", "غذائیت اور طرزِ زندگی کی اصلاح"], ["گٹھیا اور جوڑوں کا درد", "جوڑوں کے درد میں آرام"],
      ["گیسٹرائٹس اور السر", "نظامِ ہاضمہ کی بحالی"], ["پی سی او ایس", "ہارمونی توازن"], ["تھائیرائیڈ کے مسائل", "غذا اور طرزِ زندگی میں معاونت"],
      ["کمزور قوتِ مدافعت", "قدرتی مدافعت کی مضبوطی"], ["اضطراب (اینزائٹی)", "ذہن و جسم کا توازن"], ["مزاج اور رویے کے مسائل", "کونسلنگ اور تھراپی"],
    ],
    featureText: "جگر کی صحت بحال کرنے اور میٹابولزم کو متوازن رکھنے کے لیے ذاتی غذائی اور طرزِ زندگی کے پلان۔",
    ctaTitle: "یقین نہیں کہ آپ کے لیے کیا مناسب ہے؟", ctaBtn: "واٹس ایپ پر پوچھیں",
  },
  services: {
    eyebrow: "ہماری خدمات", title: "روایتی علاج اور ہر کلائنٹ کے لیے انفرادی طریقۂ کار",
    a: { small: "ہم کیا پیش کرتے ہیں", title: "ذاتی ڈائٹ اور لائف اسٹائل تھراپی", text: "آپ کے جسم، طبی تاریخ اور روزمرہ معمولات کے مطابق ون ٹو ون کلینیکل نیوٹریشن اور عادات کی رہنمائی — صرف علامات نہیں، بنیادی وجہ پر توجہ۔", btn: "ڈائٹ مشورہ بُک کریں" },
    b: { title: "اپنی تھراپی منتخب کریں", note: "ایکوپریشر اور حجامہ کے سیشن تربیت یافتہ معالجین سخت حفظانِ صحت کے اصولوں کے ساتھ کرتے ہیں۔", btn: "دستیابی دیکھیں", tap: "پوچھنے کے لیے ٹیپ کریں" },
    items: [
      { title: "ذاتی ڈائٹ پلان", text: "آپ کے جسم، طبی تاریخ اور روزمرہ معمولات کے مطابق ون ٹو ون کلینیکل نیوٹریشن۔" },
      { title: "لائف اسٹائل تھراپی", text: "نیند، ذہنی دباؤ، حرکت اور عادات کی رہنمائی جو بنیادی وجہ پر کام کرتی ہے۔" },
      { title: "ایکوپریشر تھراپی", text: "درد، ذہنی دباؤ اور میٹابولک مسائل کے لیے میریڈین پر مبنی پریشر پوائنٹ علاج۔" },
      { title: "حجامہ (کپنگ)", text: "سخت صفائی اور مریض کی محتاط نگہداشت کے ساتھ سنتِ نبوی کے مطابق گیلی اور خشک کپنگ۔" },
    ],
  },
  journey: {
    eyebrow: "ہمارا طریقۂ کار", title1: "آپ کا علاج کا سفر،", title2: "ایک نظر میں", sub: "پہلے پیغام سے لے کر فالو اَپ تک — ہم آپ کا خیال اس طرح رکھتے ہیں۔",
    flower: { belief: "ہمارا یقین", title: "صحت کا آغاز گھر سے ہوتا ہے", btn: "بانی سے ملیں" },
    media: { title: "قدرتی علاج، آپ کے لیے ترتیب دیا گیا", text: "ذاتی ڈائٹ پلان، لائف اسٹائل تھراپی، ایکوپریشر اور حجامہ — 12+ سال کے تجربہ کار معالج کی رہنمائی میں۔", small: "آن لائن اور کلینک · چنئی", book: "مشورہ بُک کریں", courses: "کورسز دیکھیں" },
    chart: { title: "اپنی پیش رفت دیکھیں", tag: "مثال کے طور پر", text: "باقاعدہ فالو اَپ اور پیش رفت کے چارٹ آپ کو صحیح راستے پر رکھتے ہیں۔" },
    book: { title: "سیشن بُک کریں" },
    steps: { title: "ہم کیسے کام کرتے ہیں", items: [
      ["مشورہ بُک کریں", "اپنی سہولت کے وقت ہمارے معالج کے ساتھ ون ٹو ون آن لائن سیشن۔"],
      ["صحت کا جائزہ", "آپ کی طبی تاریخ، غذا اور طرزِ زندگی کا مکمل جائزہ۔"],
      ["ذاتی پلان", "آپ کے جسم کے مطابق غذا، طرزِ زندگی اور دوا کا پلان۔"],
      ["نگرانی اور پیش رفت", "باقاعدہ فالو اَپ، پیش رفت کے چارٹ اور مسلسل معاونت۔"],
    ] },
    pills: { clients: "مطمئن کلائنٹس", rating: "گوگل ریٹنگ" },
  },
  courses: {
    eyebrow: "تعلیم و تربیت", title1: "اپنے خاندان کی دیکھ بھال", title2: "گھر پر سیکھیں",
    sub: "ایک تجربہ کار معالج سے طبِ نبوی، کپنگ تھراپی اور کلینیکل نیوٹریشن کی مہارتیں حاصل کریں۔",
    badge: "ہوم تھراپسٹ پروگرام", enquire: "معلومات حاصل کریں",
    items: [
      { title: "طب اور ایکوپریشر کورس", text: "طب (طبِ نبوی) کے تصورات، شفا بخش طبی غذائیں، اور ایکوپریشر کا علم و فن — میریڈین تھیوری، پوائنٹس کی پہچان، اور درد، ذہنی دباؤ اور میٹابولک مسائل کے علاج کے طریقے۔", tags: ["طب", "ایکوپریشر", "میریڈین تھیوری", "طریقۂ علاج"] },
      { title: "ڈائٹ اور لائف اسٹائل تھراپی کورس", text: "کلینیکل نیوٹریشن کا کورس: علاجی ڈائٹ پلاننگ، غذا کے ذریعے مرض کا انتظام، سپلیمنٹ سائنس، اور حقیقی مریضوں کی نگہداشت کے لیے کونسلنگ کی تکنیکیں۔", tags: ["ڈائٹ پلاننگ", "لائف اسٹائل تھراپی", "کونسلنگ"] },
      { title: "حجامہ (کپنگ تھراپی) ورکشاپ", text: "حجامہ کے روایتی اسلامی طریقۂ علاج پر جامع ورکشاپ۔ گیلی کپنگ، خشک کپنگ، طریقۂ کار، صفائی اور مریض کا انتظام سیکھیں۔", tags: ["گیلی کپنگ", "خشک کپنگ", "طریقۂ کار", "صفائی"] },
    ],
    join: { title: "کون شامل ہو سکتا ہے؟", points: ["ہر وہ شخص جو گھر پر اپنے خاندان کی دیکھ بھال کرنا چاہتا ہو", "عملی، ہاتھ سے سیکھنے والے طریقے سیکھیں", "12+ سال کے تجربہ کار معالج کی تدریس"], btn: "تاریخیں اور فیس پوچھیں" },
    pills: { trained: "تربیت یافتہ معالجین", trainedVal: "سیکڑوں", offered: "پیش کیے جانے والے پروگرام", offeredVal: "3 کورسز" },
  },
  about: {
    eyebrow: "ہمارے بارے میں", title1: "صحت کا آغاز", title2: "گھر سے",
    storyTitle: "قدرتی علاج میں جڑی ہوئی ہمہ گیر اور ذاتی دیکھ بھال",
    p1: "مدینہ ہیلتھ اینڈ ویلنس سینٹر میں ہم جدید ڈائٹیٹکس، لائف اسٹائل تھراپی، طب، ایکوپریشر اور کپنگ کو ملا کر بیماری کی بنیادی وجہ پر توجہ دیتے ہیں — صرف علامات پر نہیں۔",
    p2a: "ہم طب، ایکوپریشر اور اروما تھراپی کے آزمودہ طریقے سکھاتے ہیں تاکہ عام لوگ ", p2b: "“ہوم تھراپسٹ”", p2c: " بن کر اپنی اور اپنے پیاروں کی دیکھ بھال کر سکیں، اور چھوٹی بیماریوں کو بڑھنے سے پہلے سنبھال سکیں۔",
    founder: { label: "بانی", name: "سید عبد الاحد", text: "12 سال سے زیادہ کے عملی کلینیکل تجربے کے ساتھ، وہ ثبوت پر مبنی جدید ڈائٹیٹکس کو روایتی اسلامی طریقۂ علاج سے جوڑتے ہیں — ہندوستان اور بیرونِ ملک مریضوں کا علاج کر چکے ہیں اور سیکڑوں معالجین کو تربیت دے چکے ہیں۔", btn: "ان کے ساتھ بُک کریں", photoAlt: "سید عبد الاحد کی تصویر (شامل کی جائے گی)" },
    practises: "وہ کیا کرتے ہیں",
    points: ["مستند ایکوپنکچرسٹ (M.Acu)", "کپنگ تھراپی – حجامہ پریکٹیشنر", "ڈائٹیشین اور نیوٹریشنسٹ", "کونسلنگ تھراپسٹ", "سیکڑوں معالجین کی تربیت", "آن لائن اور آف لائن مشورے"],
    pills: { exp: "کلینیکل تجربہ", expVal: "12+ سال", trained: "تربیت یافتہ", trainedVal: "سیکڑوں" },
    quote: "“ہمدردی سے بھرپور ہمہ گیر نگہداشت — ہمیشہ ایک لمس یا ایک سانس کی دوری پر۔”", visit: "کلینک تشریف لائیں",
  },
  credentials: {
    eyebrow: "اسناد", title: "مستند اور تسلیم شدہ",
    regTitle: "منظور شدہ اور تسلیم شدہ", regNo: "رجسٹریشن نمبر: 72/2016", regOrg: "Traditional Hijama Acupuncture Acupressure Hakeem Allied Association (THAAHAA)",
    items: [["ایکوپنکچر میں ماسٹر ڈپلومہ", "BSS مستند پریکٹیشنر"], ["نیوٹریشن اور ڈائٹیٹکس میں ڈپلومہ", "SYPA · IICPR"], ["کونسلنگ سائیکالوجی میں ڈپلومہ", "SYPA · IICPR"]],
  },
  testimonials: {
    eyebrow: "اچھے الفاظ", title: "ہمارے کلائنٹس کی کہانیاں",
    items: [
      { name: "کلائنٹ کا نام", place: "چنئی", text: "نمونہ متن — لانچ سے پہلے اسے کسی حقیقی کلائنٹ کی رائے سے بدل دیں۔" },
      { name: "کلائنٹ کا نام", place: "آن لائن کلائنٹ", text: "نمونہ متن — لانچ سے پہلے اسے کسی حقیقی کلائنٹ کی رائے سے بدل دیں۔" },
      { name: "کلائنٹ کا نام", place: "دبئی", text: "نمونہ متن — لانچ سے پہلے اسے کسی حقیقی کلائنٹ کی رائے سے بدل دیں۔" },
    ],
    rating: "گوگل ریٹنگ", ratingNote: "5000+ مطمئن کلائنٹس", shareTitle: "کیا آپ نے ہم سے علاج کروایا ہے؟", shareBtn: "اپنا تجربہ شیئر کریں",
  },
  faq: {
    eyebrow: "سوالات", title: "اکثر پوچھے جانے والے سوالات",
    items: [
      ["کیا آپ آن لائن مشورہ دیتے ہیں؟", "جی ہاں۔ ہندوستان اور بیرونِ ملک کہیں سے بھی آن لائن، یا چنئی کے رائے پیٹہ مرکز میں بالمشافہ مشورہ دستیاب ہے۔"],
      ["پہلے سیشن میں کیا ہوتا ہے؟", "ہم آپ کی طبی تاریخ، رپورٹس، غذا اور طرزِ زندگی کا جائزہ لے کر ذاتی پلان بناتے ہیں اور فالو اَپ طے کرتے ہیں۔"],
      ["کیا حجامہ محفوظ ہے؟", "حجامہ تربیت یافتہ معالج ایک بار استعمال ہونے والے جراثیم سے پاک آلات اور سخت صفائی کے اصولوں کے ساتھ کرتے ہیں۔ ہر سیشن سے پہلے ہم موزونیت کا جائزہ لیتے ہیں۔"],
      ["کورسز میں کون شامل ہو سکتا ہے؟", "ہر وہ شخص جو اپنی اور اپنے خاندان کی گھر پر دیکھ بھال کرنا چاہتا ہو — ہوم تھراپسٹ پروگراموں کے لیے طبی پس منظر ضروری نہیں۔"],
      ["کیا سرٹیفکیٹ ملے گا؟", "کورس کی مدت، شیڈول، فیس اور سرٹیفکیٹ کی تفصیلات کے لیے واٹس ایپ پر رابطہ کریں۔"],
    ],
  },
  contact: {
    eyebrow: "تشریف لائیں یا پیغام بھیجیں", title: "اپنے علاج کے سفر کا آغاز کریں", address: "پتہ", hours: "اوقات", hoursVal: "پیر – ہفتہ · صبح 10:00 – شام 7:00", phone: "فون", mapTitle: "مدینہ ہیلتھ اینڈ ویلنس سینٹر کا نقشہ", call: "ابھی کال کریں",
    form: { title: "معلومات کے لیے پیغام بھیجیں", name: "آپ کا نام", interest: "آپ کس میں دلچسپی رکھتے ہیں", brief: "مختصر بتائیں (اختیاری)", btn: "واٹس ایپ پر جاری رکھیں",
      options: ["ڈائٹ مشورہ", "ایکوپریشر تھراپی", "حجامہ (کپنگ)", "طب اور ایکوپریشر کورس", "ڈائٹ اور لائف اسٹائل تھراپی کورس", "حجامہ ورکشاپ", "کچھ اور"] },
  },
  footer: { recognised: "منظور شدہ اور تسلیم شدہ · رجسٹریشن نمبر: 72/2016 · THAAHAA", disclaimer: "اس سائٹ پر دی گئی معلومات تعلیمی مقصد کے لیے ہیں اور پیشہ ورانہ طبی مشورے، تشخیص یا ہنگامی علاج کا متبادل نہیں۔ دوا بدلنے سے پہلے اپنے ڈاکٹر سے مشورہ کریں۔", rights: "جملہ حقوق محفوظ ہیں۔" },
  wa: {
    book: "السلام علیکم، میں مشورے کے لیے بُکنگ کرنا چاہتا/چاہتی ہوں۔",
    bookWith: "السلام علیکم، میں سید عبد الاحد کے ساتھ مشورے کے لیے بُکنگ کرنا چاہتا/چاہتی ہوں۔",
    course: "السلام علیکم، میں \"{x}\" کے بارے میں معلومات چاہتا/چاہتی ہوں۔",
    allCourses: "السلام علیکم، براہِ کرم اپنے تمام کورسز کی تفصیلات (مدت، فیس، شیڈول) بھیجیں۔",
    service: "السلام علیکم، میں یہ بُک کرنا چاہتا/چاہتی ہوں: {x}۔",
    learn: "السلام علیکم، میں {x} کے بارے میں مزید جاننا چاہتا/چاہتی ہوں۔",
    ask: "السلام علیکم، مجھے اپنی صحت کے مسئلے کے بارے میں رہنمائی چاہیے۔",
    share: "السلام علیکم، میں کلینک کے ساتھ اپنا تجربہ شیئر کرنا چاہتا/چاہتی ہوں۔",
    hello: "السلام علیکم",
    form: "السلام علیکم، میں {name} ہوں۔ میں اس کے بارے میں معلومات چاہتا/چاہتی ہوں: {topic}۔",
  },
};

const dicts: Record<Lang, Dict> = { en, ta, ur };
export const getDict = (l: Lang): Dict => dicts[l];
