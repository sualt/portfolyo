import ProjectPageShell from "../../components/ProjectPageShell";

export default function DepremRiskAnalizi() {
  return (
    <ProjectPageShell
      slug="deprem-risk-analizi"
      title="Deprem Risk Analizi"
      role="Ekip lideri — MSc çalışması"
      status="case-study"
      description="Pandas, NumPy ve Scikit-learn kullanılarak geliştirilen, İstanbul'daki binaların deprem riskini analiz eden bir veri bilimi projesi. 5 kişilik bir ekibe risk skorlama ve görselleştirme dashboard'ları için liderlik edildi."
      features={[
        "Bina verilerinden risk skoru üretme",
        "Pandas ve NumPy ile veri temizleme ve özellik mühendisliği",
        "Scikit-learn ile risk sınıflandırma modeli",
        "Risk dağılımını gösteren görselleştirme dashboard'ları",
      ]}
      stack={["Python", "Pandas", "NumPy", "Scikit-learn"]}
      repo={null}
      live={null}
      images={[]}
    />
  );
}