const skills = {
  Diller: ["Python", "C#", "PHP", "JavaScript", "Visual C++"],
  Frontend: ["React.js", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  Backend: ["ASP.NET MVC", "Laravel", "Node.js"],
  Mobil: ["Flutter"],
  Veritabanı: ["MS SQL Server", "SQL", "Firebase"],
};

export default function About() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <p className="mono-tag text-signal">~/hakkimda</p>
      <h1 className="mt-2 text-3xl font-semibold">Merhaba, ben Süleyman.</h1>
      <p className="mt-6 leading-relaxed text-inktext/85">
        Python, C#, .NET, React ve Flutter ile ölçeklenebilir, kullanıcı odaklı
        web ve mobil uygulamalar geliştiren bir full-stack developer'ım.
        Şu anda Software Persona'da frontend geliştirme stajımı sürdürüyor,
        4 gerçek müşteri projesi üzerinde çalışıyorum. Aynı zamanda İskenderun
        Teknik Üniversitesi'nde yazılım mühendisliği, algoritma tasarımı ve
        veri analitiği odaklı Bilgisayar Mühendisliği yüksek lisansımı sürdürüyorum.
      </p>

      <h2 className="mt-12 text-xl font-semibold">Deneyim</h2>
      <div className="mt-4 space-y-6 border-l border-ink/10 pl-5">
        <div>
          <p className="font-mono text-sm text-signal">Şub 2025 – devam ediyor</p>
          <p className="font-medium">Frontend Developer Intern — Software Persona</p>
          <p className="text-sm text-inktext/70">Next.js, Tailwind CSS ve Vercel ile 4 müşteri projesi.</p>
        </div>
        <div>
          <p className="font-mono text-sm text-signal">Kas 2024 – Nis 2025</p>
          <p className="font-medium">IT Systems Administrator — HRT Media Group</p>
          <p className="text-sm text-inktext/70">Donanım, yazılım, ağ ve kullanıcı desteği süreçlerinin tek sorumlusu.</p>
        </div>
        <div>
          <p className="font-mono text-sm text-signal">Tem 2020 – Ağu 2020</p>
          <p className="font-medium">Software Development Intern — Defne Belediyesi</p>
          <p className="text-sm text-inktext/70">ASP.NET MVC ile envanter takip otomasyon sistemi.</p>
        </div>
      </div>

      <h2 className="mt-12 text-xl font-semibold">Teknik yetkinlikler</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group}>
            <p className="mono-tag text-muted">{group}</p>
            <p className="mt-1 text-sm">{items.join(" · ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}