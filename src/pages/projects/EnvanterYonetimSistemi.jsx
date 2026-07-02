import ProjectPageShell from "../../components/ProjectPageShell";

export default function EnvanterYonetimSistemi() {
  return (
    <ProjectPageShell
      slug="envanter-yonetim-sistemi"
      title="Inventory Management System"
      role="Software Development Intern — Defne Belediyesi"
      status="case-study"
      description="ASP.NET MVC, C# ve SQL Server ile geliştirilen, belediyenin donanım ve varlık takibini dijitalleştiren bir envanter otomasyon sistemi."
      features={[
        "Donanım takibi ve varlık ataması",
        "Rol tabanlı yetkilendirme",
        "Entity Framework ile veritabanı erişimi",
        "Raporlama modülleri",
      ]}
      stack={["ASP.NET MVC", "C#", "Entity Framework", "SQL Server"]}
      repo={null}
      live={null}
      images={[]}
    />
  );
}