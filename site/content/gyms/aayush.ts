import type { GymProfile } from "../types";

/**
 * Aayush Fitness Centre, Belagavi.
 * VERIFIED: name, address, email, hours (Google, Nov 2026), rating 5.0 / 345+ (Google, Nov 2026),
 * socials, publicly listed services (personal training, fat loss, yoga, TRX, strength/weight training).
 * OWNER TO CONFIRM: phone/WhatsApp (taken from Google Maps listing), programmes marked confirmed:false,
 * free-trial policy (copy.freeTrialConfirmed), all prices, trainers, testimonials.
 * Images are AI-generated representative images — replace with authentic gym photos.
 */
const profile: GymProfile = {
  slug: "aayush",
  demo: true,
  agency: { name: "DevCognix" },

  name: "Aayush Fitness Centre",
  shortName: "Aayush Fitness",
  logoText: ["AAYUSH", "FITNESS"],
  tagline: "Transform your body. Elevate your life.",
  description:
    "Aayush Fitness Centre in Tilakwadi, Belagavi offers personal training, strength and weight training, fat loss guidance, functional TRX training and yoga in a motivating environment.",

  siteOrigin: "https://devcognix27007.github.io",
  accent: "#FF5A1F",

  address: {
    street: "S V Road, Angol, Bhagya Nagar",
    locality: "Tilakwadi",
    city: "Belagavi",
    region: "Karnataka",
    postalCode: "590006",
    country: "IN",
    note: "Google listing: CTS 2543, S V Road, Angol",
  },
  mapsQuery: "Aayush Fitness Angol Belagavi",

  phone: { display: "+91 87926 71223", e164: "+918792671223", ownerToConfirm: true },
  whatsapp: "918792671223",
  email: "aayushningannavar@gmail.com",

  hours: [
    { label: "Mon – Sat", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "06:00", closes: "21:00" },
    { label: "Sunday", days: ["Sunday"], closed: true },
  ],
  hoursNote: "Hours as listed on Google. Holiday timings may vary — message us to confirm.",

  socials: {
    instagram: "https://www.instagram.com/aayush.fitness/",
    facebook: "https://www.facebook.com/p/Aayush-Fitness-100067440236774/",
  },

  rating: {
    value: 5.0,
    count: 345,
    countPlus: true,
    source: "Google",
    url: "https://www.google.com/maps/search/?api=1&query=Aayush+Fitness+Angol+Belagavi",
    asOf: "Nov 2026",
  },

  seo: {
    city: "Belagavi",
    keywords: [
      "gym in Belagavi",
      "gym in Tilakwadi",
      "fitness centre Belagavi",
      "personal trainer Belagavi",
      "weight training Belagavi",
      "yoga Belagavi",
      "TRX training Belagavi",
      "Aayush Fitness",
    ],
    titleSuffix: "Aayush Fitness Centre, Belagavi",
  },

  copy: {
    heroEyebrow: "Tilakwadi · Belagavi",
    heroHeadline: "Your fitness journey starts here.",
    heroSub:
      "Discover a better version of yourself with professional fitness guidance, structured training and a motivating environment at Aayush Fitness Centre, Belagavi.",
    ctaJoin: "Join Aayush Fitness",
    ctaVisit: "Book a Gym Visit",
    freeTrialConfirmed: false,
    ctaVisitFree: "Book a Free Gym Visit",
    finalHeadline: "Your stronger self is waiting.",
    finalPrimary: "Become a Member",
    finalSecondary: "Talk to Our Team",
    aboutLead:
      "A neighbourhood gym in Tilakwadi built around one idea: train with structure, with guidance, and with people who want you to show up again tomorrow.",
    aboutBody: [
      "Aayush Fitness Centre sits on S V Road in Angol, Belagavi. Members come in for strength and weight training, personal training, fat loss guidance, functional TRX work and yoga.",
      "Whether you are lifting for the first time or returning after a break, the floor team helps you find a starting point that suits you and a routine you can keep.",
    ],
    values: [
      { title: "Guidance", text: "Help on the floor so you train with purpose, not guesswork." },
      { title: "Structure", text: "Programmes that progress week to week instead of random workouts." },
      { title: "Environment", text: "A focused, motivating space where effort is respected." },
    ],
    ptIntro:
      "One-to-one sessions built around your goals, your schedule and your starting point. Your coach plans the work, teaches the technique and adjusts as you progress.",
    ptPoints: [
      { title: "An initial conversation", text: "We talk through your goals, routine, training history and anything you would like us to keep in mind." },
      { title: "A plan made for you", text: "Sessions structured around strength, conditioning, mobility or weight management — whatever you are working towards." },
      { title: "Technique first", text: "Learn to move well and lift safely before the load goes up." },
      { title: "Regular check-ins", text: "Your plan is reviewed and adjusted as you go." },
    ],
  },

  programmes: [
    {
      slug: "strength-and-conditioning",
      name: "Strength & Conditioning",
      confirmed: true,
      short: "Build a stronger, more capable body with structured barbell, dumbbell and machine work.",
      intro:
        "Strength training is the foundation of most good fitness routines. This programme focuses on the big movement patterns — squat, hinge, push, pull and carry — progressed sensibly over time.",
      includes: ["Compound lifts with coaching on technique", "Progressive loading week to week", "Conditioning finishers", "Mobility and warm-up routines"],
      suitedFor: ["Beginners who want to learn to lift properly", "Regular gym-goers wanting more structure", "Anyone training for everyday strength"],
      image: "/gyms/aayush/deadlift-silhouette.webp",
      imageAlt: "Silhouette of an athlete setting up for a barbell deadlift in a dark gym",
    },
    {
      slug: "muscle-building",
      name: "Muscle Building",
      confirmed: false,
      short: "Hypertrophy-focused weight training with planned volume, splits and recovery.",
      intro:
        "For members who want to build muscle, training is organised into planned splits with the right mix of volume, effort and rest. Ask the team how this is set up at the gym.",
      includes: ["Weekly training splits", "Free-weight and machine exercises", "Guidance on tracking your lifts", "General recovery habits"],
      suitedFor: ["Members focused on physique goals", "Lifters ready for a structured split"],
      image: "/gyms/aayush/pullup-silhouette.webp",
      imageAlt: "Back view silhouette of a person gripping a pull-up bar under warm light",
    },
    {
      slug: "weight-management",
      name: "Weight Management",
      confirmed: true,
      short: "Fat-loss focused training that combines strength work, conditioning and consistent habits.",
      intro:
        "Fat-loss support at the gym pairs structured training with simple, sustainable habits. Results vary from person to person; the focus is on consistency you can keep.",
      includes: ["A mix of strength and cardio sessions", "Conditioning circuits", "Habit and routine check-ins", "Guidance on staying consistent"],
      suitedFor: ["Members starting a fat-loss journey", "Anyone wanting a sustainable routine"],
      image: "/gyms/aayush/battle-ropes.webp",
      imageAlt: "Silhouette of an athlete working with battle ropes in a hazy gym",
    },
    {
      slug: "personal-training",
      name: "Personal Training",
      confirmed: true,
      short: "One-to-one coaching with a plan built entirely around you.",
      intro:
        "Personal training gives you a coach's full attention — planning, technique, motivation and accountability in every session.",
      includes: ["Initial goals conversation", "A personalised plan", "Hands-on technique coaching", "Regular progress reviews"],
      suitedFor: ["Complete beginners", "Members with specific goals", "Anyone who trains better with accountability"],
      image: "/gyms/aayush/barbell.webp",
      imageAlt: "Loaded barbell resting on a squat rack with chalk dust in warm light",
    },
    {
      slug: "functional-training",
      name: "Functional Training",
      confirmed: true,
      short: "TRX suspension work, kettlebells and bodyweight movements for real-world strength.",
      intro:
        "Functional training builds strength, balance and control through movements you use every day. TRX suspension training is part of what the gym offers.",
      includes: ["TRX suspension exercises", "Kettlebell and bodyweight circuits", "Core and stability work", "Movement quality drills"],
      suitedFor: ["Members wanting variety", "Anyone building core strength and control"],
      image: "/gyms/aayush/trx-silhouette.webp",
      imageAlt: "Silhouette of a person performing a TRX suspension row",
    },
    {
      slug: "cardio-and-endurance",
      name: "Cardio & Endurance",
      confirmed: false,
      short: "Improve your stamina with structured cardio sessions and interval work.",
      intro:
        "Cardio training on treadmills, bikes and through interval circuits, planned to build stamina gradually. Ask the team about the cardio equipment available.",
      includes: ["Steady-state cardio sessions", "Interval training", "Gradual progression"],
      suitedFor: ["Members building stamina", "Anyone pairing cardio with strength work"],
      image: "/gyms/aayush/cardio-zone.webp",
      imageAlt: "Row of treadmills and exercise bikes in a dimly lit cardio zone",
    },
    {
      slug: "general-fitness",
      name: "General Fitness",
      confirmed: false,
      short: "A balanced routine of strength, cardio and mobility for everyday health and energy.",
      intro: "A well-rounded routine for members who simply want to feel fitter and more active, with guidance from the floor team.",
      includes: ["Full-body sessions", "Mix of strength and cardio", "Mobility work"],
      suitedFor: ["First-time gym members", "Anyone returning after a break"],
      image: "/gyms/aayush/kettlebells.webp",
      imageAlt: "Kettlebells, a medicine ball and a jump rope on a rubber gym floor",
    },
    {
      slug: "yoga-and-flexibility",
      name: "Yoga & Flexibility",
      confirmed: true,
      short: "Yoga sessions for mobility, flexibility, balance and recovery.",
      intro: "Yoga complements strength training by improving mobility and balance. Ask the team about current yoga timings.",
      includes: ["Guided yoga sessions", "Mobility and flexibility work", "Breathing and relaxation"],
      suitedFor: ["Members of all levels", "Lifters wanting better mobility"],
      image: "/gyms/aayush/yoga-silhouette.webp",
      imageAlt: "Silhouette of a person in a warrior yoga pose in front of a window",
    },
  ],

  memberships: [
    { name: "Monthly", blurb: "Flexible access, month to month." },
    { name: "Quarterly", blurb: "Three months to build a solid routine." },
    { name: "Half-Yearly", blurb: "Six months of consistent training.", highlight: true },
    { name: "Annual", blurb: "A full year of commitment to yourself." },
    { name: "Personal Training", blurb: "One-to-one coaching, planned around you." },
  ],
  membershipNote: "Plans and pricing change from time to time. Message us and the team will share current options.",

  trainers: [],
  testimonials: [],

  heroImage: "/gyms/aayush/hero-gym.webp",
  heroImageAlt: "Modern gym floor with squat racks and dumbbells under warm accent lighting",
  ogImage: "/gyms/aayush/og.jpg",

  gallery: [
    { src: "/gyms/aayush/hero-gym.webp", alt: "Wide view of a gym floor with racks and dumbbells", caption: "Training floor", representative: true },
    { src: "/gyms/aayush/deadlift-silhouette.webp", alt: "Athlete silhouette at the start of a deadlift", caption: "Strength", representative: true, tall: true },
    { src: "/gyms/aayush/dumbbells.webp", alt: "Rack of hexagonal dumbbells", caption: "Free weights", representative: true },
    { src: "/gyms/aayush/battle-ropes.webp", alt: "Athlete silhouette with battle ropes", caption: "Conditioning", representative: true },
    { src: "/gyms/aayush/trx-silhouette.webp", alt: "Person doing a TRX row", caption: "Functional training", representative: true, tall: true },
    { src: "/gyms/aayush/cardio-zone.webp", alt: "Treadmills and bikes in a cardio area", caption: "Cardio", representative: true },
    { src: "/gyms/aayush/barbell.webp", alt: "Loaded barbell on a rack", caption: "Barbell work", representative: true },
    { src: "/gyms/aayush/pullup-silhouette.webp", alt: "Person gripping a pull-up bar", caption: "Bodyweight", representative: true, tall: true },
    { src: "/gyms/aayush/kettlebells.webp", alt: "Kettlebells and a medicine ball on the floor", caption: "Kettlebells", representative: true },
    { src: "/gyms/aayush/yoga-silhouette.webp", alt: "Person in a yoga pose", caption: "Yoga", representative: true },
  ],

  blog: [
    {
      slug: "first-week-at-the-gym",
      title: "Your first week at the gym: a calm, simple plan",
      excerpt: "Nervous about starting? Here is a simple way to approach your first few sessions.",
      date: "2026-12-01",
      readMins: 4,
      draft: true,
      image: "/gyms/aayush/hero-gym.webp",
      imageAlt: "Empty gym floor with racks under warm light",
      body: [
        { p: "Starting at a new gym can feel like a lot. The good news: your first week does not need to be perfect. It needs to be repeatable." },
        { h2: "Start with three sessions" },
        { p: "Aim for three sessions in your first week with a rest day between them. That is enough to learn the space and build the habit without leaving you too sore to come back." },
        { h2: "Keep each session simple" },
        { ul: ["A 5–10 minute warm-up", "Four or five full-body exercises", "Two or three easy sets of each", "A few minutes of easy cardio or stretching to finish"] },
        { h2: "Ask for help early" },
        { p: "Ask the floor team to show you how equipment is set up and how an exercise should feel. Learning good technique early is far easier than fixing habits later." },
        { p: "If you have a medical condition or an injury, check with your doctor before starting a new exercise routine." },
      ],
    },
    {
      slug: "warm-up-basics",
      title: "Warm-up basics: 10 minutes that make every session better",
      excerpt: "A short, sensible warm-up helps you move better through the rest of your workout.",
      date: "2026-12-03",
      readMins: 3,
      draft: true,
      image: "/gyms/aayush/kettlebells.webp",
      imageAlt: "Kettlebells and a jump rope on a rubber floor",
      body: [
        { p: "A warm-up prepares your body for the work ahead. It does not have to be long or complicated." },
        { h2: "A simple structure" },
        { ul: ["3–5 minutes of light cardio such as brisk walking or cycling", "Mobility for hips, shoulders and upper back", "A few lighter practice sets of your first exercise"] },
        { h2: "Listen to your body" },
        { p: "Some days you will need a little longer to feel ready. That is normal. Use the warm-up to check in with how you feel before adding load." },
      ],
    },
    {
      slug: "consistency-over-intensity",
      title: "Consistency over intensity: building a routine that lasts",
      excerpt: "The best routine is the one you can keep doing. A few ideas to make training a habit.",
      date: "2026-12-05",
      readMins: 4,
      draft: true,
      image: "/gyms/aayush/dumbbells.webp",
      imageAlt: "Dumbbells on a rack fading into shadow",
      body: [
        { p: "Big, intense starts are exciting, but they are hard to keep up. Steady routines tend to win over months and years." },
        { h2: "Make it easy to show up" },
        { ul: ["Pick fixed training days and times", "Pack your bag the night before", "Start sessions you can finish even on a tired day"] },
        { h2: "Track simply" },
        { p: "Write down what you did each session. Seeing your progress — more reps, a little more weight, better technique — is a strong motivator." },
        { h2: "Rest is part of training" },
        { p: "Sleep and rest days help you come back ready. If something hurts beyond normal training soreness, ease off and seek professional advice." },
      ],
    },
  ],

  integrations: {
    // Set to the platform URL, e.g. "https://your-platform.example.com/api/enquiries", to post forms to the CRM.
    apiEndpoint: undefined,
  },

  legal: { lastUpdated: "2026-12-10", jurisdiction: "Belagavi, Karnataka, India" },
};

export default profile;
