"use client";

import { useEffect, useState } from "react";
import NavItems from "./NavItems";
import HamburgerMenu from "../HamburgerMenu/HamburgerMenu";

export default function NavBar() {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const scrollPercent = (scrollTop / docHeight) * 100;

      setIsSticky(scrollPercent > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* -- hamburger menu -- */}
      <HamburgerMenu />

      {/*  --- top navbar visible at top --- */}
      {!isSticky && (
        <div className="hidden md:block absolute top-0 w-full px-10 py-10 z-40">
          <div className="flex justify-end text-white">
            <NavItems />
          </div>
        </div>
      )}

      {/* --- sticky navbar --  */}
      <div
        className={`hidden md:block fixed top-0 z-50 w-full px-10 py-4
          bg-white/80 backdrop-blur-md shadow-sm
          transition-all duration-300
          ${
            isSticky
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-full pointer-events-none"
          }`}
      >
        <div className="flex justify-end text-gray-800">
          <NavItems />
        </div>
      </div>
    </>
  );
}
