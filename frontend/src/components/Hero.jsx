import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import Login from "./Login";
import { AppContext } from "../context/AppContext";

const Hero = () => {
  const [showLogin, setShowLogin] = useState(false);
  const { token } = useContext(AppContext);

  useEffect(() => {
    if (token) setShowLogin(false);
  }, [token]);

  return (
    <>
      {/* HERO SECTION */}
      <section
        className={`relative w-full transition-all duration-300
        ${showLogin ? "opacity-70" : "opacity-100"}
              min-h-[80vh] md:min-h-screen
              py-16 md:py-24`}
      >
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFEEEE] via-white to-[#E6FFFA]" />

        {/* Soft blur accents (responsive positions) */}
        <div className="absolute top-20 left-6 sm:left-20 w-48 sm:w-72 h-48 sm:h-72 bg-teal-300/20 blur-3xl rounded-full" />
        <div className="absolute bottom-20 right-6 sm:right-20 w-48 sm:w-72 h-48 sm:h-72 bg-pink-300/20 blur-3xl rounded-full" />

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6
                        flex flex-col-reverse md:flex-row
                        items-center justify-between gap-12">

          {/* TEXT */}
          <div className="max-w-xl text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-700 leading-tight">
              Welcome to{" "}
              <span className="text-teal-500">IntervueStories</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-500 mt-6 leading-relaxed">
              Share and explore real interview experiences to prepare smarter
              and gain confidence before interviews.
            </p>

            {!token && (
              <button
                onClick={() => setShowLogin(true)}
                className="mt-8 px-6 sm:px-8 py-3 rounded-xl bg-primary text-white
                           font-medium shadow-lg shadow-teal-500/30
                           hover:bg-primary-dull hover:-translate-y-1
                           transition-all duration-300"
              >
                Let’s Get Started
              </button>
            )}
          </div>

          {/* IMAGE */}
          <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md">
            <img
              src={assets.Hero_Logo}
              alt="Interview Illustration"
              className="w-full h-auto object-contain drop-shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* LOGIN POPUP */}
      {showLogin && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center
                     bg-black/30 backdrop-blur-sm px-4"
          onClick={() => setShowLogin(false)}
        >
          <div onClick={(e) => e.stopPropagation()}>
            <Login close={() => setShowLogin(false)} />
          </div>
        </div>
      )}
    </>
  );
};

export default Hero;
