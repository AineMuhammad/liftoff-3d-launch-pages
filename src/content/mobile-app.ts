import type { LandingContent } from "./schema";

// All copy for the mobile app template, including what the 3D phone shows for each section.
// Testimonial names are placeholders: replace them with real, consented quotes.
export const mobileAppContent = {
  slug: "mobile-app",
  meta: {
    title: "Kettle — calm budgeting for busy people",
    description: "Kettle is a budgeting app that sorts your spending, sets gentle goals and shares plans with your partner. Join the beta waitlist.",
  },
  theme: "system",
  brand: { name: "Kettle" },
  nav: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  hero: {
    eyebrow: "iOS & Android beta",
    title: "Money, without the stress.",
    subtitle: "Kettle sorts your spending automatically, nudges you toward goals and keeps the whole household on the same page.",
    primaryCta: { label: "Get early access", href: "#waitlist" },
    secondaryCta: { label: "Take the tour", href: "#story-1" },
    note: "Free during the beta. No card needed.",
  },
  story: {
    scene: {
      kind: "phone",
      screens: [
        { kind: "home", title: "Home", headline: "$2,418 left this month", accent: "#0f9f6e", items: ["Groceries  −$64.20", "Rent  −$1,450.00", "Salary  +$4,200.00", "Coffee  −$4.50"] },
        { kind: "stats", title: "Spending", headline: "12% less than last month", accent: "#2563eb", items: ["Mon", "Tue", "Wed", "Thu", "Fri"] },
        { kind: "goals", title: "Goals", headline: "3 goals on track", accent: "#d97706", items: ["Holiday fund", "Emergency", "New bike"] },
        { kind: "social", title: "Household", headline: "Shared with Pat", accent: "#9333ea", items: ["Pat added a bill", "You split dinner", "Pat hit a goal"] },
      ],
    },
    posterAlts: [
      "Kettle home screen on a phone, showing money left this month and recent transactions",
      "Kettle spending screen with a weekly bar chart",
      "Kettle goals screen with three progress rings",
      "Kettle household screen with a shared activity feed",
    ],
    steps: [
      { eyebrow: "Insights", title: "See where it goes, at a glance.", body: "Every transaction is categorised the moment it lands. Weekly charts show trends without spreadsheets.", points: ["Auto-categorised spending", "Weekly trend charts", "CSV export"] },
      { eyebrow: "Goals", title: "Goals that adjust to real life.", body: "Set a target and a date. Kettle suggests a weekly amount and quietly rebalances when a month runs hot.", points: ["Smart weekly targets", "Automatic rebalancing", "Milestone nudges"] },
      { eyebrow: "Together", title: "Plan with your household.", body: "Share budgets with a partner or roommate, split bills in a tap and keep personal spending private.", points: ["Shared budgets", "One-tap bill splitting", "Private personal spend"] },
    ],
  },
  highlights: [
    { value: "2 min", label: "Weekly check-in" },
    { value: "10k+", label: "Banks supported" },
    { value: "4.8", label: "Beta rating (placeholder)" },
    { value: "$0", label: "During the beta" },
  ],
  features: {
    eyebrow: "Why Kettle",
    title: "Everything you need, nothing you don't",
    subtitle: "Built with a small team of financial coaches and a lot of people who hate budgeting.",
    items: [
      { icon: "bolt", title: "Instant categorising", body: "Machine-sorted transactions you can correct with one swipe." },
      { icon: "chart", title: "Weekly check-ins", body: "A two-minute summary every Sunday instead of a wall of numbers." },
      { icon: "shield", title: "Bank-grade security", body: "Read-only bank connections and encryption at rest and in transit." },
      { icon: "users", title: "Shared budgets", body: "Invite one or more people and choose exactly what they can see." },
      { icon: "calendar", title: "Bill reminders", body: "Know three days ahead when a subscription or bill is due." },
      { icon: "spark", title: "Gentle nudges", body: "Encouraging, never guilt-tripping. Turn them off whenever you like." },
    ],
  },
  testimonials: {
    title: "From the beta",
    items: [
      { quote: "First budgeting app I've kept for more than a month. The Sunday summary is perfect.", name: "Riley Placeholder", role: "Beta user (placeholder)" },
      { quote: "We finally stopped arguing about who paid for groceries.", name: "Casey Example", role: "Beta user (placeholder)" },
      { quote: "Goals that adjust instead of making me feel bad. That's the whole pitch.", name: "Morgan Sample", role: "Beta user (placeholder)" },
    ],
  },
  pricing: {
    title: "Simple pricing",
    subtitle: "Free while we're in beta. Here's what it costs after.",
    plans: [
      { name: "Free", price: "$0", period: "forever", description: "For getting started.", features: ["2 bank connections", "Automatic categories", "Weekly summary"], cta: "Start free", highlighted: false },
      { name: "Plus", price: "$4", period: "per month", description: "For people with goals.", features: ["Unlimited connections", "Unlimited goals", "Bill reminders"], cta: "Get Plus", highlighted: true },
      { name: "Household", price: "$7", period: "per month", description: "For up to 5 people.", features: ["Everything in Plus", "Shared budgets", "Bill splitting"], cta: "Get Household", highlighted: false },
    ],
    note: "Beta members keep Plus free for their first year.",
  },
  faq: {
    title: "Questions, answered",
    items: [
      { question: "Is my bank data safe?", answer: "Kettle uses read-only connections through a regulated provider. We can never move money, and your data is encrypted at rest and in transit." },
      { question: "Which banks are supported?", answer: "Over 10,000 banks and credit unions in the US, UK and EU at launch." },
      { question: "Can I use it without connecting a bank?", answer: "Yes. You can add transactions manually or import a CSV from your bank." },
      { question: "When does the beta open?", answer: "We're letting people in weekly, in waitlist order." },
    ],
  },
  cta: {
    title: "Join the beta",
    body: "We're letting new people in every week. Add your email to get your invite.",
    buttonLabel: "Get early access",
    successTitle: "You're in the queue",
    successBody: "Watch your inbox for your beta invite.",
    privacyNote: "One invite email, plus launch news. Unsubscribe any time.",
    points: ["Free for the whole beta", "Plus free for your first year", "Invites sent weekly"],
    askName: true,
  },
  footer: {
    blurb: "Kettle helps households plan money calmly.",
    columns: [
      { title: "Product", links: [{ label: "Features", href: "#features" }, { label: "Pricing", href: "#pricing" }, { label: "FAQ", href: "#faq" }] },
      { title: "Company", links: [{ label: "All templates", href: "/" }, { label: "Join the beta", href: "#waitlist" }] },
    ],
    legal: "© 2027 Kettle Finance (placeholder company). All rights reserved.",
  },
} satisfies LandingContent;
