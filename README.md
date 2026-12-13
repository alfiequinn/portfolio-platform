# Portfolio Platform

My personal portfolio website and dev blog (AQ-Base).

## Goals
- Digital CV / portfolio site built with Next.js + TypeScript
- Dev blog stored in Git (MDX/Markdown) to document engineering decisions
- Self-hosted deployment on a Debian home server using Docker and Cloudflare Tunnel (planned)
- Space to showcase projects (Bus Web App, 3D printing monitoring & mods)

## Repo structure
The repo is a single Next.js app.

- `app/` - pages and routes
- `components/` - shared React components
- `content/blog/` - blog posts (MDX)
- `content/projects.ts` - project data shown on the site
- `content/roadmap.ts` - the live roadmap on the home page
- `lib/` - helpers, such as loading blog posts
- `public/` - static files and blog images

## Related repositories
Standalone projects live in their own repositories, so each one keeps its own stack, CI and deployment. The portfolio links out to them.

- [Bus Web App](https://github.com/alfiequinn/Bus-Web-App) - Next.js frontend with a Python FastAPI backend

## Tech Stack (Initial)
- Next.js (App Router, TypeScript)
- Tailwind CSS
- Git & Github

## Development
```bash
npm install
npm run dev
```
Roadmap isn't final and is subject to change!

# Current Roadmap
## Phase 1 - Foundations - Complete :white_check_mark:
**Goal: Create a stable base I can build off.**

- Repo structure
- Next.js app running
- Clear navigation
- Projects treated as data
- Blog content rendering correctly

## Phase 2 - Content & Presentation - In progress
**Goal: Make the site feel alive and worth visiting.**

- Blog polish (images :white_check_mark:, readability :white_check_mark:, working tags)
- AQ-Base rebrand and site-wide styling :white_check_mark:
- Project pages that tell a story
- Connecting blog posts and projects

## Phase 3 - Deployment & Operations - Next
**Goal: Get a working website online, and show DevOps and system thinking.**

- Production build passing (fix tsconfig and lint errors)
- Dockerisation
- Self-hosting on Debian
- Cloudflare Tunnel and the alfiequinn.com domain
- (Optional) CI pipeline

## Phase 4 - Real Applications
**Goal: Show problem-solving depth with substantive projects.**

- Bus web app MVP ([own repository](https://github.com/alfiequinn/Bus-Web-App))
- A.I. Project Integration
- 3D printer project documentation
- Real-world debugging writeups

## Phase 5 - Tooling & Automation
**Goal: Reduce friction and show product thinking.**

- Internal blog authoring tool
- Image upload helper
- Publishing automation (maybe FastAPI)

## Phase 6 - Hardware Integration & Experiments
**Goal: Tie software + hardware together**

- Printer camera feed
- Monitoring UI
- Security UI

