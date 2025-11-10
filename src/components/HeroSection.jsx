"use client";
import Link from "next/link";

export default function HeroSection() {
  return (
    <main className="flex flex-col items-center text-center mt-40 px-6">
      <h1 className="text-5xl md:text-6xl font-extrabold leading-tight  mb-6 text-[#B63A6D]">
        Empowering <span className="text-[#FF6F91]">Students</span> with
        <br /> Real-World Opportunities
      </h1>
      <p className="text-lg md:text-xl text-[#6D4C55] max-w-2xl mb-10">
        Gain real-world experience with internships and part-time roles.  
        Build your skills, grow your confidence, and take the first step toward your dream career.
      </p>

      <Link
        href="#internships"
        className="bg-[#FF8FAB] hover:bg-[#FF6F91] text-white font-semibold px-10 py-3 rounded-full shadow-lg transition-transform transform hover:scale-105"
      >
        Explore Now
      </Link>
    </main>
  );
}
