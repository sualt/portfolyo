import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const lines = [
  "$ whoami",
  "süleyman altunok — full-stack developer",
  "$ cat stack.json",
  '{ "core": ["React", "C#", ".NET", "Python", "Flutter"] }',
  "$ status",
  "MSc Computer Engineering · İskenderun Teknik Üniversitesi",
];

export default function TerminalHero() {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    if (visible >= lines.length) return;
    const t = setTimeout(() => setVisible((v) => v + 1), 420);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="rounded-lg border border-paper/15 bg-black/30 p-5 font-mono text-sm text-paper/90"
    >
      {lines.slice(0, visible).map((line, i) => (
        <p key={i} className={line.startsWith("$") ? "text-signal" : "text-paper/80"}>
          {line}
        </p>
      ))}
      {visible < lines.length && <span className="inline-block h-4 w-2 animate-pulse bg-signal" />}
    </motion.div>
  );
}