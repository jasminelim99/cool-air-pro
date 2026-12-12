/*
 * CoolAir Pro: business details
 * ------------------------------------------------------------------
 * This is the ONLY file you need to edit to update contact details.
 * Every page (header, footer, contact page, WhatsApp buttons) reads
 * from here.
 */
window.COOLAIR_CONFIG = {
  brandName: "CoolAir Pro",
  category: "Aircond Services",
  tagline: "Breathe Better. Stay Cool.",
  location: "Miri, Sarawak, Malaysia",
  serviceArea: "Miri, Sarawak",

  contact: {
    // Display format
    phone: "018-204 4589",
    // WhatsApp number in international format, digits only, no "+".
    // 018-204 4589 -> 60182044589
    whatsapp: "60182044589",
    email: "Shopcjasmine@gmail.com",
    address: "Miri, Sarawak"
  },

  // One line per entry
  businessHours: ["Monday – Friday: 10:00 AM – 6:00 PM"],

  /*
   * Bookings: WhatsApp only (no backend or database).
   * "Book a Service", "Book Now" and "Enquire Now" open the quote card on
   * the Contact page. The customer picks a service, enters their area and
   * the number of units (or the problem, for repairs), then the card opens
   * WhatsApp with those details filled in. Nothing is saved on the website.
   * "WhatsApp Us" opens WhatsApp straight away with the general message.
   */
  whatsappMessages: {
    general: "Hi, I'd like to enquire about your aircond services in Miri.",
    // First and last line of the quote message. {service} = chosen service.
    quoteIntro: "Hi, I'd like a quote for {service} in Miri.",
    quoteClosing: "May I know your availability and pricing?"
  },

  // Shows a thin "preview" notice at the top of every page while
  // contact details are missing. Off: all details are filled in.
  showSetupBanner: false
};
