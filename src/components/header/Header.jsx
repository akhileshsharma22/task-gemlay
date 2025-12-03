import React from "react";
import TopNav from "./TopNav";
import MainNav from "./MainNav";
import { Search, Heart, ShoppingCart, User } from "lucide-react";

const Header = ({ onLoginClick }) => {
  return (
    <header className="w-full bg-white text-gray-800">
      <TopNav />

<MainNav onLoginClick={onLoginClick} />    </header>
  );
};

export default Header;
