import React from "react";
import CategoryItem from "./CategoryItem";



const smallCats = [
  { id: 1, title: "BRACELET", img: "src/assets/news/bracelet.jpg" },
  { id: 2, title: "PENDANT", img: "src/assets/news/pendant.jpg" },
  { id: 3, title: "BANGLES", img: "src/assets/news/bangles.jpg" },
  { id: 4, title: "MANGALSUTRA", img: "src/assets/news/mangalsutra.jpg" },
];

const genderTiles = [
  { id: "w", title: "WOMEN", img: "src/assets/women.jpg" },
  { id: "m", title: "MEN", img: "src/assets/men.jpg" },
  { id: "k", title: "KIDS", img: "src/assets/kids.jpg" },
  { id: "u", title: "UNISEX", img: "src/assets/unisex.jpg" },
];

const CategoriesRow = () => {
  return (
    <section className="w-full bg-white">
      <div className="container mx-auto px-4 py-8">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <CategoryItem
            img="src/assets/news/rings.jpg"
            title="RINGS"
            subtitle=""
            variant="large"
          />
          <CategoryItem
            img="src/assets/news/earrings.jpg"
            title="EARRINGS"
            subtitle=""
            variant="large"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {smallCats.map((c) => (
            <CategoryItem key={c.id} img={c.img} title={c.title} variant="small" />
          ))}
        </div>

        <div className="flex justify-center mb-10">
          <a
            href="/collections"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-emerald-100 rounded-full text-emerald-600 hover:bg-emerald-50"
          >
            DISCOVER ALL
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M5 12h14M13 5l7 7-7 7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-6">
            <div className="h-[1px] w-16 bg-emerald-200" />
            <div>
              <div className="text-sm font-semibold tracking-wide text-gray-700">SHOP BY GENDER</div>
              <div className="text-xs text-emerald-500 uppercase mt-1">Discover your world of jewellery</div>
            </div>
            <div className="h-[1px] w-16 bg-emerald-200" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {genderTiles.map((g) => (
            <div
              key={g.id}
              className="relative rounded-2xl overflow-hidden shadow-sm"
              style={{ height: 220 }}
            >
              <img
                src={g.img}
                alt={g.title}
                className="absolute inset-0 w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 pointer-events-none" />

              <div className="absolute left-6 bottom-6 z-10">
                <div className="text-sm font-semibold text-white/95 tracking-wider">{g.title}</div>
              </div>

              <div className="absolute inset-0 pointer-events-none rounded-2xl ring-1 ring-white/30" />
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <a
            href="/collections"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-emerald-100 rounded-full text-emerald-600 hover:bg-emerald-50"
          >
            DISCOVER ALL
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M5 12h14M13 5l7 7-7 7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CategoriesRow;
