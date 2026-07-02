import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "anasayfa" },
  { to: "/hakkimda", label: "hakkımda" },
  { to: "/projeler", label: "projeler" },
  { to: "/iletisim", label: "iletişim" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <NavLink to="/" className="font-display text-lg font-semibold">
          süleyman<span className="text-signal">.</span>dev
        </NavLink>
        <ul className="flex gap-6 font-mono text-sm">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end
                className={({ isActive }) =>
                  isActive ? "text-signal" : "text-muted hover:text-inktext transition-colors"
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}