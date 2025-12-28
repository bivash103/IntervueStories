import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { PiMicrophoneStageFill } from "react-icons/pi";
import { RxHamburgerMenu } from "react-icons/rx";
import { CgProfile } from "react-icons/cg";
import { useAppContext } from "../context/AppContext";

const Navbar = () => {
  const { token, logout } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const menuLinks = [
    { name: "Home", path: "/" },
    { name: "Experience", path: "/experience" },
    { name: "Roadmap", path: "/roadmap" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const handleLogout = () => {
    setMobileOpen(false);
    setProfileOpen(false);
    logout();
    navigate("/");
  };

  return (
    <>
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full bg-[#FFEEEE] z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-17">

            {/* LOGO */}
            <div className="flex items-center gap-3">
              <PiMicrophoneStageFill className="text-2xl text-slate-700" />
              <span className="text-lg font-bold uppercase text-slate-600">
                IntervueStories
              </span>
            </div>

            {/* DESKTOP NAV */}
            {token && (
              <nav className="hidden md:flex items-center gap-10">
                {menuLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`text-lg transition ${
                      location.pathname === link.path
                        ? "text-teal-700 font-semibold"
                        : "text-teal-500 hover:text-teal-700"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}

                {/* PROFILE */}
                <div className="relative">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="text-2xl text-blue-600"
                  >
                    <CgProfile />
                  </button>

                  {profileOpen && (
                    <div className="absolute right-0 mt-3 w-44 bg-white border rounded-lg shadow-lg">
                      <button
                        onClick={() => {navigate("/"),setProfileOpen(!profileOpen) }}
                        className="block w-full px-4 py-2 text-left text-sm hover:bg-gray-100"
                      >
                        My Profile
                      </button>
                      <button
                        onClick={handleLogout}
                        className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-100"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </nav>
            )}

            {/* MOBILE HAMBURGER (ALWAYS VISIBLE) */}
            {
              token &&<button
              onClick={() => setMobileOpen(true)}
              className="md:hidden text-2xl text-slate-700"
            >
              <RxHamburgerMenu />
            </button>
            }
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      {mobileOpen &&  (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />

          {/* Menu */}
          <div className="absolute top-0 right-0 h-full w-64 bg-white px-6 py-8 shadow-lg">
            <button
              onClick={() => setMobileOpen(false)}
              className="mb-6 text-lg font-semibold"
            >
              ✕
            </button>

            {menuLinks.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`block py-3 text-lg font-medium ${
                  location.pathname === item.path
                    ? "text-teal-700"
                    : "text-slate-700 hover:text-teal-600"
                }`}
              >
                {item.name}
              </Link>
            ))}

            {token && (
              <button
                onClick={handleLogout}
                className="mt-6 text-left text-red-600 font-medium"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}

      {/* PAGE SPACING */}
      <div className="h-16" />
    </>
  );
};

export default Navbar;


