import ProjectPageShell from "../../components/ProjectPageShell";

export default function ZamanYonetimiApp() {
  return (
    <ProjectPageShell
      slug="zaman-yonetimi-app"
      title="Time Management App"
      role="Kişisel proje"
      status="case-study"
      description="Flutter ile geliştirilen mobil bir zaman yönetimi uygulaması. Günlük planlama, not alma ve üretkenlik analitiği bir arada."
      features={[
        "Günlük planlama ve yapılacaklar listesi",
        "Not alma ve hatırlatıcılar",
        "Grafiksel üretkenlik analitiği",
      ]}
      stack={["Flutter"]}
      repo={null}
      live={null}
      images={[]}
    />
  );
}