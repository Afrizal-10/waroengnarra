import {useEffect, useRef, useState} from "react";
import {useLenis} from "lenis/react";
import {FiChevronLeft, FiChevronRight, FiX} from "react-icons/fi";
import Gambar from "../components/ui/Gambar";
import {rupiah} from "../utils/format";

export default function DetailMenu({item, onClose}) {
  const [tutup, setTutup] = useState(false);
  const [slide, setSlide] = useState(0);
  const [ukuran, setUkuran] = useState(item.ukuran?.[0]);
  const slider = useRef(null);
  const lenis = useLenis();

  useEffect(() => {
    lenis?.stop();
    const esc = (e) => e.key === "Escape" && setTutup(true);
    window.addEventListener("keydown", esc);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", esc);
    };
  }, [lenis]);

  const geser = (i) =>
    slider.current.scrollTo({
      left: i * slider.current.clientWidth,
      behavior: "smooth",
    });

  return (
    <div
      onClick={() => setTutup(true)}
      className={`fixed inset-0 z-[60] flex items-end justify-center bg-black/50 md:items-center md:p-6 ${tutup ? "animasi-pudar" : "animasi-muncul"}`}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={item.nama}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        onAnimationEnd={(e) =>
          tutup && e.target === e.currentTarget && onClose()
        }
        className={`max-h-[90dvh] w-full overflow-y-auto overscroll-contain rounded-t-2xl bg-[#F8F5F0] md:max-w-lg md:rounded-lg ${tutup ? "animasi-turun" : "animasi-naik"}`}
      >
        <div className="relative">
          <div
            ref={slider}
            onScroll={(e) =>
              setSlide(Math.round(e.target.scrollLeft / e.target.clientWidth))
            }
            className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
          >
            {item.foto.map((src, i) => (
              <Gambar
                key={src}
                src={src}
                alt={`${item.nama} foto ${i + 1}`}
                className="aspect-[4/3] w-full shrink-0 snap-center"
              />
            ))}
          </div>

          <button
            onClick={() => setTutup(true)}
            aria-label="Tutup"
            className="absolute right-3 top-3 rounded-full bg-white p-2"
          >
            <FiX />
          </button>

          {item.foto.length > 1 && (
            <>
              <button
                onClick={() => geser(slide - 1)}
                disabled={slide === 0}
                aria-label="Foto sebelumnya"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 disabled:opacity-40"
              >
                <FiChevronLeft />
              </button>
              <button
                onClick={() => geser(slide + 1)}
                disabled={slide === item.foto.length - 1}
                aria-label="Foto berikutnya"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 disabled:opacity-40"
              >
                <FiChevronRight />
              </button>
              <div className="absolute bottom-3 flex w-full justify-center gap-2">
                {item.foto.map((src, i) => (
                  <span
                    key={src}
                    className={`h-2 rounded-full transition-all ${slide === i ? "w-6 bg-[#6E1F2F]" : "w-2 bg-white"}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="p-5">
          <h2 className="font-judul text-2xl font-bold">{item.nama}</h2>
          <p className="mt-1 text-lg font-semibold text-[#6E1F2F]">
            {rupiah(ukuran?.harga ?? item.harga)}
          </p>
          {item.ukuran && (
            <div role="group" aria-label="Ukuran" className="mt-3 flex gap-2">
              {item.ukuran.map((u) => (
                <button
                  key={u.nama}
                  type="button"
                  onClick={() => setUkuran(u)}
                  aria-pressed={ukuran.nama === u.nama}
                  className={`h-10 flex-1 cursor-pointer rounded-sm border border-[#6E1F2F] font-semibold ${ukuran.nama === u.nama ? "bg-[#6E1F2F] text-white" : "text-[#6E1F2F]"}`}
                >
                  {u.nama}
                </button>
              ))}
            </div>
          )}
          <p className="mt-3">{item.deskripsi}</p>
        </div>
      </div>
    </div>
  );
}
