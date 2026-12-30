import {useEffect, useRef, useState} from "react";
import {useReducedMotion} from "motion/react";
import {annotate} from "rough-notation";

const AWAL = "Waroeng Narra:";
const LINGKAR = "Jajanan & Katering";
const AKHIR = "di Anjatan, Indramayu";
const TOTAL = (AWAL + LINGKAR + AKHIR).length;
const JEDA = 80;

function Baris({teks, mulai, jumlah}) {
  const n = Math.max(0, Math.min(jumlah - mulai, teks.length));
  const sedangDiketik = jumlah >= mulai && jumlah < mulai + teks.length;

  return (
    <>
      {teks.slice(0, n)}
      {sedangDiketik && (
        <span className="relative">
          <span className="absolute left-0 top-[.1em] h-[1em] w-[3px] animate-pulse bg-[#FFD23F]" />
        </span>
      )}
      <span className="invisible">{teks.slice(n)}</span>
    </>
  );
}

export default function JudulKetik() {
  const [ketik, setKetik] = useState(0);
  const lingkar = useRef(null);
  const diam = useReducedMotion();
  const jumlah = diam ? TOTAL : ketik;
  const selesai = jumlah >= TOTAL;

  useEffect(() => {
    if (selesai) return;
    const timer = setTimeout(() => setKetik((k) => k + 1), JEDA);
    return () => clearTimeout(timer);
  }, [ketik, selesai]);

  useEffect(() => {
    if (!selesai) return;
    const coretan = annotate(lingkar.current, {
      type: "circle",
      color: "#FFD23F",
      strokeWidth: 3,
      iterations: 2,
      padding: [6, 10],
      animate: !diam,
      animationDuration: 1200,
    });
    coretan.show();
    return () => coretan.remove();
  }, [selesai, diam]);

  return (
    <h1
      aria-label={`${AWAL} ${LINGKAR} ${AKHIR}`}
      className="font-judul text-3xl font-extrabold leading-snug sm:text-4xl md:text-6xl"
    >
      <span aria-hidden="true">
        <span className="block">
          <Baris teks={AWAL} mulai={0} jumlah={jumlah} />
        </span>
        <span className="my-2 block">
          <span ref={lingkar} className="inline-block px-1 text-[#FFD23F]">
            <Baris teks={LINGKAR} mulai={AWAL.length} jumlah={jumlah} />
          </span>
        </span>
        <span className="block">
          <Baris
            teks={AKHIR}
            mulai={AWAL.length + LINGKAR.length}
            jumlah={jumlah}
          />
        </span>
      </span>
    </h1>
  );
}
