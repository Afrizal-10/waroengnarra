import {useEffect} from "react";
import {Link} from "react-router-dom";
import {FiGift} from "react-icons/fi";

export default function Promo() {
  useEffect(() => {
    document.title = "Promo Segera Hadir | Waroeng Narra";
    return () => {
      document.title = "Waroeng Narra";
    };
  }, []);

  return (
    <main className="mx-auto flex min-h-[75vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <span className="rounded-full bg-[#EDE6DD] p-5 text-[#6E1F2F]">
        <FiGift size={36} aria-hidden="true" />
      </span>
      <p className="mt-6 font-semibold text-[#6E1F2F]">Segera Hadir</p>
      <h1 className="mt-2 font-judul text-4xl font-bold md:text-5xl">
        Promo Seru Segera Datang!
      </h1>
      <p className="mt-4 text-lg">
        Kami sedang menyiapkan kejutan hemat buat kamu yang hobi jajan.
        Sementara itu, perut jangan dibiarkan menunggu.
      </p>
      <Link
        to="/menu"
        className="mt-8 rounded-sm bg-[#6E1F2F] px-6 py-3 font-semibold text-white"
      >
        Jajan Dulu, Yuk
      </Link>
    </main>
  );
}
