import Hero from "../sections/Hero";
import VideoWarung from "../sections/VideoWarung";
import CaraPesan from "../sections/CaraPesan";
import Faq from "../sections/Faq";
import Section from "../components/ui/Section";
import Daftar from "../components/ui/Daftar";

const kelebihan = [
  ["Banyak Pilihan", "Jajanan dan minuman dalam satu tempat."],
  ["Tempat Nyaman", "Enak buat nongkrong bareng teman."],
  ["Ramah di Kantong", "Harga bersahabat untuk jajan harian."],
];

export default function Beranda() {
  return (
    <main>
      <Hero />
      <Section judul="Kenapa Waroeng Narra?" gelap>
        <Daftar data={kelebihan} />
      </Section>
      <Section judul="Intip Suasana Waroeng Narra">
        <VideoWarung />
      </Section>
      <Section judul="Cara Pesan" gelap>
        <CaraPesan />
      </Section>
      <Section judul="Pertanyaan yang Sering Diajukan">
        <Faq />
      </Section>
      <Section judul="Lokasi dan Jam Buka" gelap>
        <p className="mb-6 max-w-2xl text-lg">
          Dusun Karang Jaya, Desa Mangunjaya, Kec. Anjatan, Indramayu · Buka
          14.00 - 21.00 WIB
        </p>
        <a
          href="https://wa.me/6283824666534"
          target="_blank"
          rel="noreferrer"
          className="inline-block rounded-sm bg-[#6E1F2F] px-6 py-3 font-semibold text-white"
        >
          Pesan via WhatsApp
        </a>
      </Section>
    </main>
  );
}
