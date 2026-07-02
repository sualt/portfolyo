import ProjectPageShell from "../../components/ProjectPageShell";

export default function LisansSatisApi() {
  return (
    <ProjectPageShell
      slug="lisans-satis-api"
      title="Lisans Satış API"
      role="Kişisel proje"
      status="repo"
      description="Laravel ile geliştirilen, dijital yazılım lisanslarının satışını ve doğrulamasını yöneten bir REST API. Hafif ve taşınabilir olması için SQLite ile çalışıyor."
      features={[
        "Laravel'in Eloquent ORM'i ile veri modelleme",
        "SQLite ile bağımlılığı düşük, taşınabilir kurulum",
        "REST API üzerinden lisans satış/doğrulama uç noktaları",
      ]}
      stack={["Laravel", "PHP", "SQLite"]}
      repo="https://github.com/sualt/lisans-projesi"
      live={null}
      images={[]}
    />
  );
}