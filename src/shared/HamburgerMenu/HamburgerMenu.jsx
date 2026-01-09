"use client";

import { useEffect, useState } from "react";

const menuSections = [
  { id: "top", label: "TOP", link: "#top" },
  { id: "vision", label: "VISION", link: "#vision" },
  { id: "message", label: "MESSAGE", link: "#message" },
  { id: "service", label: "SERVICE", link: "#service" },
  { id: "story", label: "STORY", link: "#story" },
  { id: "profile", label: "PROFILE", link: "#profile" },
];

export default function HamburgerMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "unset";
    return () => (document.body.style.overflow = "unset");
  }, [open]);

  return (
    <div className="absolute top-5 right-5 md:hidden">
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="md:hidden p-2 text-white"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-full w-full 
        transform transition-transform duration-300 md:hidden
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* -- close icon -- */}
        <div className="h-20 bg-transparent flex items-center justify-end px-7">
          <button onClick={() => setOpen(false)} aria-label="Close menu">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* --- menu items --- */}
        <nav className="flex flex-col bg-white">
          {menuSections.map((item) => (
            <a
              key={item.id}
              href={item.link}
              onClick={() => setOpen(false)}
              className="flex items-center justify-start gap-x-2 px-2 py-4 border-b border-gray-300
                         hover:bg-gray-50 transition"
            >
              {/* -- arrow svg -- */}
              <svg
                className="w-4 h-4 text-gray-800"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" d="M9 5l7 7-7 7" />
              </svg>

              <span className="text-sm font-medium text-gray-800">
                {item.label}
              </span>
            </a>
          ))}
        </nav>
      </aside>
    </div>
  );
}
