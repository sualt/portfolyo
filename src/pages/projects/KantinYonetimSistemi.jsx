import ProjectPageShell from "../../components/ProjectPageShell";

export default function KantinYonetimSistemi() {
  return (
    <ProjectPageShell
      slug="kantin-yonetim-sistemi"
      title="Kantin Yönetim Sistemi"
      role="Kişisel proje"
      status="repo"
      description="Node.js/Express backend ve React/Vite frontend ile geliştirilen, gerçek bir kantin işletmesinin satış, stok ve ödeme akışını dijitalleştirmeyi hedefleyen tam kapsamlı bir sistem. JWT tabanlı kimlik doğrulama ile korunuyor."
      features={[
        "Satış, iade ve stok takibi tek panelden",
        "Sipariş iptalinde stok ve bakiyenin otomatik geri yüklenmesi",
        "CSV formatında rapor dışa aktarma",
        "JWT tabanlı kimlik doğrulama",
        "Kritik akışlar (iade, stok, export) otomatik test scriptleriyle doğrulanmış",
      ]}
      architecture="Backend (Express) production'da frontend'in derlenmiş dist klasörünü statik olarak servis ediyor; ürün fiyatları sabit veri yerine doğrudan veritabanından okunuyor. better-sqlite3 kullanıldığı için backend Vercel serverless yerine kendi sunucusunda çalıştırılıyor, frontend ayrı olarak Vercel'e deploy edilebiliyor."
      stack={["Node.js", "Express", "React", "Vite", "JWT"]}
      repo="https://github.com/sualt/kantinyonetim"
      live={null}
      images={[]}
    />
  );
}