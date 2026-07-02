import ProjectPageShell from "../../components/ProjectPageShell";

export default function OtoGaleriMobil() {
  return (
    <ProjectPageShell
      slug="oto-galeri-mobil"
      title="Oto Galeri Sistemi — Mobil"
      role="Kişisel proje"
      status="repo"
      description="Flutter ile geliştirilen, canlı bir API'den (wantapi.com) araç verisi çeken mobil katalog uygulaması. Ağ erişimi olmadığında yerel JSON verisine düşerek çalışmaya devam ediyor."
      features={[
        "Canlı API'den araç verisi çekme, erişilemezse yerel JSON'a düşme",
        "Grid görünümünde araç kataloğu",
        "Detay ekranına geçiş ve favori simülasyonu",
        "Arama filtresi",
        "Giriş ekranı veya misafir olarak devam etme seçeneği",
      ]}
      stack={["Flutter", "REST API"]}
      repo="https://github.com/sualt/oto_galeri_sistemi"
      live={null}
      images={[]}
    />
  );
}