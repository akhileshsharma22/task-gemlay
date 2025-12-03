// src/components/products/ProductCard.jsx
import React from "react";
import { Heart } from "lucide-react";

/**
 * ProductCard
 *
 * Props:
 * - image: string (path)
 * - title: string
 * - price: number | string
 * - oldPrice: number | string (optional)
 * - badge: "TRENDING" | "BEST SELLER" | "NEW" | null
 * - onBuy: function
 *
 * Usage:
 * <ProductCard
 *   image="/assets/products/ring-1.png"
 *   title="Yemarily Wings Diamond..."
 *   price="₹22,323"
 *   oldPrice="₹22,323"
 *   badge="TRENDING"
 * />
 */

const Badge = ({ label }) => {
  if (!label) return null;
  const bg =
    label === "TRENDING" ? "bg-emerald-50 text-emerald-600" :
    label === "BEST SELLER" ? "bg-rose-50 text-rose-600" :
    label === "NEW" ? "bg-sky-50 text-sky-600" :
    "bg-gray-50 text-gray-600";

  return (
    <div className={`inline-flex items-center gap-2 px-2 py-1 rounded-full text-xs font-medium ${bg} border border-gray-100`}>
      <span>{label}</span>
    </div>
  );
};

const ProductCard = ({ image, title, price, oldPrice, badge, onBuy }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm min-w-[220px] md:min-w-[240px]">
      {/* image area */}
      <div className="relative p-4">
        <div className="absolute right-4 top-4">
          <button className="p-1 rounded-full bg-white shadow text-gray-500 hover:text-rose-600">
            <Heart size={16} />
          </button>
        </div>

        <div className="flex items-start justify-center">
          <div className="rounded-xl bg-white p-3 shadow-[0_12px_32px_rgba(0,0,0,0.08)]">
            <img src={image} alt={title} className="w-36 h-36 object-contain" />
          </div>
        </div>

        {/* small badge */}
        <div className="absolute left-4 top-4">
          <Badge label={badge} />
        </div>
      </div>

      {/* content */}
      <div className="px-4 pb-4">
        {/* price row */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold">{price}</div>
            {oldPrice && (
              <div className="text-xs text-gray-400 line-through">{oldPrice}</div>
            )}
          </div>

          {/* color/metal indicator dots */}
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-amber-300 border border-gray-200" title="Gold" />
            <span className="h-3 w-3 rounded-full bg-white border border-gray-200" title="Diamond" />
          </div>
        </div>

        {/* title */}
        <div className="mt-3 text-xs text-gray-600 leading-snug line-clamp-2">
          {title}
        </div>

        {/* small extras */}
        <div className="mt-3 text-xs text-emerald-600 font-medium">
          10 % on Making Charges
        </div>

        {/* actions */}
        <div className="mt-4 flex items-center gap-3">
          <button className="flex-1 text-sm py-2 rounded-full border border-emerald-50 text-emerald-600 hover:bg-emerald-50">
            View Similar
          </button>
          <button
            onClick={onBuy}
            className="py-2 px-4 rounded-full bg-emerald-700 text-white text-sm shadow hover:brightness-95"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
