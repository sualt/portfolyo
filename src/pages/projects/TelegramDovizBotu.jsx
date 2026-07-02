import ProjectPageShell from "../../components/ProjectPageShell";

export default function TelegramDovizBotu() {
  return (
    <ProjectPageShell
      slug="telegram-doviz-botu"
      title="Telegram Döviz Botu"
      role="Kişisel proje"
      status="repo"
      description=".NET 8 ile Clean Architecture prensiplerine göre 4 katmana ayrılmış, anlık döviz kuru sorgulama ve kişisel kullanım istatistikleri sunan bir Telegram botu. Free / Pro / Admin üyelik kademeleri ve ayrı bir Blazor yönetim paneli içeriyor."
      features={[
        "Anlık döviz çevirme (USD/TRY, EUR/TRY, GBP/TRY, USD/EUR)",
        "5 dakikalık akıllı önbellek ile gereksiz API çağrısını önleme",
        "Kişisel dashboard: günlük kullanım ve haftalık istatistik",
        "Free (10/gün), Pro (50/gün) ve Admin (sınırsız) üyelik planları",
        "Admin tarafından kullanıcı erişimini kısıtlama",
        "Hem inline buton hem reply klavye ile çift menü deneyimi",
      ]}
      architecture="src/ altında dört katman: TelegramBot.API (giriş noktası, DI), TelegramBot.BotService (handler'lar ve oturum yönetimi), TelegramBot.Core (domain modelleri) ve TelegramBot.Infrastructure (döviz servisi, kullanıcı servisi). Ayrı bir TelegramBot.Dashboard modülü Blazor ile yönetim paneli sunuyor."
      stack={[".NET 8", "Clean Architecture", "Blazor", "Telegram.Bot"]}
      repo="https://github.com/sualt/TelegramBotProjesi"
      live={null}
      images={[]}
    />
  );
}