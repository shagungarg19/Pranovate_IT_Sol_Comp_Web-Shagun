"use client";

import { motion } from "framer-motion";
import { FaLinkedin, FaInstagram, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-[#FFE6EC] via-[#FFF8FA] to-[#FFE6EC] py-12 px-6 overflow-hidden text-gray-800">
      {/* Decorative Background Circles */}
      <div className="absolute -top-20 -left-10 w-72 h-72 bg-[#FFB6C1]/40 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#FF6F91]/30 rounded-full blur-3xl"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-center text-center md:text-left"
      >
        {/* Column 1: Logo and About */}
        <div>
          <h2 className="text-3xl font-extrabold text-[#B63A6D] mb-3">Pranovate Pvt. Ltd.</h2>
          <p className="text-gray-700 leading-relaxed">
            Empowering students and professionals through innovative learning, real-world projects, and guided mentorship.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-[#B63A6D] mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-700">
            <li>
              <a href="#home" className="hover:text-[#FF6F91] transition">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-[#FF6F91] transition">
                About
              </a>
            </li>
            <li>
              <a href="#internships" className="hover:text-[#FF6F91] transition">
                Internships
              </a>
            </li>
            <li>
              <a href="#parttime" className="hover:text-[#FF6F91] transition">
                Part-Time
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-[#FF6F91] transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Info & Socials */}
        <div>
          <h3 className="text-xl font-semibold text-[#B63A6D] mb-4">Get in Touch</h3>
          <div className="flex flex-col space-y-3 text-gray-700">
            <p className="flex items-center justify-center md:justify-start gap-2">
              <FaEnvelope className="text-[#FF6F91]" /> Pranovateprivatelimited@gmail.com
            </p>
            <p className="flex items-center justify-center md:justify-start gap-2">
              <FaPhoneAlt className="text-[#FF6F91]" /> +91 7307748192
            </p>
            <p className="flex items-center justify-center md:justify-start gap-2">
              <FaMapMarkerAlt className="text-[#FF6F91]" /> Lucknow, India
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-start mt-5 gap-5">
            <a
              href="https://linkedin.com"
              target="_blank"
              className="bg-[#B63A6D] p-3 rounded-full text-white hover:bg-[#FF6F91] transition-transform transform hover:scale-110"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              className="bg-[#B63A6D] p-3 rounded-full text-white hover:bg-[#FF6F91] transition-transform transform hover:scale-110"
            >
              <FaInstagram size={18} />
            </a>
          </div>
        </div>
      </motion.div>

      {/* Bottom Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="relative z-10 mt-10 border-t border-white/30 pt-6 text-center text-gray-600 text-sm"
      >
        © {new Date().getFullYear()} <span className="text-[#B63A6D] font-semibold">Pranovate Pvt. Ltd.</span> | All Rights Reserved
      </motion.div>
    </footer>
  );
}
