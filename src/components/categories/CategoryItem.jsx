import React from "react";


const CategoryItem = ({ img, title, subtitle, variant = "small", className = "" }) => {
  const isLarge = variant === "large";

  return (
    <div
      className={`relative overflow-hidden rounded-2xl ${isLarge ? "h-40 md:h-48" : "h-28 md:h-32"} ${className}`}
    >
      <img
        src={img}
        alt={title}
        className="object-cover w-full h-full block"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>

      <div className={`absolute bottom-4 left-4 ${isLarge ? "text-right" : ""}`}>
        <div className="text-sm text-white/90 tracking-wide font-medium">{title}</div>
        {subtitle && <div className="text-xs text-white/70">{subtitle}</div>}
      </div>
    </div>
  );
};

export default CategoryItem;
