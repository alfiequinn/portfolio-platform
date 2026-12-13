export type ProjectStatus = "planned" | "in-progress" | "completed";

export type Project = {
  slug: string;
  title: string;
  shortDescription: string;
  tech: string[];
  status: ProjectStatus;
  repoUrl?: string;
  liveUrl?: string;
};


export const projects: Project[] = [
  {
    slug: "portfolio-platform",
    title: "Portfolio Platform",
    shortDescription: "My self-hosted portfolio and dev blog platform.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    status: "in-progress",
  },
  {
    slug: "bus-web-app",
    title: "Bus Web App",
    shortDescription: "A web app for bus times/routes (MVP in progress).",
    tech: ["Next.js", "TypeScript", "FastAPI", "Python"],
    status: "planned",
  },
  {
    slug: "3d-printer",
    title: "3D Printer Monitoring & Mods",
    shortDescription: "Hardware debugging and monitoring experiments.",
    tech: ["Raspberry Pi", "Linux"],
    status: "planned",
  },
  {
    slug: "track-layout-generator",
    title: "Model Railway Track Layout Generator",
    shortDescription:
      "My dissertation: Monte Carlo tree search that builds model railway layouts from a box of track pieces.",
    tech: ["Python", "Monte Carlo Tree Search", "NetworkX", "Matplotlib"],
    status: "in-progress",
  },
  {
    slug: "gaming-pc",
    title: "Custom-Built Gaming PC",
    shortDescription:
      "My self-built Ryzen and Radeon gaming rig, and the hunt for its crashes and GPU timeouts.",
    tech: ["Ryzen 7 5800X", "Radeon RX 7700 XT", "Windows 11", "HWiNFO", "WinDbg"],
    status: "in-progress",
  },
  {
    slug: "optiplex-server",
    title: "Dell OptiPlex Server",
    shortDescription:
      "A Dell OptiPlex turned home server, set to run Debian and host AQ-Base and my other apps.",
    tech: ["Debian", "Docker", "Cloudflare Tunnel"],
    status: "planned",
  },
  {
    slug: "cooking-recipes",
    title: "Cooking Recipes",
    shortDescription: "Some cooking recipes I've done for fun.",
    tech: ["Cooking"],
    status: "in-progress",
  },
];

