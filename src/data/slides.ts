export interface QuoteData {
  text: string;
  author: string;
}

export interface SlideData {
  title: string;
  subtitle?: string;
  content?: string[];
  variant:
    | "title"
    | "problem"
    | "value-proposition"
    | "underlying-magic"
    | "business-model"
    | "marketing"
    | "competition"
    | "team"
    | "financials"
    | "status"
    | "demo";
  quote?: string;
  quotes?: QuoteData[];
  author?: string;
}

export const slides: SlideData[] = [
  {
    title: "Fiona",
    subtitle: "The first gamified AI interview trainer built for the European job market.",
    variant: "title",
  },
  {
    title: "The Problem",
    subtitle:
      "Getting a job interview right is one of life's most stressful events. The tools to prepare for it are broken.",
    content: [
      "65% of job seekers rate the job search as a \"most stressful\" life activity",
      "The average job seeker goes through 6-10 interviews before landing an offer",
      "Existing prep tools are static, generic, and boring -- users quit after 2-3 sessions",
      "No tool exists in Swedish or any Nordic language",
    ],
    quotes: [
      {
        text: "The problem isn't a lack of study material -- it's staying motivated and understanding why you failed.",
        author: "Reddit, r/interviewpreparations",
      },
      {
        text: "I still love programming but I avoid interview prep because it feels like a chore with no payoff.",
        author: "Reddit, r/ADHD_Programmers",
      },
    ],
    variant: "problem",
  },
  {
    title: "The Solution",
    subtitle:
      "Fiona is the first gamified AI interview trainer built for the European job market.",
    content: [
      "Think Duolingo -- but for job interviews.",
      "Short daily sessions. Real AI mock interviews.",
      "Levels, streaks and XP that build momentum.",
      "Personalized to your target role.",
    ],
    quote:
      "Fiona turns the most anxiety-inducing part of the job search into something you actually want to do every day.",
    variant: "value-proposition",
  },
  {
    title: "The Product",
    subtitle: "Six core features that no single competitor offers today:",
    content: [
      "AI Mock Interviews",
      "Gamification Engine",
      "IQ Test Training",
      "Job Recommendations",
      "Freemium Model",
    ],
    variant: "underlying-magic",
  },
  {
    title: "Business Model",
    subtitle: "Freemium with premium tiers for power users and enterprise.",
    content: [
      "Revenue Model: Freemium SaaS with monthly/annual subscriptions",
      "Pricing Strategy: Free tier with 3 sessions/week, Pro at EUR 9.99/mo",
    ],
    variant: "business-model",
  },
  {
    title: "Marketing & Sales",
    subtitle: "Land-and-expand through the Nordic market, then scale across Europe.",
    content: [
      "Market Strategy: Launch in Sweden, expand to Nordics, then EU-wide",
      "Sales Channels: Direct-to-consumer, university partnerships, career services",
      "Customer Relationships: Community-driven retention with streaks & social features",
    ],
    variant: "marketing",
  },
  {
    title: "Market Size",
    subtitle:
      "Fiona sits at the intersection of three fast-growing markets.",
    content: [
      "Interview Prep Tools (global) -- $2.5B today → $6.3B by 2031",
      "AI Career Coaching (global) -- $4.2B today → $23.5B by 2034",
      "Gamification in EdTech (global) -- $3.7B today → $37.9B by 2035",
    ],
    quotes: [
      {
        text: "Sweden -- ~40,000 active job seekers, ~EUR4.8M annual revenue",
        author: "SOM Year 1-2",
      },
      {
        text: "Nordic region -- ~150,000 active job seekers, ~EUR18M annual revenue",
        author: "SOM Year 1-2",
      },
    ],
    variant: "financials",
  },
  {
    title: "Competition",
    subtitle: "No single competitor combines gamification + AI interviews + European focus.",
    content: [
      "Competitive Landscape: Pramp, Interviewing.io, Big Interview, Google Interview Warmup",
      "Differentiators: Gamification engine, Nordic language support, EU data compliance",
    ],
    variant: "competition",
  },
  {
    title: "Team",
    subtitle: "A tight-knit team that builds end-to-end -- from infrastructure to interface.",
    content: [
      "Full-stack engineers and designers who own every layer -- from systems architecture to pixel-perfect UI",
    ],
    variant: "team",
  },
  {
    title: "Demo",
    variant: "demo",
  },
];
