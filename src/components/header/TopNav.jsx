// src/components/header/TopNav.jsx
import React from "react";
import { MapPin } from "lucide-react";

const TopNav = () => {
  return (
    <div className="w-full bg-[#0D8A8A] text-white text-sm">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-4 py-1">

        {/* Center Text */}
        <p className="text-center w-full text-[12px] tracking-wide">
          Refer and earn extra discount.{" "}
          <span className="underline cursor-pointer text-blue-200">Click here…</span>
        </p>

        {/* Right Side */}
        <div className="flex items-center gap-5 whitespace-nowrap">

          {/* Pincode */}
          <div className="flex items-center gap-1 cursor-pointer">
            <span className="text-[12px]">Pincode</span>
            <MapPin size={15} />
          </div>

          {/* India Flag Round */}
          <div className="w-5 h-5 rounded-full overflow-hidden cursor-pointer">
            <img
              src="https://flagcdn.com/w20/in.png"
              alt="India Flag"
              className="w-full h-full object-cover"
            />
          </div>

        </div>

      </div>
    </div>
  );
};

export default TopNav;
