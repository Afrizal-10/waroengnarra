export default function Section({judul, gelap, children}) {
  return (
    <section className={gelap ? "bg-[#EDE6DD]" : ""}>
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <h2 className="mb-6 font-judul text-3xl font-bold">{judul}</h2>
        {children}
      </div>
    </section>
  );
}
