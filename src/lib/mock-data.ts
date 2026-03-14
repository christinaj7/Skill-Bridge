export const MOCK_SKILLS = [
  { id: "1", name: "React", type: "Frontend" },
  { id: "2", name: "Next.js", type: "Frontend" },
  { id: "3", name: "Node.js", type: "Backend" },
  { id: "4", name: "TypeScript", type: "Language" },
  { id: "5", name: "PostgreSQL", type: "Database" },
  { id: "6", name: "Tailwind CSS", type: "Frontend" },
  { id: "7", name: "Prisma", type: "ORM" },
];

export const MOCK_TASKS = [
  {
    id: "t1",
    title: "Build a Landing Page",
    description: "Create a modern, responsive landing page for a new SaaS product using Next.js and Tailwind.",
    budget: 50,
    difficulty: 2,
    company: "TechStart Inc.",
    requirements: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "t2",
    title: "API Integration",
    description: "Integrate Stripe payments into an existing Express.js backend.",
    budget: 150,
    difficulty: 4,
    company: "FinFlow",
    requirements: ["Node.js", "Stripe API"],
  },
  {
    id: "t3",
    title: "UI Redesign",
    description: "Refactor existing dashboard UI for better accessibility and mobile responsiveness.",
    budget: 80,
    difficulty: 3,
    company: "GrowthX",
    requirements: ["React", "Tailwind CSS"],
  },
];
