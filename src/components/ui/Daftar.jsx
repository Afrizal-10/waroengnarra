import Gambar from "./Gambar";

export default function Daftar({data, warna = "", kolom = "md:grid-cols-3"}) {
  return (
    <div className={`grid gap-6 ${kolom}`}>
      {data.map(([judul, isi, foto]) => (
        <div key={judul} className="border-t-2 border-[#6E1F2F] pt-4">
          {foto && (
            <Gambar
              src={foto}
              alt={`${judul} Waroeng Narra`}
              loading="lazy"
              className="mb-3 h-44 w-full"
            />
          )}
          <h3 className={`font-judul text-xl font-semibold ${warna}`}>
            {judul}
          </h3>
          <p className="mt-2 text-sm">{isi}</p>
        </div>
      ))}
    </div>
  );
}
