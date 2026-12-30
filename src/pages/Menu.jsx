import {useEffect, useRef, useState} from "react";
import {useSearchParams} from "react-router-dom";
import {useLenis} from "lenis/react";
import {FaEye} from "react-icons/fa";
import {FiCheck, FiChevronDown, FiShoppingCart} from "react-icons/fi";
import Gambar from "../components/ui/Gambar";
import DetailMenu from "../sections/DetailMenu";
import {rupiah} from "../utils/format";
import {menu, kategoriList} from "../data/menu.js";
import {usePesanan} from "../context/pesananContext";
import Reveal from "../components/ui/Reveal";
import {terbang} from "../utils/terbang";
import TombolShimmer from "../components/ui/TombolShimmer";

const PER_HALAMAN = 12;

function KategoriDropdown({nilai, onPilih}) {
  const [buka, setBuka] = useState(false);
  const wadah = useRef(null);
  const tombol = useRef(null);

  useEffect(() => {
    if (!buka) return;
    const klikLuar = (e) => {
      if (!wadah.current.contains(e.target)) setBuka(false);
    };
    const tekanEsc = (e) => {
      if (e.key === "Escape") {
        setBuka(false);
        tombol.current.focus();
      }
    };
    document.addEventListener("pointerdown", klikLuar);
    document.addEventListener("keydown", tekanEsc);
    return () => {
      document.removeEventListener("pointerdown", klikLuar);
      document.removeEventListener("keydown", tekanEsc);
    };
  }, [buka]);

  return (
    <div ref={wadah} className="relative sm:w-64">
      <button
        ref={tombol}
        type="button"
        onClick={() => setBuka(!buka)}
        aria-expanded={buka}
        aria-label={`Kategori: ${nilai}`}
        className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-sm border border-[#6E1F2F] bg-white px-4 py-3 font-semibold text-[#6E1F2F]"
      >
        <span className="truncate">{nilai}</span>
        <FiChevronDown
          aria-hidden="true"
          className={`shrink-0 transition-transform ${buka ? "rotate-180" : ""}`}
        />
      </button>

      {buka && (
        <ul
          data-lenis-prevent
          className="absolute inset-x-0 top-full z-30 mt-1 max-h-[60vh] overflow-y-auto overscroll-contain rounded-sm border border-[#6E1F2F] bg-white py-1 shadow-lg"
        >
          {kategoriList.map((k) => (
            <li key={k}>
              <button
                type="button"
                onClick={() => {
                  onPilih(k);
                  setBuka(false);
                  tombol.current.focus();
                }}
                aria-current={nilai === k ? "true" : undefined}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left ${nilai === k ? "bg-[#6E1F2F] text-white" : "text-[#6E1F2F] hover:bg-[#6E1F2F]/10"}`}
              >
                {k}
                {nilai === k && <FiCheck aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Menu() {
  const [params, setParams] = useSearchParams();
  const [cari, setCari] = useState("");
  const [pilih, setPilih] = useState(null);
  const lenis = useLenis();
  const kategori = params.get("kategori") || "Semua Menu";
  const {tambah} = usePesanan();

  // halaman otomatis kembali ke 1 kalau filter berubah
  const kunci = `${kategori}|${cari}`;
  const [posisi, setPosisi] = useState({kunci, nomor: 1});
  const halaman = posisi.kunci === kunci ? posisi.nomor : 1;

  useEffect(() => {
    document.title = "Menu | Waroeng Narra";
    return () => {
      document.title = "Waroeng Narra";
    };
  }, []);

  const hasil = menu
    .filter((m) => kategori === "Semua Menu" || m.kategori === kategori)
    .filter((m) => m.nama.toLowerCase().includes(cari.toLowerCase()));

  const jumlahHalaman = Math.ceil(hasil.length / PER_HALAMAN);
  const tampil = hasil.slice(
    (halaman - 1) * PER_HALAMAN,
    halaman * PER_HALAMAN,
  );

  const pindah = (n) => {
    setPosisi({kunci, nomor: n});
    lenis?.scrollTo(0);
  };

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-10 md:px-8">
      <h1 className="font-judul text-4xl font-bold">Menu Waroeng Narra</h1>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <KategoriDropdown
          nilai={kategori}
          onPilih={(k) => setParams({kategori: k})}
        />
        <input
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          placeholder="Cari menu..."
          aria-label="Cari menu"
          className="rounded-sm border border-[#9A8F89] bg-white px-4 py-3 sm:flex-1"
        />
      </div>

      {hasil.length === 0 && <p className="mt-10">Menu tidak ditemukan.</p>}

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
        {tampil.map((m, i) => (
          <Reveal key={m.id} delay={(i % 4) * 200}>
            <article className="group flex h-full flex-col border-t-2 border-[#6E1F2F] pt-3">
              <div className="relative">
                <Gambar
                  src={m.foto[0]}
                  alt={m.nama}
                  loading="lazy"
                  className="aspect-square w-full"
                />

                <button
                  onClick={() => setPilih(m)}
                  aria-label={`Lihat cepat ${m.nama}`}
                  className="absolute inset-0 flex cursor-pointer items-start justify-end p-2 lg:items-center lg:justify-center lg:opacity-0 lg:transition-opacity lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
                >
                  <span className="liquid-glass flex items-center gap-2 rounded-full p-2 text-sm font-semibold lg:px-4">
                    <FaEye aria-hidden="true" />
                    <span className="hidden lg:inline">Quick View</span>
                  </span>
                </button>

                <p className="liquid-glass pointer-events-none absolute bottom-2 left-2 rounded-full px-3 py-1 text-sm font-bold text-[#6E1F2F]">
                  {rupiah(m.harga)}
                </p>
              </div>

              <h2 className="mt-3 font-judul text-lg font-semibold">
                {m.nama}
              </h2>

              <TombolShimmer
                onClick={(e) => {
                  terbang(
                    e.currentTarget.closest("article").querySelector("img"),
                  );
                  tambah(m.id);
                }}
                className="mt-auto flex cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#6E1F2F] py-2 text-sm font-semibold text-white"
              >
                <FiShoppingCart size={16} aria-hidden="true" />
                Tambah Pesanan
              </TombolShimmer>
            </article>
          </Reveal>
        ))}
      </div>

      {jumlahHalaman > 1 && (
        <nav
          aria-label="Halaman menu"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            onClick={() => pindah(halaman - 1)}
            disabled={halaman === 1}
            className="rounded-sm border border-[#6E1F2F] px-4 py-2 text-[#6E1F2F] disabled:opacity-40"
          >
            Sebelumnya
          </button>
          {Array.from({length: jumlahHalaman}, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => pindah(n)}
              aria-current={halaman === n ? "page" : undefined}
              className={`h-10 w-10 rounded-sm border border-[#6E1F2F] ${halaman === n ? "bg-[#6E1F2F] text-white" : "text-[#6E1F2F]"}`}
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => pindah(halaman + 1)}
            disabled={halaman === jumlahHalaman}
            className="rounded-sm border border-[#6E1F2F] px-4 py-2 text-[#6E1F2F] disabled:opacity-40"
          >
            Berikutnya
          </button>
        </nav>
      )}

      {pilih && <DetailMenu item={pilih} onClose={() => setPilih(null)} />}
    </main>
  );
}
