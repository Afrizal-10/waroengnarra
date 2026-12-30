import {Link} from "react-router-dom";
import {FiClock, FiMapPin, FiPhone} from "react-icons/fi";

const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Waroeng+Narra&query_place_id=ChIJuySFdyBJaS4RM1BWXjMNxgU";
const links = [
  ["Beranda", "/"],
  ["Menu", "/menu"],
  ["Promo", "/promo"],
  ["Tentang Kami", "/tentang-kami"],
  ["Kontak", "/kontak"],
];

export default function Footer() {
  return (
    <footer className="bg-[#1B1416] text-[#EDE6DD]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-judul text-2xl font-bold text-[#F8F5F0]">
            Waroeng Narra
          </p>
          <p className="mt-3 text-sm">
            Jajanan, minuman, dan katering di Anjatan, Indramayu.
          </p>
        </div>

        <nav aria-label="Menu footer">
          <p className="font-semibold text-[#F8F5F0]">Jelajahi</p>
          <ul className="mt-3 space-y-2 text-sm">
            {links.map(([nama, path]) => (
              <li key={path}>
                <Link to={path} className="hover:text-white">
                  {nama}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="space-y-3 text-sm not-italic">
          <p className="font-semibold text-[#F8F5F0]">Kunjungi Kami</p>
          <a
            href={MAPS}
            target="_blank"
            rel="noreferrer"
            className="flex gap-3 hover:text-white"
          >
            <FiMapPin className="mt-1 shrink-0" aria-hidden="true" />
            Dusun Karang Jaya, Desa Mangunjaya, Kec. Anjatan, Kabupaten
            Indramayu, Jawa Barat 45256
          </a>
          <a
            href="https://wa.me/6283824666534"
            target="_blank"
            rel="noreferrer"
            className="flex gap-3 hover:text-white"
          >
            <FiPhone className="mt-1 shrink-0" aria-hidden="true" />
            +62 838-2466-6534
          </a>
          <p className="flex gap-3">
            <FiClock className="mt-1 shrink-0" aria-hidden="true" />
            14.00 - 21.00 WIB
          </p>
        </address>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs">
        © {new Date().getFullYear()} Waroeng Narra
      </p>
    </footer>
  );
}
