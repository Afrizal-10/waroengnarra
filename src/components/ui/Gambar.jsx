import {useState} from "react";

export default function Gambar({className = "", ...props}) {
  const [selesai, setSelesai] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-sm bg-[#EDE6DD] ${className}`}
    >
      {!selesai && (
        <div className="absolute inset-0 animate-pulse bg-[#9A8F89]/30" />
      )}
      <img
        {...props}
        className="h-full w-full object-cover"
        ref={(el) => {
          if (el?.complete) setSelesai(true);
        }}
        onLoad={() => setSelesai(true)}
        onError={() => setSelesai(true)}
      />
    </div>
  );
}
