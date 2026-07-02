export const projects = [
  { slug: "cozumx-kurumsal", title: "ÇözümX Kurumsal Website", summary: "Teşvik hesaplayıcı ve WhatsApp CTA entegrasyonlu, SEO odaklı kurumsal site.", stack: ["Next.js", "Tailwind CSS", "Vercel"], status: "live", featured: true },
  { slug: "oto-galeri-web", title: "Oto Galeri — Web", summary: "Araç envanteri için modern, filtrelenebilir galeri arayüzü.", stack: ["React", "Vite", "React Router"], status: "live", featured: true },
  { slug: "kantin-yonetim-sistemi", title: "Kantin Yönetim Sistemi", summary: "Satış, iade, stok ve raporlama içeren tam kapsamlı POS benzeri sistem.", stack: ["Node.js", "Express", "React", "JWT"], status: "repo", featured: true },
  { slug: "telegram-doviz-botu", title: "Telegram Döviz Botu", summary: "Clean Architecture ile yazılmış, üyelik planlı döviz sorgu botu.", stack: [".NET 8", "Clean Architecture", "Blazor"], status: "repo", featured: true },
  { slug: "restful-api-react-client", title: "RestFulAPI + React Client", summary: "ASP.NET Core Web API ve React istemcisiyle uçtan uca CRUD örneği.", stack: ["ASP.NET Core", "EF Core", "MSSQL", "React"], status: "repo" },
  { slug: "lisans-satis-api", title: "Lisans Satış API", summary: "Dijital yazılım lisansı satışı için Laravel tabanlı REST API.", stack: ["Laravel", "PHP", "SQLite"], status: "repo" },
  { slug: "qa-otomasyon-case", title: "QA Otomasyon Case — Testinium", summary: "Page Object Model mimarisiyle yazılmış Selenium test otomasyonu.", stack: ["C#", "Selenium", "NUnit"], status: "repo" },
  { slug: "fizyoterapi-sitesi", title: "Fizyoterapi Web Sitesi", summary: "Framer Motion animasyonlarıyla zenginleştirilmiş klinik tanıtım sitesi.", stack: ["React", "Tailwind CSS", "Framer Motion"], status: "repo" },
  { slug: "oto-galeri-mobil", title: "Oto Galeri Sistemi — Mobil", summary: "Canlı API'den araç verisi çeken Flutter katalog uygulaması.", stack: ["Flutter", "REST API"], status: "repo" },
  { slug: "deprem-risk-analizi", title: "Deprem Risk Analizi", summary: "İstanbul'daki binaların sismik riskini modelleyen veri odaklı uygulama.", stack: ["Python", "Pandas", "Scikit-learn"], status: "case-study" },
  { slug: "zaman-yonetimi-app", title: "Time Management App", summary: "Günlük planlama, not alma ve üretkenlik analitiği içeren Flutter uygulaması.", stack: ["Flutter"], status: "case-study" },
  { slug: "dil-ogrenme-app", title: "Foreign Language Learning App", summary: "İngilizce, Almanca ve Arapça için Firebase destekli kelime öğrenme uygulaması.", stack: ["Flutter", "Firebase"], status: "case-study" },
  { slug: "envanter-yonetim-sistemi", title: "Inventory Management System", summary: "Belediye için rol tabanlı erişimli envanter takip sistemi.", stack: ["ASP.NET MVC", "C#", "SQL Server"], status: "case-study" },
];

export const getFeaturedProjects = () => projects.filter((p) => p.featured);