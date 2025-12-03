import React from "react";
import {
  Search,
  MapPin,
  Sparkles,
  Tag,
  Heart,
  ShoppingCart,
  FileText,
  ChevronDown,
  User
} from "lucide-react";

const MainNav = ({ onLoginClick, user }) => {
  const isLoggedIn = user?.provider === "google";

  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-4 py-3">

        <div className="flex items-center gap-3">
          <img
            src="src/assets/logo.jpg"
            alt="Gemlay Logo"
            className="h-10 w-auto object-contain"
          />
        </div>

        <div className="flex-1 px-6">
          <div className="relative max-w-[800px] mx-auto">
            <input
              type="text"
              placeholder="Search Products..."
              className="w-full rounded-full border border-gray-300 py-3 px-5 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-3">
              <button
                className="flex items-center justify-center w-9 h-9 rounded-full bg-white border border-gray-200 shadow-sm"
                aria-label="search-button"
              >
                <Search size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button className="flex flex-col items-center text-xs text-gray-600 hover:text-black">
            <Sparkles size={20} />
            <span className="mt-1">GSP</span>
          </button>

          <button className="flex flex-col items-center text-xs text-gray-600 hover:text-black">
            <Tag size={20} />
            <span className="mt-1">OFFERS</span>
          </button>

          <button className="flex flex-col items-center text-xs text-gray-600 hover:text-black">
            <Heart size={20} />
            <span className="mt-1">WISHLIST</span>
          </button>

          <button className="flex flex-col items-center text-xs text-gray-600 hover:text-black relative">
            <ShoppingCart size={20} />
            <span className="mt-1">CART</span>
            <span className="absolute -top-1 -right-2 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-medium leading-none text-white bg-red-600 rounded-full">
              2
            </span>
          </button>

          <button className="flex flex-col items-center text-xs text-gray-600 hover:text-black">
            <FileText size={20} />
            <span className="mt-1">VERIFY REPORT</span>
          </button>

          <div className="hidden sm:block h-6 w-px bg-gray-200" />

          {/* ⚡ CONDITIONAL UI: Logged-in vs Logged-out */}
          {isLoggedIn ? (
            <>
              {/* LOGGED-IN VIEW */}
              <div className="flex items-center gap-2 pl-2">
                <div className="text-right">
                  <div className="text-xs text-gray-500">Hi,</div>
                  <div className="text-sm font-medium">{user.displayName}</div>
                </div>

                <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
                                 <User size={20} />

                </div>
              </div>
            </>
          ) : (
            <>
              {/* LOGGED-OUT VIEW */}
              <button
                onClick={onLoginClick}
                className="flex flex-col items-center text-xs text-gray-600 hover:text-black"
              >
                <User size={20} />
                <span className="mt-1">LOGIN</span>
              </button>
            </>
          )}

        </div>
      </div>
    </header>
  );
};

export default MainNav;
