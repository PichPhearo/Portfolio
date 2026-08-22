export type HardSkill = {
  id: string;
  name: string;
  percentage: number;
  color: string;
  logoSlug: string;
  description: string;
};

export type SoftSkill = {
  id: string;
  name: string;
  icon: string;
  description: string;
};

export const hardSkills: HardSkill[] = [
  {
    id: "react",
    name: "React",
    percentage: 90,
    color: "#22d3ee",
    logoSlug: "react",
    description:
      "SPA architecture, hooks, context, and 3D integration with React Three Fiber.",
  },
  {
    id: "html",
    name: "HTML",
    percentage: 95,
    color: "#f97316",
    logoSlug: "html5",
    description:
      "Semantic HTML5, accessibility-first layouts, and SEO-friendly structure.",
  },
  {
    id: "css",
    name: "CSS",
    percentage: 90,
    color: "#0ea5e9",
    logoSlug: "css",
    description:
      "Responsive design, TailwindCSS, animations, and complex layouts.",
  },
  {
    id: "javascript",
    name: "JavaScript",
    percentage: 92,
    color: "#eab308",
    logoSlug: "javascript",
    description:
      "Modern ES features, async patterns, state management, and tooling.",
  },
  {
    id: "typescript",
    name: "TypeScript",
    percentage: 85,
    color: "#2269c5ff",
    logoSlug: "typescript",
    description: "TypeScript help to prevent bugs in the application",
  },
  {
    id: "php",
    name: "PHP",
    percentage: 80,
    color: "#a855f7",
    logoSlug: "php",
    description:
      "Backend logic, templating, and integration with MySQL and Laravel.",
  },
  {
    id: "laravel",
    name: "Laravel",
    percentage: 82,
    color: "#ef4444",
    logoSlug: "laravel",
    description: "REST APIs, authentication, MVC structure, and Eloquent ORM.",
  },
  {
    id: "python",
    name: "Python",
    percentage: 78,
    color: "#22c55e",
    logoSlug: "python",
    description: "AI integration, scripting, and data processing pipelines.",
  },
  {
    id: "fastapi",
    name: "FastAPI",
    percentage: 70,
    color: "#036c0fff",
    logoSlug: "fastapi",
    description: "Built high-performance backend systems and RESTful APIs",
  },
];

export const softSkills: SoftSkill[] = [
  {
    id: "communication",
    name: "Communication",
    icon: "🗣",
    description:
      "Clear written and verbal communication with teammates, stakeholders, and non-technical clients.",
  },
  {
    id: "problem-solving",
    name: "Problem Solving",
    icon: "🧠",
    description:
      "Breaking complex problems into small shippable pieces with a focus on real user impact.",
  },
  {
    id: "collaboration",
    name: "Collaboration",
    icon: "🤝",
    description:
      "Pair programming, code reviews, and async collaboration using Git and modern tooling.",
  },
  {
    id: "ownership",
    name: "Ownership",
    icon: "🚀",
    description:
      "Taking responsibility from idea to production, monitoring, and iterating on feedback.",
  },
  {
    id: "adaptability",
    name: "Adaptability",
    icon: "🔄",
    description:
      "Thriving in dynamic environments, adjusting to new project scopes, workflows, and technologies easily.",
  },
  {
    id: "willingness-to-learn",
    name: "Willingness to Learn",
    icon: "📚",
    description:
      "Continuously expanding knowledge, exploring new tools, and rapidly adopting modern frameworks.",
  },
];
