import ProjectPageShell from "../../components/ProjectPageShell";

export default function QaOtomasyonCase() {
  return (
    <ProjectPageShell
      slug="qa-otomasyon-case"
      title="QA Otomasyon Case — Testinium"
      role="Kişisel proje"
      status="repo"
      description="Testinium için hazırlanan, C#, Selenium WebDriver ve NUnit kullanılarak Page Object Model (POM) mimarisiyle yazılmış bir test otomasyon çalışması. Amaç sadece testi geçirmek değil, mühendislik sürecini adım adım göstermekti — commit geçmişi bunun kanıtı."
      features={[
        "Page Object Model mimarisiyle sayfa/locator ayrımı",
        "JSON dosyasından (users.json) data-driven test verisi okuma",
        "DriverFactory ile tarayıcı yönetimi merkezi hale getirildi",
        "Başarılı ve hatalı giriş senaryoları için ayrı test case'ler",
      ]}
      architecture="Proje altyapı (DriverFactory, BasePage) → sayfa nesneleri (POM) → veri yönetimi (JSON) → testler sırasıyla katman katman inşa edildi; her adım ayrı bir commit ile kayıt altına alındı."
      stack={["C#", "Selenium", "NUnit", "POM"]}
      repo="https://github.com/sualt/StudyCaseTestinium"
      live={null}
      images={[]}
    />
  );
}