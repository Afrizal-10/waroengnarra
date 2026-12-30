import {Routes, Route} from "react-router-dom";
import {ReactLenis} from "lenis/react";
import "lenis/dist/lenis.css";
import PesananProvider from "./context/PesananProvider";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import TransisiHalaman from "./components/layout/TransisiHalaman";
import Keranjang from "./sections/Keranjang";
import Beranda from "./pages/Beranda";
import Menu from "./pages/Menu";
import Promo from "./pages/Promo";
import TentangKami from "./pages/TentangKami";
import Kontak from "./pages/Kontak";

export default function App() {
  return (
    <PesananProvider>
      <div className="min-h-screen bg-[#F8F5F0] text-[#1B1416]">
        <ReactLenis root />
        <Navbar />
        <TransisiHalaman>
          <Routes>
            <Route path="/" element={<Beranda />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/promo" element={<Promo />} />
            <Route path="/tentang-kami" element={<TentangKami />} />
            <Route path="/kontak" element={<Kontak />} />
          </Routes>
        </TransisiHalaman>
        <Footer />
        <Keranjang />
      </div>
    </PesananProvider>
  );
}
