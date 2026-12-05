import React, { useEffect, useRef } from "react";

const CLIPS = [
  { id: 1, caption: "Finishing a yoke casting" },
  { id: 2, caption: "Drum with ring gear" },
  { id: 3, caption: "Painted yokes" },
  { id: 4, caption: "Machine shop" },
  { id: 5, caption: "Drums in stock" },
  { id: 6, caption: "Our factory, Ahmedabad" },
];

// Muted looping clip: loads only near the viewport, plays only while visible.
const Clip = ({ id, caption, hideMobile }) => {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) { v.controls = true; return undefined; }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            if (v.preload !== "auto") { v.preload = "auto"; }
            const p = v.play();
            if (p && p.catch) p.catch(() => {});
          } else {
            v.pause();
          }
        });
      },
      { rootMargin: "150px 0px", threshold: 0.25 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <figure className={`relative bg-black aspect-video overflow-hidden m-0 ${hideMobile ? "max-md:hidden" : ""}`} data-testid={`factory-clip-${id}`}>
      <video
        ref={ref}
        className="absolute inset-0 w-full h-full object-cover"
        poster={`/images/factory/factory-${id}.webp`}
        muted
        loop
        playsInline
        preload="none"
        aria-label={caption}
      >
        <source src={`/videos/factory-${id}.mp4`} type="video/mp4" />
      </video>
      <figcaption className="absolute left-0 right-0 bottom-0 px-4 pt-10 pb-3 text-white text-[13px] font-bold uppercase tracking-[0.08em] bg-gradient-to-t from-black/70 to-transparent pointer-events-none">
        {caption}
      </figcaption>
    </figure>
  );
};

const FactoryVideos = ({ ids = [1, 2, 3, 4], cols = "sm:grid-cols-2" }) => (
  <div className={`grid grid-cols-1 ${cols} gap-4 md:gap-6`}>
    {CLIPS.filter((c) => ids.includes(c.id)).map((c, i) => <Clip key={c.id} {...c} hideMobile={i >= 2} />)}
  </div>
);

export default FactoryVideos;
