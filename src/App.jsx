import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import LogoSprite from "@/components/LogoSprite";
import CursorGlow from "@/components/CursorGlow";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";
function Layout() {
    return (<>
      <Header />
      <Outlet />
      <Footer />
    </>);
}
export default function App() {
    return (<LanguageProvider>
      <LogoSprite />
      <CursorGlow />
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />}/>
            <Route path="*" element={<NotFound />}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>);
}
