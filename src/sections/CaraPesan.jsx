import {FiList, FiSend, FiShoppingBag} from "react-icons/fi";

const langkah = [
  [FiList, "Pilih Menu", "Lihat jajanan, minuman, atau paket katering."],
  [FiSend, "Kirim Pesanan", "Pesan lewat WhatsApp dalam sekali klik."],
  [FiShoppingBag, "Terima Pesanan", "Ambil di tempat atau diantar."],
];

export default function CaraPesan() {
  return (
    <ol className="grid gap-10 md:grid-cols-3 md:gap-6">
      {langkah.map(([Icon, judul, isi], i) => (
        <li key={judul} className="relative rounded-lg bg-[#F8F5F0] p-6 pt-10">
          <span className="absolute -top-5 left-6 flex h-10 w-10 items-center justify-center rounded-full bg-[#6E1F2F] font-judul font-bold text-white">
            {i + 1}
          </span>
          <Icon size={28} className="text-[#6E1F2F]" aria-hidden="true" />
          <h3 className="mt-4 font-judul text-xl font-semibold">{judul}</h3>
          <p className="mt-2">{isi}</p>
        </li>
      ))}
    </ol>
  );
}
