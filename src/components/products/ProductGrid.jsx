// src/components/products/ProductGrid.jsx
import React from "react";
import ProductCard from "./ProductCard";

/**
 * ProductGrid (static)
 * - Renders static "Trending Products" and "Best Sellers" sections
 * - Each section shows 5 static ProductCard components (hard-coded data)
 *
 * Make sure images exist in: public/assets/products/
 * e.g. ring-1.png ... ring-5.png
 */

const STATIC_PRODUCTS = [
  {
    id: 1,
    image: "src/assets/news/ring-2.jpg",
    title: "Yemarily Wings Diamond Ring - Yellow Gold",
    price: "₹22,323",
    oldPrice: "₹22,323",
    badge: "TRENDING",
  },
  {
    id: 2,
    image: "src/assets/news/ring-5.jpg",
    title: "Floral Halo Diamond Ring - Yellow Gold",
    price: "₹22,323",
    oldPrice: "₹22,323",
    badge: "BEST SELLER",
  },
  {
    id: 3,
    image: "src/assets/news/ring-3.jpg",
    title: "Classic Square Diamond Ring - Yellow Gold",
    price: "₹22,323",
    oldPrice: "₹22,323",
    badge: "NEW",
  },
  {
    id: 4,
    image: "src/assets/news/ring-1.jpg",
    title: "Elegant Cluster Diamond Ring - Yellow Gold",
    price: "₹22,323",
    oldPrice: "₹22,323",
    badge: "TRENDING",
  },
  {
    id: 5,
    image: "src/assets/news/ring-4.jpg",
    title: "Polished Band Diamond Ring - Yellow Gold",
    price: "₹22,323",
    oldPrice: "₹22,323",
    badge: "TRENDING",
  },
];

const SectionHeader = ({ title, subtitle }) => (
  <div className="text-center mb-6">
    <div className="flex items-center justify-center gap-6">
      <div className="h-[1px] w-16 bg-emerald-200" />
      <div>
        <div className="text-sm font-semibold tracking-wide text-gray-700">{title}</div>
        <div className="text-xs text-emerald-500 uppercase mt-1">{subtitle}</div>
      </div>
      <div className="h-[1px] w-16 bg-emerald-200" />
    </div>
  </div>
);

const ProductRow = ({ products }) => {
  return (
    <div className="overflow-hidden">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 px-4">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            image={p.image}
            title={p.title}
            price={p.price}
            oldPrice={p.oldPrice}
            badge={p.badge}
            onBuy={() => {}}
          />
        ))}
      </div>
    </div>
  );
};

const DiscoverAll = () => (
  <div className="flex justify-center mt-6 mb-10">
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
);

const ProductGrid = () => {
  return (
    <section className="w-full bg-white">
      <div className="container mx-auto py-8">
        <SectionHeader title="TRENDING PRODUCTS" subtitle="DISCOVER YOUR WORLD OF JEWELLERY" />
        <ProductRow products={STATIC_PRODUCTS} />
        <DiscoverAll />
      </div>

      <div className="container mx-auto py-8 border-t border-gray-100">
        <SectionHeader title="BEST SELLERS" subtitle="DISCOVER YOUR WORLD OF JEWELLERY" />
        <ProductRow products={STATIC_PRODUCTS} />
        <DiscoverAll />
      </div>
    </section>
  );
};

export default ProductGrid;
