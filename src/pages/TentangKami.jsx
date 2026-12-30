import {useEffect} from "react";
import {FiCreditCard, FiGift, FiTruck} from "react-icons/fi";
import Gambar from "../components/ui/Gambar";

const info = [
  [FiGift, "Promo Akhir Pekan", "Ada promo setiap weekend."],
  [
    FiTruck,
    "Delivery via WhatsApp",
    "Bisa diantar dengan tambahan ongkir, atau beli langsung di tempat.",
  ],
  [FiCreditCard, "Bayar Mudah", "Bisa tunai atau QRIS."],
];

export default function TentangKami() {
  useEffect(() => {
    document.title = "Tentang Kami | Waroeng Narra Anjatan";
    return () => {
      document.title = "Waroeng Narra";
    };
  }, []);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-10 md:px-8">
      <h1 className="font-judul text-4xl font-bold">Tentang Waroeng Narra</h1>

      <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
        <Gambar
          src={`${import.meta.env.BASE_URL}assets/images/banner/banner.jpeg`}
          alt="Waroeng Narra di Mangunjaya, Anjatan"
          className="aspect-[4/3] w-full"
        />
        <div className="space-y-4 text-lg">
          <p>
            Waroeng Narra memulai perjalanannya pada{" "}
            <strong>Oktober 2018</strong> sebagai warung sederhana di Dusun
            Karang Jaya, Desa Mangunjaya, Kecamatan Anjatan, Indramayu.
          </p>
          <p>
            Dari warung biasa, kami berkembang menghadirkan beragam jajanan
            kekinian untuk teman ngemil dan nongkrong, serta layanan katering
            makanan untuk berbagai kebutuhan acara.
          </p>
          <p>
            Mau makan di tempat, bawa pulang, atau diantar, Waroeng Narra siap
            melayani. Cukup mampir ke warung atau pesan lewat WhatsApp.
          </p>
        </div>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {info.map(([Icon, judul, isi]) => (
          <div key={judul} className="border-t-2 border-[#6E1F2F] pt-4">
            <Icon size={28} className="text-[#6E1F2F]" aria-hidden="true" />
            <h2 className="mt-3 font-judul text-xl font-semibold">{judul}</h2>
            <p className="mt-2">{isi}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
