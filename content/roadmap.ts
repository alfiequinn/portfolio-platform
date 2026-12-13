// The live roadmap shown on the home page. Update statuses and items here and the site follows.

export type PhaseStatus = "complete" | "in-progress" | "next" | "planned";

export type RoadmapItem = {
  label: string;
  done?: boolean;
};

export type RoadmapPhase = {
  title: string;
  emoji: string; // themed icon for the phase; status is shown by the step's style
  goal: string;
  status: PhaseStatus;
  items: RoadmapItem[];
};

export const roadmap: RoadmapPhase[] = [
  {
    title: "Foundations",
    emoji: "🧱",
    goal: "Create a stable base I can build off.",
    status: "complete",
    items: [
      { label: "Repo structure", done: true },
      { label: "Next.js app running", done: true },
      { label: "Clear navigation", done: true },
      { label: "Projects treated as data", done: true },
      { label: "Blog content rendering correctly", done: true },
    ],
  },
  {
    title: "Content & Presentation",
    emoji: "🎨",
    goal: "Make the site feel alive and worth visiting.",
    status: "in-progress",
    items: [
      { label: "Blog images", done: true },
      { label: "Blog readability", done: true },
      { label: "AQ-Base rebrand and site-wide styling", done: true },
      { label: "Working tags" },
      { label: "Project pages that tell a story" },
      { label: "Connecting blog posts and projects" },
    ],
  },
  {
    title: "Deployment & Operations",
    emoji: "🚀",
    goal: "Get a working website online, and show DevOps and system thinking.",
    status: "next",
    items: [
      { label: "Production build passing (fix tsconfig and lint errors)" },
      { label: "Dockerisation" },
      { label: "Self-hosting on Debian" },
      { label: "Cloudflare Tunnel and the alfiequinn.com domain" },
      { label: "(Optional) CI pipeline" },
    ],
  },
  {
    title: "Real Applications",
    emoji: "🧩",
    goal: "Show problem-solving depth with substantive projects.",
    status: "planned",
    items: [
      { label: "Bus web app MVP" },
      { label: "A.I. project integration" },
      { label: "3D printer project documentation" },
      { label: "Real-world debugging writeups" },
    ],
  },
  {
    title: "Tooling & Automation",
    emoji: "🛠️",
    goal: "Reduce friction and show product thinking.",
    status: "planned",
    items: [
      { label: "Internal blog authoring tool" },
      { label: "Image upload helper" },
      { label: "Publishing automation (maybe FastAPI)" },
    ],
  },
  {
    title: "Hardware Integration & Experiments",
    emoji: "🔌",
    goal: "Tie software and hardware together.",
    status: "planned",
    items: [
      { label: "Printer camera feed" },
      { label: "Monitoring UI" },
      { label: "Security UI" },
    ],
  },
];
