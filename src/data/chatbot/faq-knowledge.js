// The original marbleservices.lk publishes NO FAQs and NO testimonials (see src/data/testimonials.js).
// Instead of inventing answers, this file tells the assistant what is NOT published, so it says the
// Marble Doctor team must confirm. Add genuine FAQs from the client to `faqKnowledge` as they arrive.

export const faqKnowledge = [
  {
    id: "not-published",
    title: "Information NOT published by Marble Doctor (must be confirmed by the team)",
    tags: ["price", "cost", "rate", "per square", "sqft", "how much", "charge", "discount", "how long", "duration", "time", "days", "hours", "often", "frequency", "warranty", "guarantee", "crack", "cracked", "chip", "inspection", "visit", "payment", "testimonial", "review", "rating", "outside", "area", "district", "dubai", "abroad"],
    text: [
      "The website does NOT publish the following. Do not guess; say the Marble Doctor team can confirm and offer the contact options:",
      "- Prices, rates per square foot, or discounts (only offer: complimentary sample cleaning for first-time clients).",
      "- How long a job takes, or how often floors should be professionally cleaned or polished.",
      "- Whether cracked or chipped marble can be repaired (the site mentions restoring scratched, damaged and dull floors, levelling and stain removal, but not crack repair).",
      "- Site inspections or visits, warranties/guarantees, payment terms.",
      "- Which areas outside the listed project locations (Colombo, Kandy, Weligama, Kosgoda) are served.",
      "- Customer testimonials or reviews (none are published).",
    ].join("\n"),
  },
];
