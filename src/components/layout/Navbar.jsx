import {useState} from "react";
import {Link, NavLink} from "react-router-dom";
import {
  FiChevronDown,
  FiCoffee,
  FiGrid,
  FiHome,
  FiInfo,
  FiMenu,
  FiPhone,
  FiShoppingBag,
  FiTag,
  FiX,
} from "react-icons/fi";
import {
  LuCakeSlice,
  LuCookie,
  LuPackage,
  LuSoup,
  LuUtensils,
  LuUtensilsCrossed,
  LuWheat,
} from "react-icons/lu";
import {FaFire, FaSnowflake} from "react-icons/fa";
import {usePesanan} from "../../context/pesananContext";
import {kategoriList} from "../../data/menu.js";

const links = [
  ["Beranda", "/", FiHome],
  ["Menu", "/menu", LuUtensils],
  ["Promo", "/promo", FiTag],
  ["Tentang Kami", "/tentang-kami", FiInfo],
  ["Kontak", "/kontak", FiPhone],
];

const ikonKategori = {
  "Semua Menu": FiGrid,
  "Menu Manis": LuCakeSlice,
  Cemilan: LuCookie,
  Nyeblak: FaFire,
  Ngemie: LuSoup,
  Kwetiau: LuUtensilsCrossed,
  "Paket Nasi": LuWheat,
  "Menu Paket": LuPackage,
  "Cool Drinks": FaSnowflake,
  "Hot Drink": FiCoffee,
};

export default function Navbar() {
  const [buka, setBuka] = useState(false);
  const [sub, setSub] = useState(false);
  const {banyak, setBuka: bukaPesanan} = usePesanan();
  const tutup = () => {
    setBuka(false);
    setSub(false);
    document.activeElement?.blur();
  };
  const gaya = ({isActive}) =>
    `flex items-center gap-2 py-2 transition-colors hover:text-[#6E1F2F] ${isActive ? "font-semibold text-[#6E1F2F]" : ""}`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#9A8F89]/30 bg-[#F8F5F0]/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-4 py-3 md:px-8">
        <Link
          to="/"
          onClick={tutup}
          className="flex items-center gap-2 font-judul text-2xl font-bold text-[#6E1F2F]"
        >
          <img
            src={`${import.meta.env.BASE_URL}assets/images/banner/logo1.jpeg`}
            alt="Logo Waroeng Narra"
            className="h-9 w-9 rounded object-contain"
          />
          Waroeng Narra
        </Link>

        <button
          className="p-1 lg:hidden"
          onClick={() => setBuka(!buka)}
          aria-label="Buka menu"
          aria-expanded={buka}
        >
          {buka ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        <ul
          className={`${buka ? "flex" : "hidden"} max-h-[80dvh] w-full flex-col gap-1 overflow-y-auto pt-3 lg:flex lg:max-h-none lg:w-auto lg:flex-row lg:items-center lg:gap-7 lg:overflow-visible lg:pt-0`}
          data-lenis-prevent={buka || undefined}
        >
          {links.map(([nama, path, Icon]) =>
            nama !== "Menu" ? (
              <li key={path}>
                <NavLink to={path} onClick={tutup} className={gaya}>
                  <Icon size={17} aria-hidden="true" />
                  {nama}
                </NavLink>
              </li>
            ) : (
              <li key={path} className="group relative">
                <div className="flex items-center justify-between gap-1">
                  <NavLink to={path} onClick={tutup} className={gaya}>
                    <Icon size={17} aria-hidden="true" />
                    {nama}
                  </NavLink>
                  <button
                    className="p-1"
                    onClick={() => setSub(!sub)}
                    aria-label="Kategori menu"
                    aria-expanded={sub}
                  >
                    <FiChevronDown
                      size={16}
                      className={`transition-transform lg:group-hover:rotate-180 ${sub ? "rotate-180 lg:rotate-0" : ""}`}
                    />
                  </button>
                </div>

                <div
                  className={`${sub ? "block" : "hidden"} lg:invisible lg:absolute lg:left-1/2 lg:top-full lg:block lg:w-[28rem] lg:-translate-x-1/2 lg:translate-y-2 lg:pt-3 lg:opacity-0 lg:transition-all lg:duration-200 lg:group-hover:visible lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:visible lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100`}
                >
                  <ul className="rounded-lg border-t-2 border-[#6E1F2F] bg-white p-2 lg:grid lg:grid-cols-2 lg:shadow-xl">
                    {kategoriList.map((k) => {
                      const IconKategori = ikonKategori[k] || LuUtensils;
                      return (
                        <li key={k}>
                          <Link
                            to={`/menu?kategori=${encodeURIComponent(k)}`}
                            onClick={tutup}
                            className="flex items-center gap-3 rounded-md px-3 py-2 transition-colors hover:bg-[#EDE6DD]"
                          >
                            <span className="rounded-md bg-[#EDE6DD] p-2 text-[#6E1F2F]">
                              <IconKategori size={18} aria-hidden="true" />
                            </span>
                            <span className="font-medium">{k}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </li>
            ),
          )}
          <li>
            <button
              onClick={() => {
                tutup();
                bukaPesanan(true);
              }}
              className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-sm bg-[#6E1F2F] px-5 py-2 text-white hover:bg-[#1B1416] lg:mt-0"
            >
              <FiShoppingBag size={17} aria-hidden="true" />
              Pesanan
              {banyak > 0 && (
                <span className="rounded-full bg-white px-2 text-xs font-bold text-[#6E1F2F]">
                  {banyak}
                </span>
              )}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
