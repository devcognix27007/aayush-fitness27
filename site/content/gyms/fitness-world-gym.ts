import type { GymProfile } from "../types";

/**
 * Fitness World Gym, Kuvempu Nagar / Hanuman Nagar, Belagavi.
 * VERIFIED (Google Maps / Justdial, Dec 2026): name, address, hours, rating 4.8 / 269 reviews,
 * services gym/strength training, aerobics, personal training; listed as established 2017 and women-owned (Justdial).
 * Visitor reviews mention clean equipment, a friendly atmosphere, personal attention and RO drinking water (paraphrased, nobody named).
 * OWNER TO CONFIRM: phone/WhatsApp (+91 79967 42294, from public listings), email (none known), yoga availability,
 * membership plans and prices, trainers, testimonials, photos. No Instagram/Facebook/website known.
 * Images are AI-generated representative images (no faces, no text) — replace with authentic gym photos.
 */
const IMG = "/gyms/fitness-world-gym";

const profile: GymProfile = {
  slug: "fitness-world-gym",
  demo: true,
  agency: { name: "DevCognix" },

  name: "Fitness World Gym",
  shortName: "Fitness World",
  logoText: ["FITNESS", "WORLD"],
  tagline: "Show up. Train well. Feel at home.",
  description:
    "Fitness World Gym in Kuvempu Nagar, Belagavi offers strength and gym training, aerobics and personal training in a clean, friendly neighbourhood gym near Hindalga Ganesh Temple.",

  siteOrigin: "https://devcognix27007.github.io",
  accent: "#2DD4BF",

  address: {
    street: "Hanji Complex, Double Road, behind Hindalga Ganesh Temple, Kuvempu Nagar",
    locality: "Hanuman Nagar",
    city: "Belagavi",
    region: "Karnataka",
    postalCode: "590019",
    country: "IN",
    note: "Behind Hindalga Ganesh Temple, Double Road",
  },
  geo: { lat: 15.8690822, lng: 74.4884073 },
  mapsQuery: "Fitness World Gym, Hanji Complex, Double Road, Kuvempu Nagar, Belagavi",

  phone: { display: "+91 79967 42294", e164: "+917996742294", ownerToConfirm: true },
  whatsapp: "917996742294",
  // email unknown — site shows "Email: to be confirmed"

  hours: [
    { label: "Mon – Sat · Morning", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "06:00", closes: "12:00" },
    { label: "Mon – Sat · Evening", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "16:00", closes: "21:00" },
    { label: "Sunday", days: ["Sunday"], opens: "07:00", closes: "11:00" },
  ],
  hoursNote: "Hours as listed publicly. Holiday timings may vary — message us to confirm.",

  socials: {},

  rating: {
    value: 4.8,
    count: 269,
    countPlus: false,
    source: "Google",
    url: "https://www.google.com/maps/search/?api=1&query=Fitness+World+Gym+Hanji+Complex+Double+Road+Belagavi",
    asOf: "Dec 2026",
  },

  seo: {
    city: "Belagavi",
    keywords: [
      "gym in Belagavi",
      "gym in Kuvempu Nagar",
      "gym in Hanuman Nagar Belagavi",
      "gym near Hindalga Ganesh Temple",
      "aerobics Belagavi",
      "personal trainer Belagavi",
      "Fitness World Gym Belagavi",
    ],
    titleSuffix: "Fitness World Gym, Belagavi",
  },

  copy: {
    heroEyebrow: "Kuvempu Nagar · Belagavi",
    heroHeadline: "Your neighbourhood gym.",
    heroSub:
      "Strength training, aerobics and personal training on Double Road, Belagavi — in a clean, friendly gym where you get real attention on the floor.",
    ctaJoin: "Join Fitness World",
    ctaVisit: "Book a Gym Visit",
    freeTrialConfirmed: false,
    ctaVisitFree: "Book a Free Gym Visit",
    finalHeadline: "Your next session starts here.",
    finalPrimary: "Become a Member",
    finalSecondary: "Talk to Our Team",
    aboutLead:
      "A neighbourhood gym behind Hindalga Ganesh Temple, built around clean equipment, a friendly floor and attention for every member.",
    aboutBody: [
      "Fitness World Gym sits in Hanji Complex on Double Road, Kuvempu Nagar. Members come in for strength and gym training, aerobics and personal training.",
      "Its public listing describes it as women-owned and running since 2017. Visitors often mention well-kept equipment, a welcoming atmosphere, personal attention from the team, and small touches like RO drinking water.",
    ],
    values: [
      { title: "Clean & cared for", text: "Visitors often mention equipment that is kept clean and in good order." },
      { title: "Friendly floor", text: "A welcoming, motivating atmosphere — whether it is your first day or your hundredth." },
      { title: "Personal attention", text: "Members speak of getting real attention and guidance from the team." },
    ],
    ptIntro:
      "One-to-one sessions built around your goals, your schedule and your starting point. Ask the team how personal training is set up at the gym.",
    ptPoints: [
      { title: "An initial conversation", text: "Talk through your goals, routine, training history and anything you would like the coach to keep in mind." },
      { title: "A plan for you", text: "Sessions shaped around what you are working towards — strength, fitness or a healthier routine." },
      { title: "Technique first", text: "Learn to move well and lift safely before the load goes up." },
      { title: "Keep in touch", text: "Your coach can adjust the plan as you go." },
    ],
  },

  programmes: [
    {
      slug: "strength-and-gym-training",
      name: "Strength & Gym Training",
      confirmed: true,
      short: "Free weights and gym training to build everyday strength, with help on the floor.",
      intro:
        "The core of the gym: strength and weight training for beginners and regulars alike. Ask the team to show you how equipment is set up and how to get started.",
      includes: ["Free-weight and machine exercises", "Guidance on technique", "Help structuring your routine", "Warm-up and mobility basics"],
      suitedFor: ["Beginners learning to lift", "Regular gym-goers", "Anyone wanting everyday strength"],
      image: `${IMG}/deadlift-silhouette.webp`,
      imageAlt: "Silhouette of an athlete setting up for a barbell deadlift in a dark gym",
    },
    {
      slug: "aerobics",
      name: "Aerobics",
      confirmed: true,
      short: "Energetic aerobics sessions to build stamina and keep training fun.",
      intro:
        "Aerobics is one of the gym's listed services — a lively way to work on stamina and coordination. Message the team for current session timings.",
      includes: ["Guided aerobic workouts", "Rhythm and coordination work", "Stamina building", "Cool-down and stretching"],
      suitedFor: ["Members who enjoy group energy", "Anyone building stamina", "Members of all levels"],
      image: `${IMG}/battle-ropes.webp`,
      imageAlt: "Silhouette of an athlete working with battle ropes in a hazy gym",
    },
    {
      slug: "personal-training",
      name: "Personal Training",
      confirmed: true,
      short: "One-to-one coaching with a plan built around you.",
      intro:
        "Personal training gives you a coach's full attention — planning, technique, motivation and accountability in every session.",
      includes: ["Initial goals conversation", "A personalised plan", "Hands-on technique coaching", "Plan adjustments as you go"],
      suitedFor: ["Complete beginners", "Members with specific goals", "Anyone who trains better with accountability"],
      image: `${IMG}/barbell.webp`,
      imageAlt: "Loaded barbell resting on a squat rack with chalk dust in warm light",
    },
    {
      slug: "yoga",
      name: "Yoga",
      confirmed: false,
      short: "Ask about availability.",
      intro: "Yoga may be available at the gym — ask the team about availability and timings.",
      includes: ["Mobility and flexibility work", "Breathing and relaxation"],
      suitedFor: ["Members of all levels", "Lifters wanting better mobility"],
      image: `${IMG}/yoga-silhouette.webp`,
      imageAlt: "Silhouette of a person in a warrior yoga pose in front of a window",
    },
  ],

  memberships: [
    { name: "Gym Membership", blurb: "Strength and gym training on the floor. Ask about current plan durations.", highlight: true },
    { name: "Aerobics", blurb: "Aerobics sessions — ask about timings and options." },
    { name: "Personal Training", blurb: "One-to-one coaching, planned around you." },
  ],
  membershipNote: "Plans and pricing change from time to time. Message us and the team will share current options.",

  trainers: [],
  testimonials: [],

  heroImage: `${IMG}/hero-gym.webp`,
  heroImageAlt: "Gym floor with squat racks and dumbbells under warm accent lighting",
  ogImage: `${IMG}/og.jpg`,

  gallery: [
    { src: `${IMG}/hero-gym.webp`, alt: "Wide view of a gym floor with racks and dumbbells", caption: "Training floor", representative: true },
    { src: `${IMG}/deadlift-silhouette.webp`, alt: "Athlete silhouette at the start of a deadlift", caption: "Strength", representative: true, tall: true },
    { src: `${IMG}/dumbbells.webp`, alt: "Rack of hexagonal dumbbells", caption: "Free weights", representative: true },
    { src: `${IMG}/battle-ropes.webp`, alt: "Athlete silhouette with battle ropes", caption: "Conditioning", representative: true },
    { src: `${IMG}/barbell.webp`, alt: "Loaded barbell on a rack", caption: "Barbell work", representative: true },
    { src: `${IMG}/pullup-silhouette.webp`, alt: "Person gripping a pull-up bar", caption: "Bodyweight", representative: true, tall: true },
    { src: `${IMG}/kettlebells.webp`, alt: "Kettlebells and a medicine ball on the floor", caption: "Training tools", representative: true },
  ],

  blog: [
    {
      slug: "first-week-at-the-gym",
      title: "Your first week at the gym: a calm, simple plan",
      excerpt: "Nervous about starting? Here is a simple way to approach your first few sessions.",
      date: "2026-12-10",
      readMins: 4,
      draft: true,
      image: `${IMG}/hero-gym.webp`,
      imageAlt: "Empty gym floor with racks under warm light",
      body: [
        { p: "Starting at a new gym can feel like a lot. The good news: your first week does not need to be perfect. It needs to be repeatable." },
        { h2: "Start with three sessions" },
        { p: "Aim for three sessions in your first week with a rest day between them. That is enough to learn the space and build the habit." },
        { h2: "Keep each session simple" },
        { ul: ["A 5–10 minute warm-up", "Four or five full-body exercises", "Two or three easy sets of each", "A few minutes of easy movement or stretching to finish"] },
        { h2: "Ask for help early" },
        { p: "Ask the team to show you how equipment is set up and how an exercise should feel." },
        { p: "If you have a medical condition or an injury, check with your doctor before starting a new exercise routine." },
      ],
    },
    {
      slug: "consistency-over-intensity",
      title: "Consistency over intensity: building a routine that lasts",
      excerpt: "The best routine is the one you can keep doing. A few ideas to make training a habit.",
      date: "2026-12-10",
      readMins: 3,
      draft: true,
      image: `${IMG}/dumbbells.webp`,
      imageAlt: "Dumbbells on a rack fading into shadow",
      body: [
        { p: "Big, intense starts are exciting, but they are hard to keep up. Steady routines tend to win over months and years." },
        { h2: "Make it easy to show up" },
        { ul: ["Pick fixed training days — morning or evening slot", "Pack your bag the night before", "Start sessions you can finish even on a tired day"] },
        { h2: "Rest is part of training" },
        { p: "Sleep and rest days help you come back ready. If something hurts beyond normal training soreness, ease off and seek professional advice." },
      ],
    },
  ],

  integrations: { apiEndpoint: undefined },

  legal: { lastUpdated: "2026-12-10", jurisdiction: "Belagavi, Karnataka, India" },
};

export default profile;
