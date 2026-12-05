import React from "react";

const PHOTOS = [
  { src: "/images/factory/floor-1.webp", caption: "Production floor", alt: "MP Brand production floor with finished mixer drums and ring gears" },
  { src: "/images/factory/floor-2.webp", caption: "Production floor with overhead crane", alt: "MP Brand factory shed with overhead crane and cast parts" },
  { src: "/images/factory/stores.webp", caption: "Finished parts store", alt: "Stock of painted cast iron mixer parts in the MP Brand store" },
  { src: "/images/factory/building.webp", caption: "Factory entrance", alt: "MP Brand factory building and entrance gate in Ahmedabad" },
];

// Real photos of the works, shown as a plain grid. ids picks which photos to show.
const FactoryGallery = ({ ids = [0, 1, 2, 3] }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6" data-testid="factory-gallery">
    {ids.map((i) => (
      <figure key={PHOTOS[i].src} className="relative m-0 overflow-hidden bg-[#F4F5F7] aspect-[16/9]">
        <img src={PHOTOS[i].src} alt={PHOTOS[i].alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <figcaption className="absolute left-0 right-0 bottom-0 px-4 pt-10 pb-3 text-white text-[13px] font-bold uppercase tracking-[0.08em] bg-gradient-to-t from-black/70 to-transparent">
          {PHOTOS[i].caption}
        </figcaption>
      </figure>
    ))}
  </div>
);

export default FactoryGallery;
