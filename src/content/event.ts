import type { LandingContent } from "./schema";

// All copy for the event / launch countdown template. Update hero.countdown.startsAt for your date.
// Testimonial names are placeholders: replace them with real, consented quotes.
export const eventContent = {
  slug: "event",
  meta: {
    title: "Ignite 2027 — a one-day launch event for builders",
    description: "Ignite is a one-day online event with product launches, live demos and talks from people shipping real things. Save your seat.",
  },
  theme: "dark",
  brand: { name: "Ignite" },
  nav: [
    { label: "Agenda", href: "#features" },
    { label: "Tickets", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  hero: {
    eyebrow: "Online · March 18, 2027",
    title: "Ignite 2027",
    subtitle: "One day of launches, live demos and honest talks from teams shipping real products.",
    primaryCta: { label: "Save my seat", href: "#waitlist" },
    secondaryCta: { label: "What to expect", href: "#story-1" },
    countdown: {
      startsAt: "2027-03-18T16:00:00Z",
      label: "Doors open in",
      liveLabel: "We're live — join the stream",
      location: "Streaming worldwide · 16:00 UTC",
    },
  },
  story: {
    scene: { kind: "typography", word: "IGNITE" },
    posterAlts: [
      "The word IGNITE built from glowing 3D dots",
      "The IGNITE dots rippling in a wave",
      "The IGNITE dots scattering into a field of light",
    ],
    steps: [
      { eyebrow: "Launches", title: "Twelve launches, one stage.", body: "Teams reveal what they've been building, with live demos instead of slides. Every launch includes a Q&A.", points: ["12 live product launches", "Demos, not slides", "Q&A after every launch"] },
      { eyebrow: "Community", title: "Meet people who ship.", body: "Hallway-track video rooms, office hours with speakers and a build challenge that runs the whole day.", points: ["Hallway-track video rooms", "Speaker office hours", "All-day build challenge"] },
    ],
  },
  highlights: [
    { value: "12", label: "Live launches" },
    { value: "3", label: "Tracks" },
    { value: "8 h", label: "Of programming" },
    { value: "Free", label: "To watch" },
  ],
  features: {
    eyebrow: "Agenda",
    title: "What happens on the day",
    subtitle: "Eight hours, three tracks, all times in UTC. Recordings are available to every registered attendee.",
    items: [
      { icon: "spark", title: "16:00 · Opening keynote", body: "The state of indie launches, with the numbers nobody usually shares." },
      { icon: "bolt", title: "17:00 · Launch block one", body: "Six teams, ten minutes each, live demos only." },
      { icon: "users", title: "18:30 · Office hours", body: "Small-group video rooms with speakers and mentors." },
      { icon: "layers", title: "19:30 · Launch block two", body: "Six more launches, from hardware to developer tools." },
      { icon: "wave", title: "21:00 · Build challenge demos", body: "See what attendees built during the day." },
      { icon: "calendar", title: "22:00 · Closing & awards", body: "Community picks, a few surprises and the date for next year." },
    ],
  },
  testimonials: {
    title: "From last year's attendees",
    items: [
      { quote: "The best launch day I've attended. Every demo was live and nothing felt staged.", name: "Jamie Placeholder", role: "Attendee (placeholder)" },
      { quote: "I met my co-founder in an office-hours room. Not even joking.", name: "Robin Example", role: "Founder (placeholder)" },
      { quote: "Short talks, real numbers, zero fluff. I'm coming back.", name: "Alex Sample", role: "Product designer (placeholder)" },
    ],
  },
  pricing: {
    title: "Tickets",
    subtitle: "Free to watch. Upgrade to join the rooms and the build challenge.",
    plans: [
      { name: "Watch", price: "Free", period: "", description: "Stream every session.", features: ["Live main stage", "Chat", "Recordings for 7 days"], cta: "Save my seat", highlighted: false },
      { name: "Builder", price: "$29", period: "per person", description: "The full experience.", features: ["Everything in Watch", "Office-hours rooms", "Build challenge entry"], cta: "Get Builder", highlighted: true },
      { name: "Team", price: "$199", period: "up to 10 people", description: "Bring your team.", features: ["10 Builder tickets", "Private team room", "Recordings forever"], cta: "Get Team", highlighted: false },
    ],
    note: "Students and open-source maintainers: email us for a free Builder ticket.",
  },
  faq: {
    title: "Questions, answered",
    items: [
      { question: "Where does Ignite happen?", answer: "Online. You'll get a private link to the stream and video rooms the day before." },
      { question: "Will sessions be recorded?", answer: "Yes. Every registered attendee gets recordings, for 7 days on the free tier or forever on Team." },
      { question: "Can I launch at Ignite?", answer: "Applications for next year's launch blocks open after the event. Join the list to hear first." },
      { question: "What time zone is the agenda in?", answer: "All times are UTC. Your ticket email includes the agenda in your local time." },
    ],
  },
  cta: {
    title: "Save your seat",
    body: "Free registration. We'll send your link, the agenda in your time zone and a reminder an hour before.",
    buttonLabel: "Save my seat",
    successTitle: "Your seat is saved",
    successBody: "Look out for a confirmation email with your stream link.",
    privacyNote: "We'll only email you about Ignite. Unsubscribe any time.",
    points: ["Free to watch, worldwide", "Agenda in your time zone", "Reminder an hour before"],
    askName: true,
  },
  footer: {
    blurb: "Ignite is a yearly launch day for builders.",
    columns: [
      { title: "Event", links: [{ label: "Agenda", href: "#features" }, { label: "Tickets", href: "#pricing" }, { label: "FAQ", href: "#faq" }] },
      { title: "More", links: [{ label: "All templates", href: "/" }, { label: "Save my seat", href: "#waitlist" }] },
    ],
    legal: "© 2027 Ignite Events (placeholder company). All rights reserved.",
  },
} satisfies LandingContent;
