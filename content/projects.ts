export type ProjectStatus = "planned" | "in-progress" | "completed";

export type Project = {
  slug: string;
  title: string;
  shortDescription: string;
  tech: string[];
  status: ProjectStatus;
  /** Longer write-up for the project page, one string per paragraph. */
  about?: string[];
  repoUrl?: string;
  liveUrl?: string;
};


export const projects: Project[] = [
  {
    slug: "portfolio-platform",
    title: "AQ-Base | Portfolio Platform",
    shortDescription: "My self-hosted portfolio and dev blog platform.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    status: "in-progress",
    about: [
      "The site you're reading right now. AQ-Base is my home on the web: a place to show off what I'm building, write up what went wrong along the way, and keep a record of the decisions behind it all.",
      "It's built with Next.js and Tailwind, with blog posts written in MDX. The end goal is to self-host it on my own hardware, which is where the Dell OptiPlex comes in.",
    ],
  },
  {
    slug: "bus-web-app",
    title: "Bus Web App",
    shortDescription: "A web app for bus times/routes (MVP in progress).",
    tech: ["Next.js", "TypeScript", "FastAPI", "Python"],
    status: "planned",
    about: [
      "A web app for checking bus times and routes, with a Next.js frontend and a Python FastAPI backend. It lives in its own repository, and the first goal is a simple working MVP.",
    ],
  },
  {
    slug: "3d-printer",
    title: "3D Printer Monitoring & Mods",
    shortDescription: "Hardware debugging and monitoring experiments.",
    tech: ["Raspberry Pi", "Linux"],
    status: "planned",
    about: [
      "My Ender 3, and everything I've done to it. This is where I'll write up the hardware debugging, the mods, and getting a Raspberry Pi set up to monitor prints remotely.",
    ],
  },
  {
    slug: "track-layout-generator",
    title: "Model Railway Track Layout Generator",
    shortDescription:
      "My dissertation: Monte Carlo tree search that builds model railway layouts from a box of track pieces.",
    tech: ["Python", "Monte Carlo Tree Search", "NetworkX", "Matplotlib"],
    status: "in-progress",
    about: [
      "After spending a frankly concerning number of sleepless hours trying to finish and write up my dissertation project in April 2025, my mind was so bogged down with little trains and their tracks that I could have thrown up a locomotive. After a long time not thinking about it, my mind healed, and the idea of going back started to seem quite interesting. I remember leaving quite a few stones unturned, with some potentially lucrative ideas in the works. Not sure how the master's student who took it on after me got on (unlucky), but I'm willing to give it a go. Here's a broader description of what we have so far.",
      "Give the program a box of model railway pieces (straights, curves and junctions) and it builds a track layout from them, one piece at a time. The aim is a layout that uses as many of the pieces as possible, leaves few loose ends, and forms decent-sized loops, rather than a tangle of dead ends.",
      "Under the hood it uses Monte Carlo tree search (MCTS), the same family of algorithm behind game-playing AIs like AlphaGo. Each placement is treated as a move in a game: the search tries thousands of random ways the layout could play out (10,000 by default), keeps track of which early moves tend to lead to good layouts, and gradually focuses on the most promising ones. Moves that would overlap or clip existing track are thrown out along the way.",
      "Each finished layout is scored out of 100 on three things: how many of the pieces it uses, how few open ends it leaves, and how big its loops are. The weighting between them can be tuned, and a big part of the dissertation was experimenting with those weights and the search settings, then plotting the results. Everything is written in Python, with NetworkX for finding loops and Matplotlib for drawing the layouts.",
    ],
  },
  {
    slug: "gaming-pc",
    title: "Custom-Built Gaming PC",
    shortDescription:
      "My self-built Ryzen and Radeon gaming rig, and the hunt for its crashes and GPU timeouts.",
    tech: ["Ryzen 7 5800X", "Radeon RX 7700 XT", "Windows 11", "HWiNFO", "WinDbg"],
    status: "in-progress",
    about: [
      "This project is a little less about building the PC and more about maintaining one. Since I built it, it has undergone a Theseus-level of upgrades, but along the road many software and hardware problems have arisen, and I'll be detailing the technological field of battle (and hair-pulling) here.",
    ],
  },
  {
    slug: "optiplex-server",
    title: "Dell OptiPlex Server",
    shortDescription:
      "A Dell OptiPlex turned home server, set to run Debian and host AQ-Base and my other apps.",
    tech: ["Debian", "Docker", "Cloudflare Tunnel"],
    status: "planned",
    about: [
      "What started out as £20 on Gumtree and a simple dream (of a modded Minecraft server) has turned into a (soon to be) Dockerised weapon of mass containerisation, which, God willing, you will be seeing this very page on (and so much more!).",
      "How far can we push 8 GB of DDR3 and the poor spider living in the PSU? Stick around to find out.",
    ],
  },
  {
    slug: "cooking-recipes",
    title: "Cooking Recipes",
    shortDescription: "Some cooking recipes I've done for fun.",
    tech: ["Cooking"],
    status: "in-progress",
    about: [
      "Every Christmas starts out with an optimistic look on life and an extremely hard and, frankly, too expensive recipe that I come up with. And like clockwork, every year after Christmas comes a promise to never do it again (until I forget the next year).",
      "Instead of simply forgetting, I thought I should record them here, akin to a cautionary tale. Most recipes are an over-the-top amalgamation of many other recipes and whatever the dudes at Fallow are up to this week. Join me for all the extras on the way!",
    ],
  },
];

