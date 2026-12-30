const video = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export default function VideoWarung() {
  const hentikanLain = (e) => {
    e.currentTarget.querySelectorAll("video").forEach((v) => {
      if (v !== e.target) v.pause();
    });
  };

  return (
    <div
      onPlay={hentikanLain}
      className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-5 lg:overflow-visible"
    >
      {video.map((n) => (
        <video
          key={n}
          controls
          playsInline
          preload="metadata"
          aria-label={`Video Waroeng Narra ${n}`}
          className="aspect-[9/16] w-[60%] max-w-[240px] shrink-0 snap-start rounded-lg bg-black object-cover lg:w-full lg:max-w-none"
        >
          <source
            src={`${import.meta.env.BASE_URL}assets/videos/video${n}.mp4#t=0.1`}
            type="video/mp4"
          />
        </video>
      ))}
    </div>
  );
}
