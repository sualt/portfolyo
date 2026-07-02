export default function Contact() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-20">
      <p className="mono-tag text-signal">~/iletisim</p>
      <h1 className="mt-2 text-3xl font-semibold">Birlikte çalışalım</h1>
      <p className="mt-4 text-inktext/80">
        Yeni bir proje, staj fırsatı ya da sadece merhaba demek için bana ulaşabilirsiniz.
      </p>

      <div className="mt-8 space-y-3 font-mono text-sm">
        <p>e-posta: <a href="mailto:slmnaltunok@gmail.com" className="text-signal">slmnaltunok@gmail.com</a></p>
        <p>telefon: +90 531 700 65 99</p>
        <p>konum: Hatay, Türkiye</p>
        <p>github: <a href="https://github.com/sualt" className="text-signal">github.com/sualt</a></p>
      </div>
    </section>
  );
}