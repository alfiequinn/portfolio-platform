import { Roadmap } from "@/components/Roadmap";

export default function Home() {
  return (
    <main>
      <h1 className="text-3xl font-bold">Alfie Quinn</h1>
      <p className="mt-4 max-w-prose">
        Graduate software engineering portfolio. I’m building this platform to
        showcase projects, document decisions, and demonstrate self-hosting and DevOps.
      </p>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Projects</h2>
        <ul className="mt-2 list-inside list-disc">
          <li>Portfolio Platform (this site)</li>
          <li>Bus Web App (in progress)</li>
          <li>3D Printer Monitoring & Mods</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Roadmap</h2>
        <p className="mt-1 text-sm opacity-80">Where AQ-Base is right now.</p>
        <Roadmap />
      </section>
    </main>
  );
}
