// src/components/features/FeatureCollections.jsx
import React from "react";

/**
 * FeatureCollections
 * - Renders two feature cards (Express Delivery / Special Discount)
 * - Small centered "COLLECTIONS" label
 * - 2x3 grid of collection cards (image only)
 */

const featureItems = [
  {
    id: 1,
    title: "EXPRESS",
    subtitle: "DELIVERY",
    img: "src/assets/news/truck.jpg",
  },
  {
    id: 2,
    title: "SPECIAL",
    subtitle: "DISCOUNT",
    img: "src/assets/news/gift.jpg",
  },
];

const collections = [
  { id: 1, title: "Cosmic Elegance", subtitle: "DISCOVER TRUE BEAUTY", img: "src/assets/news/pendant-1.jpg" },
  { id: 2, title: "Feather Light Fashion", subtitle: "GRACEFUL GLAMOUR", img: "src/assets/news/feather-light.jpg" },
  { id: 3, title: "Captivating Love", subtitle: "LOVE IN JUST TEN BEATS", img: "src/assets/news/love-3.jpg" },
  { id: 4, title: "Time Elevated", subtitle: "WATCH ACCESSORIES", img: "src/assets/news/watch.jpg" },
  { id: 5, title: "Effortless Style", subtitle: "ENDLESS BEAUTY ON YOUR FINGER", img: "src/assets/news/rings3-7.jpg" },
  { id: 6, title: "Solitaire Diamond", subtitle: "DIAMOND COLLECTION", img: "src/assets/news/ring-6.jpg" },
];

const FeatureCollections = () => {
  return (
    <section className="w-full bg-white">
      {/* Feature Row */}
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 py-8">
          {featureItems.map((f) => (
            <div
              key={f.id}
              className="flex-1 max-w-xl md:max-w-[46%] bg-white border border-gray-100 rounded-3xl p-6 shadow-sm"
            >
              <div className="flex items-center gap-5">

                {/* ◼ NO ROUNDED ICON BOX (your request) */}
                <div className="h-20 w-20 bg-gray-50 flex items-center justify-center border border-gray-100">
                  <img src={f.img} alt={f.title} className="h-12 w-12 object-contain" />
                </div>

                <div>
                  <div className="text-sm text-gray-500">{f.title}</div>
                  <div className="text-xl md:text-2xl font-semibold text-emerald-700">{f.subtitle}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Collections label */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center">
          <div className="text-center -mt-6 mb-6">
            <div className="mx-auto inline-block px-6 py-2 bg-white rounded-full shadow-[0_6px_18px_rgba(10,10,10,0.03)]">
              <div className="text-xs text-emerald-600 font-medium">COLLECTIONS</div>
              <div className="text-xs text-gray-400 uppercase tracking-wide mt-1">
                Discover your world of jewellery
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Collection Grid */}
      <div className="container mx-auto px-4 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((c) => (
            <div
              key={c.id}
              className="relative overflow-hidden rounded-2xl bg-gray-50 shadow-sm hover:shadow-md transition-shadow"
              style={{ minHeight: 140 }}
            >
              {/* image ONLY */}
              <img
                src={c.img}
                alt={c.title}
                className="object-cover w-full h-full block"
                style={{ aspectRatio: "16/9" }}
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center mt-6">
          <a
            href="/collections"
            className="inline-flex items-center gap-2 px-5 py-2 text-sm font-medium border border-emerald-100 rounded-full text-emerald-600 hover:bg-emerald-50"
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

export default FeatureCollections;
