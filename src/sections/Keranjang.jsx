import {useEffect, useState} from "react";
import {useLenis} from "lenis/react";
import {FaWhatsapp} from "react-icons/fa";
import {FiDownload, FiMinus, FiPlus, FiX} from "react-icons/fi";
import {usePesanan} from "../context/pesananContext";
import {rupiah} from "../utils/format";

const QRIS = `${import.meta.env.BASE_URL}assets/images/banner/qris.jpeg`;
const nomorWA = [
  ["WhatsApp 1", "6283824666534"],
  ["WhatsApp 2", "6283148774040"],
];
const input =
  "w-full border-b border-[#9A8F89] bg-transparent py-2 outline-none focus:border-[#6E1F2F]";

function Pilihan({label, name, opsi, value, onChange}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">{label}</legend>
      <div className="grid grid-cols-2 border border-[#6E1F2F]">
        {opsi.map((o) => (
          <label key={o} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={o}
              checked={value === o}
              onChange={onChange}
              className="peer sr-only"
            />
            <span className="block py-2 text-center text-sm transition-colors peer-checked:bg-[#6E1F2F] peer-checked:text-white peer-focus-visible:underline">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Keranjang() {
  const {items, total, ubah, kosongkan, buka, setBuka} = usePesanan();
  const [form, setForm] = useState({
    nama: "",
    cara: "Ambil di tempat",
    alamat: "",
    bayar: "Tunai",
    catatan: "",
  });
  const [tutup, setTutup] = useState(false);
  const lenis = useLenis();
  const isi = (e) => setForm({...form, [e.target.name]: e.target.value});

  useEffect(() => {
    if (!buka) return;
    lenis?.stop();
    const esc = (e) => e.key === "Escape" && setTutup(true);
    window.addEventListener("keydown", esc);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", esc);
    };
  }, [buka, lenis]);

  if (!buka) return null;

  const selesaiTutup = (e) => {
    if (!tutup || e.target !== e.currentTarget) return;
    setBuka(false);
    setTutup(false);
  };

  const kirim = (e) => {
    e.preventDefault();
    const teks = [
      "Halo Waroeng Narra, saya mau pesan:",
      "",
      ...items.map(
        (m, i) =>
          `${i + 1}. ${m.nama} x${m.jumlah} = ${rupiah(m.harga * m.jumlah)}`,
      ),
      "",
      `Total: ${rupiah(total)}${form.cara === "Diantar" ? " (belum ongkir)" : ""}`,
      `Nama: ${form.nama}`,
      `Pengambilan: ${form.cara}`,
      form.cara === "Diantar" && `Alamat: ${form.alamat}`,
      `Pembayaran: ${form.bayar}`,
      form.catatan && `Catatan: ${form.catatan}`,
    ]
      .filter((baris) => typeof baris === "string")
      .join("\n");
    const nomor = e.nativeEvent.submitter.value;
    window.open(
      `https://wa.me/${nomor}?text=${encodeURIComponent(teks)}`,
      "_blank",
      "noopener",
    );
  };

  return (
    <div
      onClick={() => setTutup(true)}
      className={`fixed inset-0 z-[70] flex items-end justify-end bg-black/50 md:items-stretch ${tutup ? "animasi-pudar" : "animasi-muncul"}`}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Pesanan kamu"
        onClick={(e) => e.stopPropagation()}
        onAnimationEnd={selesaiTutup}
        className={`flex max-h-[92dvh] w-full flex-col rounded-t-2xl bg-[#F8F5F0] md:max-h-none md:max-w-md md:rounded-none ${tutup ? "panel-keluar" : "panel-masuk"}`}
      >
        <header className="flex items-center justify-between border-b-2 border-[#6E1F2F] px-5 py-4">
          <h2 className="font-judul text-2xl font-bold">Nota Pesanan</h2>
          <button
            onClick={() => setTutup(true)}
            aria-label="Tutup"
            className="cursor-pointer p-2"
          >
            <FiX size={22} />
          </button>
        </header>

        <div
          data-lenis-prevent
          className="flex-1 overflow-y-auto overscroll-contain px-5"
        >
          {items.length === 0 ? (
            <p className="py-16 text-center">
              Notanya masih kosong. Pilih jajanan di halaman Menu, ya.
            </p>
          ) : (
            <>
              <ul>
                {items.map((m) => (
                  <li
                    key={m.id}
                    className="flex gap-3 border-b border-dashed border-[#9A8F89] py-4"
                  >
                    <img
                      src={m.foto[0]}
                      alt=""
                      className="h-16 w-16 shrink-0 bg-[#EDE6DD] object-cover"
                    />
                    <div className="flex-1">
                      <p className="flex items-baseline gap-2 font-judul font-semibold">
                        {m.nama}
                        <span className="flex-1 border-b border-dotted border-[#9A8F89]" />
                        <span className="text-[#6E1F2F]">
                          {rupiah(m.harga * m.jumlah)}
                        </span>
                      </p>
                      <div className="mt-2 flex items-center gap-4">
                        <button
                          onClick={() => ubah(m.id, -1)}
                          aria-label={`Kurangi ${m.nama}`}
                          className="cursor-pointer p-1 text-[#6E1F2F]"
                        >
                          <FiMinus />
                        </button>
                        <span className="min-w-6 text-center tabular-nums">
                          {m.jumlah}
                        </span>
                        <button
                          onClick={() => ubah(m.id, 1)}
                          aria-label={`Tambah ${m.nama}`}
                          className="cursor-pointer p-1 text-[#6E1F2F]"
                        >
                          <FiPlus />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <form
                id="form-pesanan"
                onSubmit={kirim}
                className="space-y-4 py-5"
              >
                <input
                  name="nama"
                  value={form.nama}
                  onChange={isi}
                  required
                  placeholder="Atas nama siapa?"
                  aria-label="Nama"
                  className={input}
                />
                <Pilihan
                  label="Pengambilan"
                  name="cara"
                  opsi={["Ambil di tempat", "Diantar"]}
                  value={form.cara}
                  onChange={isi}
                />
                {form.cara === "Diantar" && (
                  <textarea
                    name="alamat"
                    value={form.alamat}
                    onChange={isi}
                    required
                    placeholder="Alamat lengkap"
                    aria-label="Alamat"
                    className={input}
                  />
                )}
                <Pilihan
                  label="Pembayaran"
                  name="bayar"
                  opsi={["Tunai", "QRIS"]}
                  value={form.bayar}
                  onChange={isi}
                />

                {form.bayar === "QRIS" && (
                  <div className="animasi-muncul border border-[#6E1F2F] bg-white p-4 text-center">
                    <p className="font-judul font-semibold">
                      Scan untuk bayar {rupiah(total)}
                    </p>
                    <img
                      src={QRIS}
                      alt="Kode QRIS Waroeng Narra"
                      className="mx-auto mt-3 w-full max-w-[260px]"
                    />
                    <a
                      href={QRIS}
                      download="qris-waroeng-narra.jpeg"
                      className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#6E1F2F] underline"
                    >
                      <FiDownload aria-hidden="true" /> Simpan gambar QRIS
                    </a>
                    <p className="mt-2 text-sm">
                      Masukkan nominal sesuai total, lalu kirim bukti bayarnya
                      di chat WhatsApp.
                    </p>
                    {form.cara === "Diantar" && (
                      <p className="mt-1 text-sm font-semibold">
                        Untuk pesanan diantar, tunggu info ongkir dulu sebelum
                        bayar.
                      </p>
                    )}
                  </div>
                )}

                <input
                  name="catatan"
                  value={form.catatan}
                  onChange={isi}
                  placeholder="Catatan, misalnya level pedas"
                  aria-label="Catatan"
                  className={input}
                />
                <button
                  type="button"
                  onClick={kosongkan}
                  className="cursor-pointer text-sm underline"
                >
                  Kosongkan nota
                </button>
              </form>
            </>
          )}
        </div>

        {items.length > 0 && (
          <footer className="border-t-2 border-[#6E1F2F] px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4">
            <p className="flex justify-between font-judul text-xl font-bold">
              <span>Total</span>
              <span>{rupiah(total)}</span>
            </p>
            {form.cara === "Diantar" && (
              <p className="text-sm">Belum termasuk ongkir.</p>
            )}
            <p className="mt-3 text-sm font-semibold">Kirim via WhatsApp ke:</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {nomorWA.map(([label, wa]) => (
                <button
                  key={wa}
                  form="form-pesanan"
                  value={wa}
                  className="flex cursor-pointer items-center justify-center gap-2 bg-[#6E1F2F] py-3 font-semibold text-white"
                >
                  <FaWhatsapp size={20} aria-hidden="true" /> {label}
                </button>
              ))}
            </div>
          </footer>
        )}
      </aside>
    </div>
  );
}
