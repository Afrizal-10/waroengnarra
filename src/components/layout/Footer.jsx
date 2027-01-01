import {Link} from "react-router-dom";
import {FiClock, FiMapPin, FiPhone} from "react-icons/fi";
import {FaFacebookF, FaInstagram, FaTiktok} from "react-icons/fa6";

const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Waroeng+Narra&query_place_id=ChIJuySFdyBJaS4RM1BWXjMNxgU";

const links = [
  ["Beranda", "/"],
  ["Menu", "/menu"],
  ["Promo", "/promo"],
  ["Tentang Kami", "/tentang-kami"],
  ["Kontak", "/kontak"],
];

const telepon = [
  ["+62 838-2466-6534", "6283824666534"],
  ["+62 831-4877-4040", "6283148774040"],
];

const medsos = [
  {
    nama: "Facebook",
    user: "Waroeng Narra",
    url: "https://www.facebook.com/share/1ACbPfA9wG/",
    Icon: FaFacebookF,
    warna: "bg-[#1877F2]",
  },
  {
    nama: "Instagram",
    user: "Waroeng Narra",
    url: "https://www.instagram.com/waroeng_narra?jplx=ejdwaGJ4eGVoazZp",
    Icon: FaInstagram,
    warna: "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
  },
  {
    nama: "TikTok",
    user: "Waroeng Narra",
    url: "https://www.tiktok.com/@narraa95?_r=1&_t=ZS-9CiFeCJ3KZb",
    Icon: FaTiktok,
    warna: "bg-black ring-1 ring-white/30",
  },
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

          <ul className="mt-5 space-y-3 text-sm">
            {medsos.map(({nama, user, url, Icon, warna}) => (
              <li key={nama}>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${nama}: ${user}`}
                  className="flex items-center gap-3 hover:text-white"
                >
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-white ${warna}`}
                  >
                    <Icon aria-hidden="true" />
                  </span>
                  {user}
                </a>
              </li>
            ))}
          </ul>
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
          {telepon.map(([nomor, wa]) => (
            <a
              key={wa}
              href={`https://wa.me/${wa}`}
              target="_blank"
              rel="noreferrer"
              className="flex gap-3 hover:text-white"
            >
              <FiPhone className="mt-1 shrink-0" aria-hidden="true" />
              {nomor}
            </a>
          ))}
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
