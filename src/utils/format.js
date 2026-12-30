const WA = "6283824666534";

export const rupiah = (n) => `Rp ${n.toLocaleString("id-ID")}`;

export const linkWa = (nama) =>
  `https://wa.me/${WA}?text=${encodeURIComponent(`Halo Waroeng Narra, saya mau pesan ${nama}.`)}`;
