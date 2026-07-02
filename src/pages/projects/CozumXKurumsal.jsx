import ProjectPageShell from "../../components/ProjectPageShell";

export default function CozumXKurumsal() {
  return (
    <ProjectPageShell
      slug="cozumx-kurumsal"
      title="ÇözümX Kurumsal Website"
      role="FullStack Developer"
      status="live"
      description="ÇözümX için geliştirilen ve production'da yayında olan çok sayfalı kurumsal web sitesi. Next.js ile SEO-optimize, mobile-first bir mimari üzerine kuruldu."
      features={[
        "Çok sayfalı, dinamik hizmet sayfaları",
        "Animasyonlu istatistik sayaçları",
        "Teşvik (incentive) hesaplayıcı modülü",
        "WhatsApp CTA entegrasyonu",
        "Vercel üzerinde production deploy",
      ]}
      architecture="Next.js App Router ile sayfa bazlı yönlendirme, Tailwind CSS ile tasarım sistemi, Vercel'de otomatik CI/CD deploy."
      stack={["Next.js", "Tailwind CSS", "Vercel"]}
      repo="https://github.com/sualt/akt-kurumsal"
      live="https://cozumx.co"
      images={[]}
    />
  );
}