import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import TerminalHero from "../components/TerminalHero";
import ProjectCard, { cardVariants } from "../components/ProjectCard";
import { getFeaturedProjects } from "../data/projects";

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export default function Home() {
  const featured = getFeaturedProjects();

  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 py-24 md:grid-cols-2 md:items-center">
          <div>
            <p className="mono-tag text-signal">full-stack developer</p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">
              Kullanılan sistemler kuruyorum,
              <br /> gösteriş için değil.
            </h1>
            <p className="mt-5 max-w-md text-paper/70">
              React, .NET, Python ve Flutter ile uçtan uca ürünler geliştiriyorum —
              bot'tan POS sistemine, kurumsal siteden test otomasyonuna kadar.
            </p>
            <div className="mt-8 flex gap-4">
              <Link to="/projeler" className="rounded bg-signal px-5 py-2.5 font-mono text-sm text-ink font-medium">
                projeleri gör
              </Link>
              <Link to="/iletisim" className="rounded border border-paper/30 px-5 py-2.5 font-mono text-sm">
                iletişime geç
              </Link>
            </div>
          </div>
          <TerminalHero />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="mb-8 flex items-baseline justify-between">
          <h2 className="text-2xl font-semibold">Öne çıkan projeler</h2>
          <Link to="/projeler" className="mono-tag text-signal">tümünü gör →</Link>
        </div>
        <motion.div
          className="grid gap-5 md:grid-cols-2"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </motion.div>
      </section>
    </>
  );
}