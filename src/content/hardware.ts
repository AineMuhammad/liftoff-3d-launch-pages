import type { LandingContent } from "./schema";

// All copy for the hardware template. Testimonial names are placeholders: replace them with real, consented quotes.
export const hardwareContent = {
  slug: "hardware",
  meta: {
    title: "Orbit Buds — silence, on demand",
    description: "Orbit Buds are wireless earbuds with adaptive noise cancelling, 8 hours of listening and a pocket-sized ceramic case. Join the waitlist for launch pricing.",
  },
  theme: "system",
  brand: { name: "Orbit" },
  nav: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  hero: {
    eyebrow: "Shipping spring 2027",
    title: "Silence, on demand.",
    subtitle: "Orbit Buds pair adaptive noise cancelling with custom 11 mm drivers, in a ceramic case small enough to forget it's in your pocket.",
    primaryCta: { label: "Join the waitlist", href: "#waitlist" },
    secondaryCta: { label: "See what's inside", href: "#story-1" },
    note: "Founding batch: 5,000 pairs at launch pricing.",
  },
  highlights: [
    { value: "−42 dB", label: "Adaptive noise cancelling" },
    { value: "8 h", label: "Listening per charge" },
    { value: "32 h", label: "With the case" },
    { value: "IPX5", label: "Sweat and rain proof" },
  ],
  story: {
    scene: { kind: "hardware" },
    posterAlts: [
      "Orbit Buds charging case in glossy ceramic white, lid ajar with the buds peeking out",
      "The Orbit Buds case with its lid open and both earbuds seated inside",
      "Both earbuds lifted out of the case, one pulled apart into ear tip, driver, chip board, battery and stem",
      "Both earbuds hovering above the open charging case",
    ],
    steps: [
      {
        eyebrow: "Design",
        title: "A case that feels like a pebble.",
        body: "The glazed ceramic-finish case closes with a soft magnetic click. The buds snap into place and start charging the moment they touch the contacts.",
        points: ["Ceramic-finish polymer", "Magnetic lid and buds", "Qi wireless charging"],
      },
      {
        eyebrow: "Inside",
        title: "11 mm drivers. Six microphones.",
        body: "A custom dynamic driver sits in front of a dedicated audio chip that samples the world 48,000 times a second and cancels what you don't want to hear.",
        points: ["Custom 11 mm driver", "Adaptive ANC chip", "Three mics per bud"],
      },
      {
        eyebrow: "Battery",
        title: "8 hours, then 24 more from the case.",
        body: "Each bud lasts a full working day. Five minutes in the case gives you another hour, and the case itself charges over USB-C or any wireless pad.",
        points: ["8 h per charge", "32 h with the case", "1 h from 5 min"],
      },
    ],
  },
  features: {
    eyebrow: "Why Orbit",
    title: "Built for all-day listening",
    subtitle: "Comfortable enough to forget, smart enough to get out of your way.",
    items: [
      { icon: "wave", title: "Adaptive noise cancelling", body: "Listens to your surroundings and adjusts cancelling hundreds of times a second." },
      { icon: "spark", title: "Spatial audio", body: "Head-tracked sound that stays put when you turn your head." },
      { icon: "users", title: "Multipoint", body: "Connected to your laptop and phone at once. Calls follow you." },
      { icon: "battery", title: "Wireless charging", body: "Drop the case on any Qi pad, or use USB-C." },
      { icon: "shield", title: "IPX5 sealed", body: "Sweat, rain and the occasional spilled coffee are fine." },
      { icon: "globe", title: "Find your buds", body: "See their last location and play a sound to find them." },
    ],
  },
  testimonials: {
    title: "Early listeners",
    items: [
      { quote: "The noise cancelling on a train is genuinely unsettling, in the best way. I missed my stop.", name: "Avery Placeholder", role: "Audio reviewer (placeholder)" },
      { quote: "Lasted my entire flight to Tokyo with charge to spare.", name: "Jordan Example", role: "Beta tester (placeholder)" },
      { quote: "The case is so smooth I keep fidgeting with it in meetings.", name: "Sam Sample", role: "Product designer (placeholder)" },
    ],
  },
  pricing: {
    title: "Pick your Orbit Buds",
    subtitle: "Founding-batch pricing for everyone on the waitlist.",
    plans: [
      { name: "Orbit Buds", price: "$179", period: "one-time", description: "Buds with the USB-C case.", features: ["Adaptive ANC", "8 h + 24 h battery", "1-year warranty"], cta: "Reserve a pair", highlighted: false },
      { name: "Orbit Buds Wireless", price: "$199", period: "one-time", description: "Buds with the wireless case.", features: ["Everything in Orbit Buds", "Qi wireless charging", "2-year warranty"], cta: "Reserve wireless", highlighted: true },
      { name: "Duo Pack", price: "$349", period: "one-time", description: "Two wireless sets.", features: ["Two Orbit Buds Wireless", "Shared listening", "Priority shipping"], cta: "Reserve two", highlighted: false },
    ],
    note: "No payment now. We'll email you before the founding batch opens.",
  },
  faq: {
    title: "Questions, answered",
    items: [
      { question: "When do Orbit Buds ship?", answer: "The founding batch ships in spring 2027. Waitlist members get first access and launch pricing." },
      { question: "Do they work with iPhone and Android?", answer: "Yes. They pair over Bluetooth 5.4 with any phone, tablet or laptop, and support multipoint." },
      { question: "Can I replace the ear tips?", answer: "Yes. Every pair comes with four tip sizes, and replacements are sold separately." },
      { question: "Where do you ship?", answer: "The US, Canada, the UK and the EU at launch, with more regions to follow." },
    ],
  },
  cta: {
    title: "Get on the founding list",
    body: "Be first to reserve Orbit Buds at launch pricing. One email when they're ready, nothing else.",
    buttonLabel: "Join the waitlist",
    successTitle: "You're on the list",
    successBody: "We'll email you before the founding batch opens.",
    privacyNote: "We only use your email to tell you about Orbit. Unsubscribe any time.",
    points: ["Founding-batch pricing locked in", "No payment until we ship", "One email, no spam"],
    askName: false,
  },
  footer: {
    blurb: "Orbit makes earbuds for people who listen all day.",
    columns: [
      { title: "Product", links: [{ label: "Features", href: "#features" }, { label: "Pricing", href: "#pricing" }, { label: "FAQ", href: "#faq" }] },
      { title: "Company", links: [{ label: "All templates", href: "/" }, { label: "Join the waitlist", href: "#waitlist" }] },
    ],
    legal: "© 2027 Orbit Audio (placeholder company). All rights reserved.",
  },
} satisfies LandingContent;
