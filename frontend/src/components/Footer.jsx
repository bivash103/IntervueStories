import React from "react";
import { PiMicrophoneStageFill } from "react-icons/pi";
import { useAppContext } from "../context/AppContext";

const Footer = () => {
  const { token } = useAppContext();
  if (!token) return null;

  return (
    <footer className="relative w-full mt-24 overflow-hidden">

      {/* Top glowing divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[1px] w-[80%] 
                      bg-gradient-to-r from-transparent via-teal-400 to-transparent" />

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br 
                      from-teal-50 via-white to-teal-100" />

      {/* Content */}
      <div className="relative flex flex-col items-center text-center py-5 px-3">

        {/* Icon with glow */}
        <div className="relative mb-3">
          <div className="absolute inset-0 blur-xl bg-teal-400/30 rounded-full"></div>
          <div className="relative w-16 h-16 flex items-center justify-center
                          rounded-full bg-white/70 backdrop-blur
                          border border-teal-200 text-teal-600 shadow-lg">
            <PiMicrophoneStageFill size={28} />
          </div>
        </div>

        {/* Brand text */}
        <h3 className="text-lg font-semibold text-gray-800 tracking-wide">
          IntervueStories
        </h3>

        {/* Links */}
        <div className="flex items-center gap-3 mt-3">
          <a
            href="#"
            className="text-sm font-medium text-gray-700
                       hover:text-teal-600 transition-colors"
          >
            Brand Guidelines
          </a>

          <span className="h-4 w-px bg-gray-300" />

          <a
            href="#"
            className="text-sm font-medium text-gray-700
                       hover:text-teal-600 transition-colors"
          >
            Trademark Policy
          </a>
        </div>

        {/* Bottom text */}
        <p className="mt-6 text-xs text-gray-500">
          © 2025 IntervueStories. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

