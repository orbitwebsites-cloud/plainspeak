// Curated, verifiable support resources. The AI maps a person's situation to
// these CATEGORIES; the app shows the matching real resources. Keeping this a
// hand-checked list (not AI-generated) is a deliberate accuracy/safety choice.

export const CRISIS = {
  label: "Free, confidential, 24/7 — call or text anytime",
  lines: [
    { name: "988 Suicide & Crisis Lifeline", contact: "Call or text 988", url: "https://988lifeline.org" },
    { name: "Crisis Text Line", contact: "Text HOME to 741741", url: "https://www.crisistextline.org" },
    { name: "NJ 211 (all NJ services)", contact: "Call or text 211", url: "https://www.nj211.org" },
  ],
};

export const RESOURCES = {
  housing: {
    title: "Housing & rent help",
    items: [
      { name: "NJ DCA — Rental Assistance", contact: "nj.gov/dca", url: "https://nj.gov/dca" },
      { name: "NJ 211 Housing", contact: "Call 211", url: "https://www.nj211.org/housing" },
    ],
  },
  food: {
    title: "Food assistance",
    items: [
      { name: "NJ SNAP (food stamps)", contact: "njsnap.gov", url: "https://www.njsnap.gov" },
      { name: "Community FoodBank of NJ", contact: "cfbnj.org", url: "https://cfbnj.org" },
    ],
  },
  income: {
    title: "Job loss & income",
    items: [
      { name: "NJ Unemployment Benefits", contact: "myunemployment.nj.gov", url: "https://www.myunemployment.nj.gov" },
      { name: "NJ 211 Financial Help", contact: "Call 211", url: "https://www.nj211.org" },
    ],
  },
  legal: {
    title: "Free legal help",
    items: [
      { name: "Legal Services of NJ", contact: "lsnj.org · 1-888-576-5529", url: "https://www.lsnj.org" },
    ],
  },
  health: {
    title: "Health & mental health",
    items: [
      { name: "NJ MentalHealthCares", contact: "Call 1-866-202-4357", url: "https://www.njmentalhealthcares.org" },
      { name: "NJ FamilyCare (insurance)", contact: "njfamilycare.org", url: "https://www.njfamilycare.org" },
    ],
  },
  domestic_safety: {
    title: "Safety at home",
    items: [
      { name: "NJ Domestic Violence Hotline", contact: "1-800-572-7233", url: "https://www.njcedv.org" },
    ],
  },
};

export const CATEGORY_KEYS = Object.keys(RESOURCES);
