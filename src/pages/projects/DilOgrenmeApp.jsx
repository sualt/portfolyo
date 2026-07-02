import ProjectPageShell from "../../components/ProjectPageShell";

export default function DilOgrenmeApp() {
  return (
    <ProjectPageShell
      slug="dil-ogrenme-app"
      title="Foreign Language Learning App"
      role="Kişisel proje"
      status="case-study"
      description="Flutter ve Firebase ile geliştirilen, İngilizce, Almanca ve Arapça için kelime öğrenmeyi destekleyen bir uygulama."
      features={[
        "Günlük tekrar sistemi ve zorluk seviyeleri",
        "Quizler ile aktif öğrenme",
        "Sesli telaffuz desteği",
        "Firebase ile kullanıcı yönetimi ve bulut veri depolama",
      ]}
      stack={["Flutter", "Firebase"]}
      repo={null}
      live={null}
      images={[]}
    />
  );
}