import {animate} from "motion/react";

export function terbang(img) {
  if (!img || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return;

  const awal = img.getBoundingClientRect();
  const tujuan = document
    .querySelector("[data-keranjang]")
    ?.getBoundingClientRect();
  const x = tujuan?.width
    ? tujuan.left + tujuan.width / 2
    : window.innerWidth - 32;
  const y = tujuan?.width ? tujuan.top + tujuan.height / 2 : 30;

  const tiruan = img.cloneNode();
  tiruan.alt = "";
  Object.assign(tiruan.style, {
    position: "fixed",
    left: `${awal.left}px`,
    top: `${awal.top}px`,
    width: `${awal.width}px`,
    height: `${awal.height}px`,
    objectFit: "cover",
    borderRadius: "12px",
    zIndex: 80,
    pointerEvents: "none",
  });
  document.body.appendChild(tiruan);

  animate(
    tiruan,
    {
      x: x - (awal.left + awal.width / 2),
      y: y - (awal.top + awal.height / 2),
      scale: 0.08,
      opacity: 0.4,
    },
    {duration: 0.7, ease: [0.5, -0.2, 0.7, 1]},
  ).then(() => tiruan.remove());
}
