import {useState} from "react";
import {Link, NavLink} from "react-router-dom";
import {
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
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
  const [kecil, setKecil] = useState(false);
  const {banyak, setBuka: bukaPesanan} = usePesanan();
  const {scrollY} = useScroll();

  // dua batas berbeda supaya navbar tidak bergetar
  useMotionValueEvent(scrollY, "change", (y) => {
    if (y > 60) setKecil(true);
    else if (y < 10) setKecil(false);
  });

  const tutup = () => {
    setBuka(false);
    setSub(false);
    document.activeElement?.blur();
  };

  // menu HP muncul satu per satu
  const muncul = (i) => ({
    initial: false,
    animate: buka ? {opacity: [0, 1], x: [-16, 0]} : {opacity: 1, x: 0},
    transition: {delay: buka ? i * 0.06 : 0, duration: 0.3},
  });

  const gaya = ({isActive}) =>
    `relative flex items-center gap-2 py-2 transition-colors hover:text-[#6E1F2F] ${isActive ? "font-semibold text-[#6E1F2F]" : ""}`;

  const isiLink =
    (nama, Icon) =>
    ({isActive}) => (
      <>
        <Icon size={17} aria-hidden="true" />
        {nama}
        {isActive && (
          <motion.span
            layoutId="garis-aktif"
            className="absolute inset-x-0 bottom-0 hidden h-0.5 bg-[#6E1F2F] lg:block"
            transition={{type: "spring", stiffness: 400, damping: 32}}
          />
        )}
      </>
    );

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        layoutRoot
        className={`sticky top-0 z-50 border-b border-[#9A8F89]/30 backdrop-blur-md transition-all duration-300 ${kecil ? "bg-[#F8F5F0]/85 shadow-md" : "bg-[#F8F5F0]/70"}`}
      >
        <nav
          className={`mx-auto flex max-w-7xl flex-wrap items-center justify-between px-4 transition-all duration-300 md:px-8 ${kecil ? "py-1.5" : "py-3"}`}
        >
          <Link
            to="/"
            onClick={tutup}
            className="flex items-center gap-2 font-judul text-2xl font-bold text-[#6E1F2F]"
          >
            <img
              src={`${import.meta.env.BASE_URL}assets/images/banner/logo1.jpeg`}
              alt=""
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
            {links.map(([nama, path, Icon], i) =>
              nama !== "Menu" ? (
                <motion.li key={path} {...muncul(i)}>
                  <NavLink to={path} onClick={tutup} className={gaya}>
                    {isiLink(nama, Icon)}
                  </NavLink>
                </motion.li>
              ) : (
                <motion.li key={path} {...muncul(i)} className="group relative">
                  <div className="flex items-center justify-between gap-1">
                    <NavLink to={path} onClick={tutup} className={gaya}>
                      {isiLink(nama, Icon)}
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
                </motion.li>
              ),
            )}
            <motion.li {...muncul(links.length)}>
              <button
                data-keranjang
                onClick={() => {
                  tutup();
                  bukaPesanan(true);
                }}
                className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-sm bg-[#6E1F2F] px-5 py-2 text-white hover:bg-[#1B1416] lg:mt-0"
              >
                <FiShoppingBag size={17} aria-hidden="true" />
                Pesanan
                {banyak > 0 && (
                  <motion.span
                    key={banyak}
                    initial={{scale: 1.7}}
                    animate={{scale: 1}}
                    transition={{type: "spring", stiffness: 500, damping: 15}}
                    className="rounded-full bg-white px-2 text-xs font-bold text-[#6E1F2F]"
                  >
                    {banyak}
                  </motion.span>
                )}
              </button>
            </motion.li>
          </ul>
        </nav>
      </motion.header>
    </MotionConfig>
  );
}
