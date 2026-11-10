import type { LandingContent } from "./schema";

// All copy for the SaaS template. Testimonial names are placeholders: replace them with real, consented quotes.
export const saasContent = {
  slug: "saas",
  meta: {
    title: "Tessel — product analytics your whole team can read",
    description: "Tessel turns raw product events into answers anyone can understand. Live funnels, retention and alerts without SQL. Request early access.",
  },
  theme: "system",
  brand: { name: "Tessel" },
  nav: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  hero: {
    eyebrow: "Now in private beta",
    title: "Answers from your product data, in seconds.",
    subtitle: "Tessel connects to your events and builds the funnels, retention curves and alerts your team actually reads.",
    primaryCta: { label: "Request access", href: "#waitlist" },
    secondaryCta: { label: "How it works", href: "#story-1" },
    note: "SOC 2 Type II in progress. EU data residency available.",
  },
  story: {
    scene: { kind: "shapes" },
    posterAlts: [
      "A smooth iridescent liquid form in indigo, teal and coral, with two small droplets orbiting it",
      "The iridescent form rippling with stronger waves as the droplets drift outward",
      "The iridescent form twisted into a spiral, with the droplets in a wide orbit",
    ],
    steps: [
      { eyebrow: "Connect", title: "Every event, one model.", body: "Stream from your SDKs, warehouse or CDP. Tessel infers your schema and stitches users across devices automatically.", points: ["SDKs, warehouse or CDP", "Automatic schema inference", "Cross-device identity"] },
      { eyebrow: "Explore", title: "Ask in plain language.", body: "Type a question, get a chart. Every answer links to the query behind it, so analysts can check the work.", points: ["Natural-language queries", "Linked SQL for every chart", "Shareable dashboards"] },
    ],
  },
  highlights: [
    { value: "< 1 s", label: "Median query time" },
    { value: "20M", label: "Events / month on Team" },
    { value: "0", label: "SQL required" },
    { value: "EU · US", label: "Data residency" },
  ],
  features: {
    eyebrow: "Platform",
    title: "From raw events to decisions",
    subtitle: "Everything a product team needs to understand behaviour, without waiting on a data team.",
    items: [
      { icon: "bolt", title: "Live funnels", body: "See conversion update in real time as you ship changes." },
      { icon: "chart", title: "Retention curves", body: "Cohorts by signup date, plan or any property you track." },
      { icon: "spark", title: "Anomaly alerts", body: "Get a Slack message when a metric moves more than usual." },
      { icon: "layers", title: "Warehouse native", body: "Query Snowflake, BigQuery or Postgres in place. No copies." },
      { icon: "shield", title: "Granular access", body: "Row-level permissions and SSO with SCIM provisioning." },
      { icon: "globe", title: "EU or US hosting", body: "Choose where your data lives. Change regions any time." },
    ],
  },
  testimonials: {
    title: "Teams in the beta",
    items: [
      { quote: "Our PMs stopped filing data requests. They just ask Tessel and move on.", name: "Taylor Placeholder", role: "Head of Product, Example Co. (placeholder)" },
      { quote: "Setup took an afternoon. We had retention by cohort before the end of the day.", name: "Drew Example", role: "Engineering Lead, Sample Labs (placeholder)" },
      { quote: "The alerts caught a broken checkout step two hours after a deploy.", name: "Quinn Sample", role: "Growth Engineer, Demo Inc. (placeholder)" },
    ],
  },
  pricing: {
    title: "Pricing that scales with you",
    subtitle: "Start free, upgrade when the questions get bigger.",
    plans: [
      { name: "Starter", price: "$0", period: "per month", description: "For side projects.", features: ["1M events / month", "3 seats", "30-day history"], cta: "Start free", highlighted: false },
      { name: "Team", price: "$99", period: "per month", description: "For product teams.", features: ["20M events / month", "Unlimited seats", "Anomaly alerts"], cta: "Request access", highlighted: true },
      { name: "Enterprise", price: "Custom", period: "", description: "For regulated industries.", features: ["Unlimited events", "SSO & SCIM", "Dedicated support"], cta: "Talk to us", highlighted: false },
    ],
    note: "Beta teams get Team free for six months.",
  },
  faq: {
    title: "Questions, answered",
    items: [
      { question: "Do I need to change my tracking?", answer: "No. Tessel reads events from Segment, RudderStack, Snowplow, our own SDKs or straight from your warehouse." },
      { question: "Where is my data stored?", answer: "In your warehouse if you connect one, otherwise in our EU or US region. You choose at signup." },
      { question: "Is there a self-hosted option?", answer: "Enterprise customers can run the query engine in their own cloud account." },
      { question: "How do I get into the beta?", answer: "Request access below. We onboard a few teams every week and reply to every request." },
    ],
  },
  cta: {
    title: "Request early access",
    body: "We're onboarding a handful of teams every week. Tell us where to reach you.",
    buttonLabel: "Request access",
    successTitle: "Request received",
    successBody: "We'll be in touch within a few business days.",
    privacyNote: "We'll only contact you about Tessel access. Unsubscribe any time.",
    points: ["Six months of Team, free", "Hands-on onboarding call", "Reply within a few days"],
    askName: true,
  },
  footer: {
    blurb: "Tessel is product analytics for the whole team.",
    columns: [
      { title: "Product", links: [{ label: "Features", href: "#features" }, { label: "Pricing", href: "#pricing" }, { label: "FAQ", href: "#faq" }] },
      { title: "Company", links: [{ label: "All templates", href: "/" }, { label: "Request access", href: "#waitlist" }] },
    ],
    legal: "© 2027 Tessel Analytics (placeholder company). All rights reserved.",
  },
} satisfies LandingContent;
