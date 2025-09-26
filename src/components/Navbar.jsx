import React, { useState } from "react";
import { FaTasks, FaBars, FaTimes } from "react-icons/fa";
import AnimatedSection from "./AnimatedSection";

const Navbar = () => {
const [isOpen, setIsOpen] = useState(false);
const [activeLink, setActiveLink] = useState("Home");

const navLinks = ["Home", "Dashboard", "About"];

return (
  <AnimatedSection>
    <nav className="flex sticky top-0 items-center justify-between px-6 py-4 shadow-md bg-white ">
      {/* Logo */}
    <a href="/" className="flex items-center gap-2 font-bold text-2xl text-blue-700">
        <FaTasks />
        <p>TaskFlow</p>
    </a>

      {/* Nav Links - Desktop */}
    <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
        {navLinks.map((link) => (
        <a
            href="#"
            key={link}
            className={`cursor-pointer transition ${
            activeLink === link
                ? "text-blue-600 font-semibold border-b-2 border-blue-700 "
                : " text-grey-700 hover:text-blue-600"
            }`}
            onClick={() => setActiveLink(link)}>
            {link}
        </a>
        ))}
    </ul>

      {/* Right Side */}
    <div className="flex items-center gap-4">
        {/* Sign In / Up - Desktop */}
        <div className="hidden md:flex gap-3">
        <a href="#" className="px-4 py-2 border border-blue-700 text-blue-600 rounded-lg hover:bg-blue-50 transition cursor-pointer">
        Sign In
        </a>
        <a href="#" className="px-4 py-2 border border-blue-700 bg-blue-700 text-white rounded-lg hover:bg-white hover:text-blue-700 transition cursor-pointer">
        Sign Up
        </a>
        </div>

        {/* Hamburger - Mobile */}
        <button
        className="md:hidden text-2xl text-blue-700"
        onClick={() => setIsOpen(!isOpen)} >
        {isOpen ? <FaTimes /> : <FaBars />}
        </button>
    </div>
    {/* Mobile Dropdown + Overlay */}
    {isOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}>
          </div>

          {/* Mobile Dropdown */}
          <div className="absolute top-full right-0 w-48 bg-white shadow-md rounded-lg flex flex-col mt-2 p-3 md:hidden">
            <ul className="flex flex-col gap-3 text-gray-700 font-medium mb-4">
              <li className="cursor-pointer hover:text-blue-700 " onClick={() => { setActiveLink("Home"); setIsOpen(false); }}>Home</li>
              <li className="cursor-pointer hover:text-blue-700 " onClick={() => { setActiveLink("Dashboard"); setIsOpen(false); }}>Dashboard</li>
              <li className="cursor-pointer hover:text-blue-700 " onClick={() => { setActiveLink("About"); setIsOpen(false); }}>About</li>
            </ul>
            <a href="#" className="px-2 py-2 mb-2 border border-blue-700 text-blue-600 rounded-lg hover:bg-blue-50 transition cursor-pointer">
              Sign In
            </a>
            <a href="#" className="px-2 py-2 border border-blue-700 bg-blue-700 text-white rounded-lg hover:bg-white hover:text-blue-700 transition cursor-pointer">
              Sign Up
            </a>
          </div>
        </>
    )}
    </nav>
    </AnimatedSection>
);
};

export default Navbar;
