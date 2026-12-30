import {useState} from "react";
import {FiChevronDown} from "react-icons/fi";

const data = [
  [
    "Apakah Waroeng Narra menerima pesanan katering?",
    "Ya, Waroeng Narra menerima pesanan katering makanan untuk berbagai acara, seperti arisan, rapat, dan acara keluarga.",
  ],
  [
    "Berapa minimal pemesanan katering?",
    "Minimal pemesanan katering adalah 25 porsi.",
  ],
  [
    "Area mana saja yang dilayani?",
    "Kami melayani area Anjatan, Patrol, Sukra, Haurgeulis, Gantar, Compreng, Pagaden, Cipunagara, dan Binong. Pengantaran dikenakan ongkir.",
  ],
  [
    "Bagaimana cara memesan makanan?",
    "Kirim pesan lewat WhatsApp ke +62 838-2466-6534, atau datang langsung ke warung di Dusun Karang Jaya, Desa Mangunjaya, Anjatan. Buka pukul 14.00 - 21.00 WIB.",
  ],
];

export default function Faq() {
  const [aktif, setAktif] = useState(null);

  return data.map(([tanya, jawab], i) => {
    const buka = aktif === i;
    return (
      <div key={tanya} className="border-t-2 border-[#6E1F2F]">
        <h3>
          <button
            onClick={() => setAktif(buka ? null : i)}
            aria-expanded={buka}
            className="flex w-full items-center justify-between gap-4 py-4 text-left font-semibold"
          >
            {tanya}
            <FiChevronDown
              className={`shrink-0 transition-transform ${buka ? "rotate-180" : ""}`}
            />
          </button>
        </h3>
        <div
          className={`grid transition-all duration-300 ${buka ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
        >
          <div className="overflow-hidden">
            <p className="pb-4">{jawab}</p>
          </div>
        </div>
      </div>
    );
  });
}
