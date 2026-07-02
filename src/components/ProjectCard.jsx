import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import StatusPill from "./StatusPill";

const MotionLink = motion(Link);

export const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export default function ProjectCard({ project }) {
  return (
    <MotionLink
      to={`/projeler/${project.slug}`}
      variants={cardVariants}
      whileHover={{ y: -4, borderColor: "#12B8A6" }}
      transition={{ duration: 0.2 }}
      className="group flex flex-col gap-3 rounded-lg border border-ink/10 bg-white/50 p-5"
    >
      <div className="flex items-center justify-between">
        <span className="mono-tag text-muted">~/projects/{project.slug}</span>
        <StatusPill status={project.status} />
      </div>
      <h3 className="font-display text-lg font-semibold group-hover:text-signal transition-colors">
        {project.title}
      </h3>
      <p className="text-sm text-inktext/80">{project.summary}</p>
      <div className="mt-1 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span key={tech} className="mono-tag rounded border border-ink/10 px-2 py-0.5 text-muted">
            {tech}
          </span>
        ))}
      </div>
    </MotionLink>
  );
}