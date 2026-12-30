import {useEffect, useState} from "react";
import {Link} from "react-router-dom";
import JudulKetik from "../components/ui/JudulKetik";

const foto = [
  [`${import.meta.env.BASE_URL}assets/images/banner/banner.jpeg`],
  [`${import.meta.env.BASE_URL}assets/images/banner/foto1.jpeg`],
  [`${import.meta.env.BASE_URL}assets/images/banner/foto2.jpeg`],
];

export default function Hero() {
  const [aktif, setAktif] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAktif((aktif + 1) % foto.length), 5000);
    return () => clearTimeout(timer);
  }, [aktif]);

  return (
    <section className="relative isolate flex min-h-[calc(100dvh-70px)] items-center justify-center overflow-hidden bg-[#1B1416]">
      {foto.map(([src, alt], i) => (
        <img
          key={src}
          src={src}
          alt={alt}
          fetchPriority={i === 0 ? "high" : "auto"}
          aria-hidden={aktif !== i}
          className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-1000 ${aktif === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-black/55" />

      <div className="relative max-w-3xl px-4 py-20 text-center text-white">
        <JudulKetik />
        <p className="mx-auto mt-6 max-w-xl text-lg">
          Pesan jajanan, minuman, dan paket katering untuk harian maupun acara.
          Pesan mudah lewat WhatsApp.
        </p>
        <Link
          to="/menu"
          className="mt-8 inline-block rounded-sm bg-[#6E1F2F] px-8 py-4 font-semibold text-white transition-colors hover:bg-[#541725]"
        >
          Pesan Sekarang
        </Link>
      </div>

      <div className="absolute bottom-5 flex w-full justify-center gap-2">
        {foto.map(([src], i) => (
          <button
            key={src}
            onClick={() => setAktif(i)}
            aria-label={`Foto ${i + 1}`}
            className={`h-2 cursor-pointer rounded-full transition-all ${aktif === i ? "w-8 bg-[#FFD23F]" : "w-2 bg-white"}`}
          />
        ))}
      </div>
    </section>
  );
}
