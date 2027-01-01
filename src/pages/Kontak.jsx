import {useEffect} from "react";
import {FiClock, FiMapPin, FiNavigation, FiPhone} from "react-icons/fi";

const PESAN = encodeURIComponent("Halo Waroeng Narra, saya mau tanya.");
const nomorWA = [
  ["WhatsApp 1", "+62 838-2466-6534", "6283824666534"],
  ["WhatsApp 2", "+62 831-4877-4040", "6283148774040"],
];
const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Waroeng+Narra&query_place_id=ChIJuySFdyBJaS4RM1BWXjMNxgU";
const PETA =
  "https://www.google.com/maps?q=-6.3985103,107.9117479&z=17&output=embed";

const info = [
  [
    FiMapPin,
    "Alamat",
    "Dusun Karang Jaya, Desa Mangunjaya, Kec. Anjatan, Kabupaten Indramayu, Jawa Barat 45256",
  ],
  [FiPhone, "WhatsApp 1", "+62 838-2466-6534"],
  [FiPhone, "WhatsApp 2", "+62 831-4877-4040"],
  [FiClock, "Jam Operasional", "14.00 - 21.00 WIB"],
];

export default function Kontak() {
  useEffect(() => {
    document.title = "Kontak & Lokasi | Waroeng Narra Anjatan";
    return () => {
      document.title = "Waroeng Narra";
    };
  }, []);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-10 md:px-8">
      <h1 className="font-judul text-4xl font-bold">Kontak Waroeng Narra</h1>
      <p className="mt-3 text-lg">
        Mau tanya menu atau pesan katering? Hubungi kami!
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <ul className="space-y-6">
            {info.map(([Icon, judul, isi]) => (
              <li
                key={judul}
                className="flex gap-4 border-t-2 border-[#6E1F2F] pt-4"
              >
                <Icon
                  size={24}
                  className="mt-1 shrink-0 text-[#6E1F2F]"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-judul text-xl font-semibold">{judul}</h2>
                  <p className="mt-1">{isi}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-start gap-3">
            <details className="relative">
              <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-sm bg-[#6E1F2F] px-6 py-3 font-semibold text-white [&::-webkit-details-marker]:hidden">
                <FiPhone aria-hidden="true" /> Chat WhatsApp ▾
              </summary>
              <div className="absolute left-0 top-full z-10 mt-2 w-64 overflow-hidden rounded-sm border border-[#6E1F2F] bg-white shadow-lg">
                {nomorWA.map(([label, nomor, wa]) => (
                  <a
                    key={wa}
                    href={`https://wa.me/${wa}?text=${PESAN}`}
                    target="_blank"
                    rel="noreferrer"
                    className="block px-4 py-3 text-[#1B1416] hover:bg-[#F8F5F0]"
                  >
                    <span className="block font-semibold">{label}</span>
                    <span className="text-sm">{nomor}</span>
                  </a>
                ))}
              </div>
            </details>
            <a
              href={MAPS}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-[#6E1F2F] px-6 py-3 font-semibold text-[#6E1F2F]"
            >
              <FiNavigation aria-hidden="true" /> Lihat di Google Maps
            </a>
          </div>
        </div>

        <iframe
          src={PETA}
          title="Peta lokasi Waroeng Narra"
          loading="lazy"
          className="h-[420px] w-full rounded-lg border-0"
        />
      </div>
    </main>
  );
}
