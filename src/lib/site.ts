export const site = {
  name: "Afro Stanley's Gym",
  shortName: "Afro Stanley's Gym",
  tagline: "Strength is built together.",
  location: "Utawala Complex, Eastern Bypass, Nairobi, Kenya",
  directions: "Utawala Complex, Eastern Bypass, Nairobi",
  phone: "+254 790 509670",
  phoneAlt: "+254 740 750394",
  whatsapp: "254790509670",
  instagram: "https://www.instagram.com/afro_stanleys_gym/",
  facebook: "https://www.facebook.com/",
  tiktok: "https://www.tiktok.com/",
  instagramLabel: "@afro_stanleys_gym",
  email: "info@afrostanleysgym.co.ke",
  hours:
    "Mon - Fri: 5:30 AM - 9:30 PM | Sat: 7:00 AM - 7:00 PM | Sun: 8:00 AM - 4:00 PM",
  description:
    "A welcoming fitness space built around strength training, high-energy group movement, personal coaching, and lasting consistency.",
};

type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Membership", href: "/membership" },
  { label: "Timetable", href: "/timetable" },
  { label: "Gallery", href: "/gallery" },
  {
    label: "More",
    href: "#more",
    children: [
      { label: "Why choose us", href: "/why-us" },
      { label: "Our team", href: "/team" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "Events", href: "/events" },
      { label: "FAQs", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const services = [
  {
    title: "Strength & Conditioning",
    category: "Strength",
    description:
      "Structured resistance training, free weights, and progressive strength blocks guided by attentive coaches.",
    image: "/images/gym/scene-03.jpg",
  },
  {
    title: "Group Fitness & Step",
    category: "Community",
    description:
      "High-energy group sessions where rhythm, teamwork, and shared momentum push everyone forward.",
    image: "/images/gym/scene-06.jpg",
  },
  {
    title: "Core & Floor Mobility",
    category: "Movement",
    description:
      "Mat-based core conditioning, bodyweight stability, and recovery mobility designed for everyday resilience.",
    image: "/images/gym/scene-05.jpg",
  },
  {
    title: "HIIT & Metabolic Burn",
    category: "Endurance",
    description:
      "Fast-paced intervals built to elevate stamina, burn calories efficiently, and sharpen athletic conditioning.",
    image: "/images/gym/scene-04.jpg",
  },
  {
    title: "Personal Coaching",
    category: "1-on-1 Focus",
    description:
      "Tailored one-on-one programming, form coaching, and accountability built around your personal milestones.",
    image: "/images/gym/scene-02.jpg",
  },
  {
    title: "Starter Onboarding",
    category: "Beginners",
    description:
      "A welcoming first-session walkthrough covering equipment orientation, goal setting, and your starting plan.",
    image: "/images/gym/scene-01.jpg",
  },
];

export const plans = [
  {
    name: "Day Access",
    note: "Single-Day Pass",
    detail:
      "Full floor access for a single drop-in session—ideal when testing the space or training on a flexible schedule.",
    featured: false,
  },
  {
    name: "Weekly Access",
    note: "7-Day Momentum",
    detail:
      "Train throughout the week with unrestricted gym access and entry into scheduled group movement sessions.",
    featured: false,
  },
  {
    name: "Monthly Membership",
    note: "Best for Consistency",
    detail:
      "Our flagship routine option—unlimited training access, group workouts, and steady progress tracking all month.",
    featured: true,
  },
  {
    name: "Personal Training",
    note: "1-on-1 Coaching",
    detail:
      "Dedicated coaching sessions customized to strength building, body transformation, or athletic conditioning.",
    featured: false,
  },
];

export const teamMembers = [
  {
    name: "Coach Stanley",
    role: "Founder & Head Strength Coach",
    specialty: "Strength Programming & Athletic Conditioning",
    bio: "Leads training culture at Afro Stanley's Gym with a focus on discipline, proper lifting mechanics, and welcoming every fitness level.",
    image: "/images/gym/scene-03.jpg",
    experience: "8+ Years Coaching",
  },
  {
    name: "Coach Grace W.",
    role: "Group Fitness & HIIT Lead",
    specialty: "High-Energy Group Classes & Endurance",
    bio: "Brings infectious energy to group floor workouts, step sessions, and metabolic conditioning designed to keep members showing up.",
    image: "/images/gym/scene-06.jpg",
    experience: "5+ Years Coaching",
  },
  {
    name: "Coach Brian K.",
    role: "Personal Trainer & Mobility Specialist",
    specialty: "Body Transformation & Functional Movement",
    bio: "Helps beginners and experienced lifters build sustainable routines, core stability, and measurable strength week after week.",
    image: "/images/gym/scene-04.jpg",
    experience: "6+ Years Coaching",
  },
  {
    name: "Coach Faith M.",
    role: "Core, Conditioning & Member Onboarding",
    specialty: "Beginner Foundations & Floor Conditioning",
    bio: "Guides new members through their first sessions so every visit feels structured, supportive, and confidence-building.",
    image: "/images/gym/scene-02.jpg",
    experience: "4+ Years Coaching",
  },
];

export const testimonialsList = [
  {
    name: "Kevin M.",
    tag: "Lost 9 kg in 14 Weeks",
    rating: 5,
    quote:
      "Walking into Afro Stanley's Gym changed how I look at training. The coaches actually pay attention to your form, and the group energy keeps you locked in even on tough days.",
    image: "/images/gym/scene-03.jpg",
  },
  {
    name: "Brenda N.",
    tag: "Group Fitness Regular",
    rating: 5,
    quote:
      "I started as a complete beginner nervous about weights. Within a few weeks I felt right at home—friendly trainers, zero intimidation, and real progress I can see and feel.",
    image: "/images/gym/scene-02.jpg",
  },
  {
    name: "Dennis O.",
    tag: "Strength & Conditioning",
    rating: 5,
    quote:
      "Hands down the best training vibe around. Every session is purposeful, the music and community push you past your limits, and consistency finally feels natural.",
    image: "/images/gym/scene-04.jpg",
  },
  {
    name: "Sharon K.",
    tag: "Core & Endurance",
    rating: 5,
    quote:
      "The evening group workouts are electric! You leave every class drenched in sweat, smiling, and proud that you showed up for yourself.",
    image: "/images/gym/scene-06.jpg",
  },
];

export const transformations = [
  {
    member: "Kevin M.",
    result: "-9 KG FAT LOSS",
    duration: "14 WEEKS",
    focus: "Strength + HIIT Conditioning",
    beforeImage: "/images/gym/scene-01.jpg",
    afterImage: "/images/gym/scene-03.jpg",
  },
  {
    member: "Brenda N.",
    result: "+LEAN STRENGTH",
    duration: "16 WEEKS",
    focus: "Group Movement + Core",
    beforeImage: "/images/gym/scene-05.jpg",
    afterImage: "/images/gym/scene-02.jpg",
  },
  {
    member: "Dennis O.",
    result: "+6 KG MUSCLE",
    duration: "20 WEEKS",
    focus: "1-on-1 Personal Coaching",
    beforeImage: "/images/gym/scene-06.jpg",
    afterImage: "/images/gym/scene-04.jpg",
  },
];

export const upcomingEvents = [
  {
    title: "Saturday Crew Sweat & Step Challenge",
    date: "Every Saturday • 8:30 AM",
    location: "Main Training Floor",
    tag: "Community Workout",
    description:
      "An all-levels high-energy group session combining step aerobics, functional circuits, and team finishers.",
    image: "/images/gym/scene-06.jpg",
  },
  {
    title: "Strength & Form Clinic",
    date: "First Wednesday of the Month • 6:00 PM",
    location: "Free Weights Zone",
    tag: "Coaching Workshop",
    description:
      "Hands-on coaching on squat, deadlift, and press mechanics to help members lift heavier and safer.",
    image: "/images/gym/scene-03.jpg",
  },
  {
    title: "30-Day Consistency Reset",
    date: "Monthly Intake • Open Now",
    location: "Afro Stanley's Gym",
    tag: "Transformation Track",
    description:
      "Four weeks of structured workouts, check-ins, and accountability designed to lock in your routine.",
    image: "/images/gym/scene-04.jpg",
  },
];

export const timetableSchedule: Record<
  string,
  {
    time: string;
    title: string;
    coach: string;
    zone: string;
    type: "strength" | "hiit" | "core" | "group" | "coaching";
  }[]
> = {
  Monday: [
    {
      time: "06:00 AM",
      title: "Strength & Barbell Foundations",
      coach: "Coach Stanley",
      zone: "Main Floor",
      type: "strength",
    },
    {
      time: "09:00 AM",
      title: "Core & Floor Mobility",
      coach: "Coach Faith",
      zone: "Studio Floor",
      type: "core",
    },
    {
      time: "05:30 PM",
      title: "HIIT Metabolic Burn",
      coach: "Coach Grace",
      zone: "Main Floor",
      type: "hiit",
    },
    {
      time: "07:00 PM",
      title: "Upper Body & Conditioning",
      coach: "Coach Brian",
      zone: "Weights Zone",
      type: "strength",
    },
  ],
  Tuesday: [
    {
      time: "06:30 AM",
      title: "Cardio & Endurance Circuit",
      coach: "Coach Grace",
      zone: "Main Floor",
      type: "hiit",
    },
    {
      time: "10:00 AM",
      title: "Beginner Onboarding & Form",
      coach: "Coach Faith",
      zone: "Training Zone",
      type: "coaching",
    },
    {
      time: "05:30 PM",
      title: "Full-Body Group Sweat",
      coach: "Coach Brian",
      zone: "Studio Floor",
      type: "group",
    },
    {
      time: "07:00 PM",
      title: "Abs, Core & Stability",
      coach: "Coach Stanley",
      zone: "Studio Floor",
      type: "core",
    },
  ],
  Wednesday: [
    {
      time: "06:00 AM",
      title: "Lower Body Strength",
      coach: "Coach Stanley",
      zone: "Main Floor",
      type: "strength",
    },
    {
      time: "09:30 AM",
      title: "Active Mobility & Stretch",
      coach: "Coach Faith",
      zone: "Studio Floor",
      type: "core",
    },
    {
      time: "05:30 PM",
      title: "Step & Rhythm Aerobics",
      coach: "Coach Grace",
      zone: "Studio Floor",
      type: "group",
    },
    {
      time: "07:00 PM",
      title: "Functional Athlete Conditioning",
      coach: "Coach Brian",
      zone: "Main Floor",
      type: "hiit",
    },
  ],
  Thursday: [
    {
      time: "06:30 AM",
      title: "HIIT & Core Blast",
      coach: "Coach Grace",
      zone: "Main Floor",
      type: "hiit",
    },
    {
      time: "11:00 AM",
      title: "Personal Training Block",
      coach: "Coach Brian",
      zone: "Coaching Area",
      type: "coaching",
    },
    {
      time: "05:30 PM",
      title: "Push / Pull Strength",
      coach: "Coach Stanley",
      zone: "Weights Zone",
      type: "strength",
    },
    {
      time: "07:00 PM",
      title: "Group Floor Conditioning",
      coach: "Coach Faith",
      zone: "Studio Floor",
      type: "group",
    },
  ],
  Friday: [
    {
      time: "06:00 AM",
      title: "Total Body Power",
      coach: "Coach Stanley",
      zone: "Main Floor",
      type: "strength",
    },
    {
      time: "09:00 AM",
      title: "Core & Posture Reset",
      coach: "Coach Faith",
      zone: "Studio Floor",
      type: "core",
    },
    {
      time: "05:00 PM",
      title: "Friday Crew Finisher",
      coach: "Coach Grace",
      zone: "Main Floor",
      type: "group",
    },
  ],
  Saturday: [
    {
      time: "08:30 AM",
      title: "Saturday Crew Sweat & Step",
      coach: "All Coaches",
      zone: "Main Floor",
      type: "group",
    },
    {
      time: "10:30 AM",
      title: "Open Gym & Form Checks",
      coach: "Coach Brian",
      zone: "Weights Zone",
      type: "coaching",
    },
  ],
  Sunday: [
    {
      time: "09:00 AM",
      title: "Recovery Mobility & Stretch",
      coach: "Coach Faith",
      zone: "Studio Floor",
      type: "core",
    },
    {
      time: "10:30 AM",
      title: "Open Floor Conditioning",
      coach: "Coach Stanley",
      zone: "Main Floor",
      type: "strength",
    },
  ],
};

export const faqs = [
  {
    q: "Where is Afro Stanley's Gym located?",
    a: "We are located at Utawala Complex along Eastern Bypass, Nairobi. Message us on WhatsApp for quick entrance directions.",
  },
  {
    q: "How do I find out the current membership prices?",
    a: "Select any membership tier (Day, Weekly, Monthly, or Personal Training) and tap inquire to get instant rates and package inclusions on WhatsApp.",
  },
  {
    q: "Can beginners join?",
    a: "Yes! Our coaches guide beginners through equipment setup, safe movement mechanics, and a comfortable starting routine from day one.",
  },
  {
    q: "Do you offer group classes?",
    a: "Yes—our weekly timetable includes group step aerobics, HIIT circuits, core conditioning, and Saturday crew sessions.",
  },
  {
    q: "Can I work with a personal trainer?",
    a: "Absolutely. One-on-one personal training is available for strength building, weight loss, and structured body transformations.",
  },
  {
    q: "How do I book or make an inquiry?",
    a: "Click any WhatsApp button on this site—your selected option is pre-filled automatically so our team can assist you right away.",
  },
];

export const galleryImages = [
  "/images/gym/scene-06.jpg",
  "/images/gym/scene-01.jpg",
  "/images/gym/scene-02.jpg",
  "/images/gym/scene-03.jpg",
  "/images/gym/scene-04.jpg",
  "/images/gym/scene-05.jpg",
];
