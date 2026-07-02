import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

import CozumXKurumsal from "./pages/projects/CozumXKurumsal";
import OtoGaleriWeb from "./pages/projects/OtoGaleriWeb";
import KantinYonetimSistemi from "./pages/projects/KantinYonetimSistemi";
import TelegramDovizBotu from "./pages/projects/TelegramDovizBotu";
import RestfulApiReactClient from "./pages/projects/RestfulApiReactClient";
import LisansSatisApi from "./pages/projects/LisansSatisApi";
import QaOtomasyonCase from "./pages/projects/QaOtomasyonCase";
import FizyoterapiSitesi from "./pages/projects/FizyoterapiSitesi";
import OtoGaleriMobil from "./pages/projects/OtoGaleriMobil";
import DepremRiskAnalizi from "./pages/projects/DepremRiskAnalizi";
import ZamanYonetimiApp from "./pages/projects/ZamanYonetimiApp";
import DilOgrenmeApp from "./pages/projects/DilOgrenmeApp";
import EnvanterYonetimSistemi from "./pages/projects/EnvanterYonetimSistemi";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="hakkimda" element={<About />} />
          <Route path="projeler" element={<Projects />} />
          <Route path="iletisim" element={<Contact />} />

          <Route path="projeler/cozumx-kurumsal" element={<CozumXKurumsal />} />
          <Route path="projeler/oto-galeri-web" element={<OtoGaleriWeb />} />
          <Route path="projeler/kantin-yonetim-sistemi" element={<KantinYonetimSistemi />} />
          <Route path="projeler/telegram-doviz-botu" element={<TelegramDovizBotu />} />
          <Route path="projeler/restful-api-react-client" element={<RestfulApiReactClient />} />
          <Route path="projeler/lisans-satis-api" element={<LisansSatisApi />} />
          <Route path="projeler/qa-otomasyon-case" element={<QaOtomasyonCase />} />
          <Route path="projeler/fizyoterapi-sitesi" element={<FizyoterapiSitesi />} />
          <Route path="projeler/oto-galeri-mobil" element={<OtoGaleriMobil />} />
          <Route path="projeler/deprem-risk-analizi" element={<DepremRiskAnalizi />} />
          <Route path="projeler/zaman-yonetimi-app" element={<ZamanYonetimiApp />} />
          <Route path="projeler/dil-ogrenme-app" element={<DilOgrenmeApp />} />
          <Route path="projeler/envanter-yonetim-sistemi" element={<EnvanterYonetimSistemi />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}