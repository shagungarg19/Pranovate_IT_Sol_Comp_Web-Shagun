"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import logo from "@/assets/logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-[#FFE6EC] fixed top-0 left-0 w-full shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* LOGO */}
        <div className="flex items-center gap-3">
          <Image src={logo} alt="Pranovate Logo" width={40} height={40} />
          <h1 className="text-xl md:text-2xl font-bold text-[#B63A6D]">
            Pranovate IT Solution
          </h1>
        </div>

        {/* ✅ Desktop Links (visible on md and above) */}
        <div className="hidden md:flex items-center gap-10 font-medium text-[#B63A6D] text-lg">
          <Link href="/" className="hover:text-[#FF6F91] transition">Home</Link>
          <Link href="#about" className="hover:text-[#FF6F91] transition">About</Link>
          <Link href="#internships" className="hover:text-[#FF6F91] transition">Internships</Link>
          <Link href="#parttime" className="hover:text-[#FF6F91] transition">Part-Time</Link>
          <Link href="#contact" className="hover:text-[#FF6F91] transition">Contact</Link>
        </div>

        {/* ✅ Hamburger icon (only on small screens) */}
        <div className="block md:hidden">
          {menuOpen ? (
            <FiX
              className="text-3xl text-[#B63A6D] cursor-pointer"
              onClick={() => setMenuOpen(false)}
            />
          ) : (
            <FiMenu
              className="text-3xl text-[#B63A6D] cursor-pointer"
              onClick={() => setMenuOpen(true)}
            />
          )}
        </div>
      </div>

      {/* ✅ Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#FFE6EC] shadow-lg flex flex-col items-center py-4 space-y-4 font-medium text-[#B63A6D] text-lg animate-slideDown">
          <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="#about" onClick={() => setMenuOpen(false)} >About</Link>
          <Link href="#internships" onClick={() => setMenuOpen(false)}>Internships</Link>
          <Link href="/parttime" onClick={() => setMenuOpen(false)}>Part-Time</Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
        </div>
      )}
    </nav>
  );
}
