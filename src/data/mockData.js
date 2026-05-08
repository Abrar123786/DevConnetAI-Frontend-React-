export const ATTENDEES = [
  { id: 1, name: "Priya Sharma",  role: "ML Engineer",      company: "DeepMind",  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya&backgroundColor=b6e3f4",  skills: ["PyTorch","LLMs","Python","RAG"],                   bio: "Building next-gen AI systems. Love hackathons and open-source.",           match: 94, online: true,  github: "#", linkedin: "#", interests: ["AI Safety","NLP","Robotics"]            },
  { id: 2, name: "Arjun Mehta",   role: "Full Stack Dev",   company: "Vercel",    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun&backgroundColor=c0aede",  skills: ["React","Next.js","Go","Postgres"],                 bio: "Ex-Stripe engineer. Ship fast, iterate faster.",                         match: 87, online: true,  github: "#", linkedin: "#", interests: ["Dev Tools","Web Perf","OSS"]            },
  { id: 3, name: "Sofia Chen",    role: "UI/UX Designer",   company: "Figma",     avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia&backgroundColor=ffd5dc",  skills: ["Figma","Motion","Design Systems","Framer"],        bio: "Designing delightful products. Obsessed with micro-interactions.",        match: 81, online: false, github: "#", linkedin: "#", interests: ["Design Systems","Accessibility","Motion"] },
  { id: 4, name: "Marcus Kim",    role: "Blockchain Dev",   company: "Coinbase",  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus&backgroundColor=d1f4d1", skills: ["Solidity","Rust","Web3.js","zkProofs"],            bio: "Building decentralised infra for the next internet.",                    match: 76, online: true,  github: "#", linkedin: "#", interests: ["DeFi","ZK","L2s"]                      },
  { id: 5, name: "Leila Hassan",  role: "Backend Engineer", company: "Stripe",    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Leila&backgroundColor=fde68a",  skills: ["Rust","Kafka","k8s","gRPC"],                       bio: "Payments infra nerd. 10× throughput or bust.",                           match: 72, online: false, github: "#", linkedin: "#", interests: ["Distributed Systems","Fintech","OSS"]    },
  { id: 6, name: "Ravi Patel",    role: "DevRel Engineer",  company: "Anthropic", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ravi&backgroundColor=c7d2fe",   skills: ["Claude API","Python","LangChain","Public Speaking"], bio: "Making AI accessible to every developer on the planet.",                match: 91, online: true,  github: "#", linkedin: "#", interests: ["AI/ML","Community","Education"]         },
];

export const CONVERSATIONS = [
  { id: 1, name: "Priya Sharma", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya&backgroundColor=b6e3f4", last: "Let's sync up at the hackathon?",       time: "2m",  unread: 2, online: true  },
  { id: 2, name: "Arjun Mehta",  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun&backgroundColor=c0aede", last: "Loved your talk on RAG pipelines!",    time: "14m", unread: 0, online: true  },
  { id: 3, name: "Marcus Kim",   avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus&backgroundColor=d1f4d1",last: "Check out my zkEVM repo",               time: "1h",  unread: 1, online: false },
];

export const MESSAGES = [
  { id: 1, sender: "them", text: "Hey! Saw your project on AI-powered code review. Incredible work 🔥",             time: "10:02 AM" },
  { id: 2, sender: "me",   text: "Thanks so much! It uses Claude under the hood. What are you hacking on?",          time: "10:04 AM" },
  { id: 3, sender: "them", text: "Building a real-time collab tool for distributed teams. Let's grab coffee!",       time: "10:06 AM" },
  { id: 4, sender: "me",   text: "Absolutely! The AI Summit track starts at 2 pm, catch you there?",                 time: "10:07 AM" },
];

export const AI_TIPS = [
  "Ask about their recent project — it's easier than asking what they 'do'.",
  "Mention a shared skill to break the ice in under 5 seconds.",
  "Exchange GitHub handles before LinkedIn — it signals builder culture.",
  "Bring value first: share a resource related to their interest.",
];

export const TRENDING_TECH = ["Claude API","Rust","Next.js 15","WebGPU","Bun","Effect-TS","PGVector","Supabase"];

export const ICEBREAKERS = [
  "What's the craziest bug you've ever shipped to prod?",
  "If you could add one feature to your favourite dev tool, what would it be?",
  "What's a contrarian tech opinion you'll actually defend?",
  "Which open-source project changed how you think about software?",
];

export const STATS = [
  { label: "Attendees",         value: 1240 },
  { label: "Connections Made",  value: 3870 },
  { label: "Projects Started",  value: 214  },
  { label: "Events This Month", value: 28   },
];

export const TOP_SKILLS = [
  { skill: "Python", pct: 78 },
  { skill: "React",  pct: 64 },
  { skill: "Rust",   pct: 42 },
  { skill: "LLMs",   pct: 71 },
  { skill: "k8s",    pct: 38 },
];

export const AI_SUGGESTIONS = [
  "Ask about their hackathon project 🚀",
  "Share a resource on RAG pipelines 📄",
  "Propose a 15-min coffee chat ☕",
  "Compliment their open-source work ✨",
];

export const FEATURES = [
  { icon: "brain",    title: "AI Matchmaking",      desc: "Our model analyses skills, interests, and goals to surface your highest-value connections in real time." },
  { icon: "zap",      title: "Instant Icebreakers", desc: "Never stare at a badge again. Get context-aware conversation starters generated on the fly."             },
  { icon: "trending", title: "Crowd Intelligence",  desc: "See what technologies are hot in the room, trending skills, and community energy scores."                },
  { icon: "sparkles", title: "Smart Scheduling",    desc: "Block time with your top matches before the event — slots fill fast."                                    },
];

export const TESTIMONIALS = [
  { name: "Amara Osei",  role: "CTO @ Horizon Labs",  text: "DevConnect AI is the reason I found my co-founder. The match score was 91% — it was scary accurate.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amara&backgroundColor=fde68a"  },
  { name: "Daniel Park", role: "Senior SWE @ Stripe", text: "I used to hate networking. Now I show up knowing exactly who to meet and what to say.",                avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Daniel&backgroundColor=b6e3f4" },
];
