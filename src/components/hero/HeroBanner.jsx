// src/components/hero/HeroBanner.jsx
import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const categories = [
  { id: 1, title: "Rings", img: "src/assets/rings-1.png" },
  { id: 2, title: "Earrings", img: "src/assets/earring-2.png" },
  { id: 3, title: "Tanmariya", img: "src/assets/tanmaniya-3.png" },
  { id: 4, title: "Bangles", img: "src/assets/bangles-4.png" },
  { id: 5, title: "Bracelets", img: "src/assets/braclet-5.png" },
  { id: 6, title: "Pendants", img: "src/assets/pendants-main.png" },
  { id: 7, title: "Rings", img: "src/assets/rings-1.png" }
];

const HeroBanner = () => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: -160, behavior: "smooth" });
  };
  const scrollRight = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: 160, behavior: "smooth" });
  };

  return (
    <section className="w-full bg-white">
      <div className="relative">
        <div
          className="h-[480] md:h-[480px] bg-cover bg-center"
          style={{
            backgroundImage: `url('src/assets/hero-bg.jpg')`,
          }}
        >
          <div className="h-full w-full to-transparent"></div>
        </div>

        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4 flex items-center justify-between">
    
            <div className="hidden md:block w-1/3 relative pointer-events-none">
              <img
                src="/assets/hero/jewel.png"
                alt="jewellery deco"
                className="absolute right-0 -bottom-6 w-[320px] md:w-[420px] object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>

        <div className="absolute top-6 right-6 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-amber-300" />
          <span className="h-2 w-2 rounded-full bg-white/40" />
          <span className="h-2 w-2 rounded-full bg-white/40" />
        </div>

        <div className="absolute left-4 top-44 md:top-56">
          <button className="flex items-center justify-center h-12 w-12 rounded-full bg-emerald-700 text-white shadow-lg">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 2v6" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-10 md:-mt-14">
        <div className="relative bg-white rounded-xl shadow-sm py-6 px-4">
          <button
            onClick={scrollLeft}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 hidden md:flex h-10 w-10 items-center justify-center rounded-full border border-gray-100 bg-white shadow-sm"
            aria-label="scroll-left"
          >
            <ChevronLeft size={18} />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto no-scrollbar px-10 md:px-6 items-center py-1"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {categories.map((cat) => (
              <div key={cat.id} className="flex flex-col items-center min-w-[90px]">
                <div className="h-20 w-20 rounded-full border-2 border-emerald-600/10 flex items-center justify-center bg-white shadow-sm">
                  <img src={cat.img} alt={cat.title} className="h-12 w-12 object-contain" />
                </div>
                <div className="mt-2 text-xs text-gray-600">{cat.title}</div>
                <div className="h-1 w-10 mt-2 bg-emerald-600 rounded-full" />
              </div>
            ))}
          </div>

          <button
            onClick={scrollRight}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 hidden md:flex h-10 w-10 items-center justify-center rounded-full border border-gray-100 bg-white shadow-sm"
            aria-label="scroll-right"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="h-8 md:h-12" />
    </section>
  );
};

export default HeroBanner;
