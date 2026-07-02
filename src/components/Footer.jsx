export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink py-10 text-paper/70">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-6 text-center">
        <p className="font-mono text-xs">
          © {new Date().getFullYear()} Süleyman Altunok — Hatay, Türkiye
        </p>
        <div className="flex gap-4 font-mono text-xs">
          <a href="https://github.com/sualt" className="hover:text-signal">github</a>
          <a href="mailto:slmnaltunok@gmail.com" className="hover:text-signal">e-posta</a>
        </div>
      </div>
    </footer>
  );
}