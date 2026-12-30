import {useEffect, useState} from "react";
import {FiCheckCircle} from "react-icons/fi";
import {PesananContext} from "./pesananContext";
import {menu} from "../data/menu.js";

const minimal = (id) =>
  menu.find((m) => m.id === id)?.kategori === "Katering" ? 25 : 1;

export default function PesananProvider({children}) {
  const [data, setData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("pesanan")) || {};
    } catch {
      return {};
    }
  });
  const [buka, setBuka] = useState(false);
  const [notif, setNotif] = useState(null);

  useEffect(() => {
    localStorage.setItem("pesanan", JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    if (!notif) return;
    const timer = setTimeout(() => setNotif(null), 3000);
    return () => clearTimeout(timer);
  }, [notif]);

  const ubah = (id, selisih) =>
    setData((lama) => {
      const baru = {...lama};
      const jumlah = lama[id] ? lama[id] + selisih : minimal(id);
      if (jumlah < minimal(id)) delete baru[id];
      else baru[id] = jumlah;
      return baru;
    });

  const tambah = (id) => {
    ubah(id, 1);
    const nama = menu.find((m) => m.id === id)?.nama;
    const porsi = !data[id] && minimal(id) > 1 ? ` (${minimal(id)} porsi)` : "";
    setNotif({waktu: Date.now(), teks: `${nama}${porsi} masuk ke pesanan`});
  };

  const items = menu
    .filter((m) => data[m.id])
    .map((m) => ({...m, jumlah: data[m.id]}));
  const total = items.reduce((t, m) => t + m.harga * m.jumlah, 0);
  const banyak = items.reduce((t, m) => t + m.jumlah, 0);
  const kosongkan = () => setData({});

  return (
    <PesananContext.Provider
      value={{items, total, banyak, tambah, ubah, kosongkan, buka, setBuka}}
    >
      {children}

      <div
        role="status"
        className="pointer-events-none fixed inset-x-0 bottom-5 z-[65] flex justify-center px-4"
      >
        {notif && (
          <div
            key={notif.waktu}
            className="animasi-notif pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-lg bg-[#1B1416] px-4 py-3 text-[#F8F5F0] shadow-xl"
          >
            <FiCheckCircle size={20} className="shrink-0" aria-hidden="true" />
            <p className="flex-1 text-sm">{notif.teks}</p>
            <button
              onClick={() => {
                setNotif(null);
                setBuka(true);
              }}
              className="cursor-pointer text-sm font-bold underline"
            >
              Lihat
            </button>
          </div>
        )}
      </div>
    </PesananContext.Provider>
  );
}
