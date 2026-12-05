import React, { useEffect, useRef } from "react";

const CLIPS = [
  { id: 1, caption: "Lifting a drum into the container" },
  { id: 2, caption: "Loading the container" },
  { id: 3, caption: "Getting parts ready" },
  { id: 4, caption: "Container ready for loading" },
];

// Portrait, muted, looping clip: loads near the viewport, plays only while visible.
const Clip = ({ id, caption }) => {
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
            v.preload = "auto";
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
    <figure className="relative bg-black aspect-[9/16] overflow-hidden m-0" data-testid={`dispatch-clip-${id}`}>
      <video
        ref={ref}
        className="absolute inset-0 w-full h-full object-cover"
        poster={`/images/export/dispatch-${id}.webp`}
        muted
        loop
        playsInline
        preload="none"
        aria-label={caption}
      >
        <source src={`/videos/dispatch-${id}.mp4`} type="video/mp4" />
      </video>
      <figcaption className="absolute left-0 right-0 bottom-0 px-3 pt-10 pb-3 text-white text-[12px] md:text-[13px] font-bold uppercase tracking-[0.08em] bg-gradient-to-t from-black/75 to-transparent pointer-events-none">
        {caption}
      </figcaption>
    </figure>
  );
};

const DispatchVideos = () => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
    {CLIPS.map((c) => <Clip key={c.id} {...c} />)}
  </div>
);

export default DispatchVideos;
