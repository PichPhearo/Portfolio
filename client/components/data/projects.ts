import Badminton_admin from "@/Images/Badminton_admin.jpg";
import Badminton_home from "@/Images/Badminton_home.jpg";
import Badminton_shop from "@/Images/Badminton_shop.jpg";
import Pos_admin from "@/Images/Pos_admin.jpg";
import Pos_barista from "@/Images/Pos_barista.jpg";
import Pos_cashier from "@/Images/Pos_cashier.jpg";
import Portfolio_home from "@/Images/Portfolio_home.jpg";
import Portfolio_about from "@/Images/Portfolio_about.jpg";
import Portfolio_project from "@/Images/Portfolio_project.jpg";
import Tracer from "@/Images/Tracer.jpg";
import Tracer_dashboard from "@/Images/Tracer_dashboard.jpg";
import Tracer_users from "@/Images/Tracer_users.jpg";

export type Project = {
  id: string;
  name: string;
  techStack: string;
  description: string;
  githubUrl: string;
  liveUrl: string;
  thumbnail: string;
  screenshots: { image: string; title: string }[];
};

export const projects: Project[] = [
  {
    id: "ecommerce-ai",
    name: "E‑Commerce Platform",
    techStack: "React • Laravel • MySQL",
    description:
      "Full‑stack commerce experience with secure checkout and AI‑powered product recommendations.",
    githubUrl: "https://github.com/PichPhearo/Aero-badminton-shop",
    liveUrl: "https://ecommerce-ai-demo.example.com",
    thumbnail: Badminton_home,
    screenshots: [
      { image: Badminton_home, title: "Home page" },
      { image: Badminton_shop, title: "Shopping page" },
      { image: Badminton_admin, title: "Admin page" },
    ],
  },
  {
    id: "portfolio-3d",
    name: "Immersive 3D Portfolio",
    techStack: "React • Three.js • Framer Motion • TailwindCSS",
    description:
      "Interactive 3D environment that presents skills and projects as floating holographic panels.",
    githubUrl: "https://github.com/PichPhearo/Portfolio",
    liveUrl: "https://3d-portfolio-demo.example.com",
    thumbnail: Portfolio_home,
    screenshots: [
      { image: Portfolio_home, title: "Home page" },
      { image: Portfolio_project, title: "Projects page" },
      { image: Portfolio_about, title: "About page" },
    ],
  },
  {
    id: "pos_system",
    name: "Coffee Shop POS System",
    techStack: "Laravel • Blade • MySQL",
    description:
      "POS system for coffee shop to managing sales, inventory, and customer data.",
    githubUrl: "https://github.com/PichPhearo/Coffee-pos-system",
    liveUrl: "https://analytics-demo.example.com",
    thumbnail: Pos_admin,
    screenshots: [
      { image: Pos_admin, title: "Admin page" },
      { image: Pos_cashier, title: "Cashier page" },
      { image: Pos_barista, title: "Barista page" },
    ],
  },
  {
    id: "issue_tracking_system",
    name: "Issue Tracking System",
    techStack: "React • Laravel • Postgresql",
    description:
      "Issue tracking system for Project Lead to assign task for Developer and Quality Assurance.",
    githubUrl: "https://github.com/PichPhearo/IssueTrackingSystem",
    liveUrl: "https://issue-tracking-system-alpha.vercel.app/",
    thumbnail: Tracer,
    screenshots: [
      { image: Tracer, title: "Issue Section" },
      { image: Tracer_dashboard, title: "Dashboard Section" },
      { image: Tracer_users, title: "Users Section" },
    ],
  },
];
