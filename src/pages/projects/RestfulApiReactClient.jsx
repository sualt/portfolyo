import ProjectPageShell from "../../components/ProjectPageShell";

export default function RestfulApiReactClient() {
  return (
    <ProjectPageShell
      slug="restful-api-react-client"
      title="RestFulAPI + React Client"
      role="Kişisel proje"
      status="repo"
      description="Mülakatlarda 'full-stack örnek projem' olarak sunulmak üzere tasarlanmış bir referans proje: ASP.NET Core Web API + Entity Framework Core + MSSQL backend, React (Vite) frontend. Ürün verileri üzerinde uçtan uca CRUD akışını gösteriyor."
      features={[
        "Swagger (OpenAPI) ile otomatik API dokümantasyonu",
        "Entity Framework Core migration'ları ile veritabanı yönetimi",
        "Ürünler için GET / POST / PUT / DELETE uç noktaları",
        "React tarafında fetch ile listeleme, ekleme, düzenleme, silme akışı",
      ]}
      architecture="ASP.NET Core Web API repo kökünde çalışıyor; React istemcisi react-rest-client/ altında bağımsız bir Vite uygulaması olarak API'yi tüketiyor."
      stack={["ASP.NET Core", "Entity Framework Core", "MSSQL", "React", "Swagger"]}
      repo="https://github.com/sualt/RestFulAPI"
      live={null}
      roadmap="README'de sıradaki adımlar olarak JWT ile kimlik doğrulama/yetkilendirme, doğrulama ve hata yönetimi, sayfalama/filtreleme, Docker ile konteynerleştirme, GitHub Actions ile CI/CD ve xUnit/NUnit ile birim testleri planlanıyor."
      images={[]}
    />
  );
}