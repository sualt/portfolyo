import ProjectPageShell from "../../components/ProjectPageShell";

export default function OtoGaleriWeb() {
  return (
    <ProjectPageShell
      slug="oto-galeri-web"
      title="Oto Galeri — Web"
      role="Kişisel proje"
      status="live"
      description="Araç envanterini web üzerinden sergilemek için geliştirilen, React ve Vite tabanlı galeri uygulaması. Mobil versiyonundan (Flutter) bağımsız, tarayıcı odaklı bir deneyim sunuyor."
      features={[
        "React Router ile çok sayfalı gezinme",
        "Lucide ikon setiyle temiz, tutarlı arayüz",
        "Vercel üzerinde canlı deploy",
      ]}
      stack={["React", "Vite", "React Router", "Lucide Icons"]}
      repo="https://github.com/sualt/otogaleri"
      live="https://otogaleri-delta.vercel.app"
      images={[]}
    />
  );
}