export const clinic = {
  name: "G.N. Homeo Clinic",
  city: "Purnea",
  phone: "+91 9608628633",
  phoneHref: "tel:+919608628633",
  whatsappNumber: "919608628633",
  whatsappHref: "https://wa.me/919608628633",
  email: "gnn.homeo@gmail.com",
  address: [
    "Club Market Kachhari hata, Purnea",
    "Near DTO Office, Commissioner Road",
    "Pin-854301",
  ],
  mapEmbedSrc:
    "https://www.google.com/maps?q=25.7710094,87.4683081&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=25.7710094,87.4683081",
  hours: [
    { days: "Monday to Thursday", time: "11:00 AM – 8:00 PM" },
    { days: "Friday", time: "2:00 PM – 8:00 PM" },
    { days: "Sunday", time: "4:00 PM – 8:00 PM" },
  ],
  timeSlots: [
    "11:00 AM",
    "12:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM",
  ],
};

export const doctor = {
  name: "Dr. M.H. Rizwi",
  role: "Homeopathic Consultant & General Physician",
  qualification: "[Add qualification]",
  speciality:
    "Chronic disease, skin and allergic conditions, women's health, paediatric care, stress and sleep",
  experience: "35 years of homeopathic practice",
  photo: "/images/gnh1.jpg",
  photoAlt: "Dr. M.H. Rizwi, homeopathic consultant",
};

export const services = [
  {
    title: "General homeopathic consultation",
    description:
      "A detailed case review with Dr. Rizwi that looks at the root cause of your health concern, not only its symptoms.",
    featured: true,
  },
  {
    title: "Chronic disease management",
    description:
      "Long-term, personalised treatment plans with regular review of progress and prescriptions.",
  },
  {
    title: "Skin and allergic conditions",
    description:
      "Gentle homeopathic care for recurring skin problems and allergies.",
  },
  {
    title: "Women's health",
    description:
      "Support for hormonal disorders and other concerns across the life stages of women.",
  },
  {
    title: "Paediatric care",
    description:
      "Careful, child-focused homeopathic treatment for common childhood conditions.",
  },
  {
    title: "Stress, anxiety and sleep",
    description:
      "Consultations for stress, anxiety and sleep disturbances that affect daily life.",
  },
];

export const visitSteps = [
  {
    id: "book",
    title: "Book",
    description:
      "Choose a date and time in the appointment form, or message the clinic on WhatsApp.",
  },
  {
    id: "consult",
    title: "Consult",
    description:
      "Meet Dr. Rizwi in person, by video call, by phone or by chat for a thorough case review.",
  },
  {
    id: "follow-up",
    title: "Follow up",
    description:
      "Progress is reviewed at each follow-up, and the treatment plan is adjusted as needed.",
  },
];

// PLACEHOLDER: replace with real, consented patient reviews.
export const reviews = [
  {
    id: 1,
    name: "[Patient name]",
    text: "[Placeholder: patient review text]",
    rating: 5,
  },
  {
    id: 2,
    name: "[Patient name]",
    text: "[Placeholder: patient review text]",
    rating: 5,
  },
  {
    id: 3,
    name: "[Patient name]",
    text: "[Placeholder: patient review text]",
    rating: 5,
  },
];

export const faqs = [
  {
    question: "Is the first consultation free?",
    answer:
      "Yes, the initial consultation is free. It gives you the chance to discuss your health concerns with Dr. M.H. Rizwi without any obligation.",
  },
  {
    question: "How long does a consultation take?",
    answer:
      "Video calls usually last 30 to 45 minutes and phone calls 20 to 30 minutes. Chat consultations are flexible and depend on your questions.",
  },
  {
    question: "Do you offer online consultations?",
    answer:
      "Yes. You can have a video call, a phone call or a chat consultation. Choose whichever suits you best.",
  },
  {
    question: "What about follow-up consultations?",
    answer:
      "Follow-ups are available at affordable rates. Dr. Rizwi will recommend how often you should return based on your condition.",
  },
  {
    question: "Are medicines available online?",
    answer:
      "Medicines are currently available at the clinic. Contact us to ask about delivery in your area.",
  },
  {
    question: "Which payment methods do you accept?",
    answer:
      "We accept cash, online transfers and digital payments. Payment details are shared when you book a consultation.",
  },
];
