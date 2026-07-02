import { Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import StatusPill from "./StatusPill";

export default function ProjectPageShell({
  slug,
  title,
  role,
  status,
  description,
  features = [],
  architecture,
  stack,
  repo,
  live,
  images = [],
  roadmap,
}) {
  if (!title) return <Navigate to="/projeler" replace />;

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mx-auto max-w-3xl px-6 py-20"
    >
      <Link to="/projeler" className="mono-tag text-signal">← projelere dön</Link>

      <div className="mt-4 flex items-center justify-between">
        <span className="mono-tag text-muted">~/projects/{slug}</span>
        <StatusPill status={status} />
      </div>

      <h1 className="mt-2 text-3xl font-semibold">{title}</h1>
      <p className="mt-2 text-inktext/60">{role}</p>

      <p className="mt-6 leading-relaxed text-inktext/85">{description}</p>

      {images.length > 0 && (
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {images.map((src, i) => (
            <motion.img
              key={src}
              src={src}
              alt={`${title} — ekran görüntüsü ${i + 1}`}
              loading="lazy"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: i * 0.08 }}
              className="w-full rounded-lg border border-ink/10 object-cover"
            />
          ))}
        </div>
      )}

      {features.length > 0 && (
        <div className="mt-8">
          <h2 className="mono-tag text-muted">öne çıkan özellikler</h2>
          <ul className="mt-3 space-y-2">
            {features.map((f, i) => (
              <motion.li
                key={f}
                initial={{ opacity: 0, x: -6 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: i * 0.05 }}
                className="flex gap-2 text-sm text-inktext/85"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                {f}
              </motion.li>
            ))}
          </ul>
        </div>
      )}

      {architecture && (
        <div className="mt-8">
          <h2 className="mono-tag text-muted">mimari</h2>
          <p className="mt-3 text-sm leading-relaxed text-inktext/80">{architecture}</p>
        </div>
      )}

      <div className="mt-8 flex flex-wrap gap-2">
        {stack.map((t) => (
          <span key={t} className="mono-tag rounded border border-ink/10 px-2 py-1 text-muted">{t}</span>
        ))}
      </div>

      {roadmap && (
        <div className="mt-8 rounded-lg border border-ink/10 bg-white/50 p-4">
          <h2 className="mono-tag text-muted">sıradaki adımlar</h2>
          <p className="mt-2 text-sm leading-relaxed text-inktext/75">{roadmap}</p>
        </div>
      )}

      <div className="mt-8 flex gap-4">
        {repo && (
          <a href={repo} className="rounded border border-ink/20 px-4 py-2 font-mono text-sm hover:border-signal hover:text-signal">
            GitHub'da gör
          </a>
        )}
        {live && (
          <a href={live} className="rounded bg-signal px-4 py-2 font-mono text-sm text-ink font-medium">
            canlı demo
          </a>
        )}
      </div>
    </motion.section>
  );
}