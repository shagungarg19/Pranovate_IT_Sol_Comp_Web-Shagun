"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Linkedin, Instagram, Globe } from "lucide-react";
import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Sending...");

    emailjs
      .send(
        "service_1ijjn0q", // ✅ your EmailJS service ID
        "template_0tpkdct", // ✅ your template ID
        formData,
        "35DfpiNkBXTkEGlgG" // ✅ your public key
      )
      .then(
        () => setStatus("✅ Message sent successfully!"),
        () => setStatus("❌ Failed to send. Please try again.")
      );
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#FFF8FA] via-[#FFE6EC] to-[#FFF8FA] px-6 py-20 overflow-hidden"
    >
      {/* Blurred background decorations */}
      <div className="absolute -top-10 -left-10 w-80 h-80 bg-[#FFB6C1]/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#FF6F91]/20 rounded-full blur-3xl"></div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-extrabold mb-12 text-[#B63A6D] text-center"
      >
        Contact <span className="text-[#FF6F91]">Us</span>
      </motion.h2>

      {/* Contact Card */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative bg-white/40 backdrop-blur-lg border border-white/50 rounded-3xl shadow-xl p-10 md:p-14 w-full max-w-5xl"
      >
        <div className="grid md:grid-cols-2 gap-10">
          {/* Left Section - Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#FFB6C1]/30 rounded-xl">
                <Mail className="text-[#B63A6D]" size={26} />
              </div>
              <div>
                <h4 className="font-semibold text-[#B63A6D]">Email</h4>
                <p className="text-gray-700">Pranovateprivatelimited@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#FFB6C1]/30 rounded-xl">
                <Phone className="text-[#B63A6D]" size={26} />
              </div>
              <div>
                <h4 className="font-semibold text-[#B63A6D]">Phone</h4>
                <p className="text-gray-700">+91 7307748192</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#FFB6C1]/30 rounded-xl">
                <MapPin className="text-[#B63A6D]" size={26} />
              </div>
              <div>
                <h4 className="font-semibold text-[#B63A6D]">Address</h4>
                <p className="text-gray-700">Lucknow, Uttar Pradesh, India</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-6 flex gap-5">
              <a
                href="https://www.linkedin.com/company/technicalclasses.tech/posts/?feedView=all"
                target="_blank"
                className="p-3 bg-[#FF6F91]/20 rounded-full hover:bg-[#FF6F91]/40 transition-all"
              >
                <Linkedin className="text-[#B63A6D]" size={28} />
              </a>
              <a
                href="https://www.instagram.com/pranjal.officials?igsh=YTMzYXN0cGZvemMx"
                target="_blank"
                className="p-3 bg-[#FF6F91]/20 rounded-full hover:bg-[#FF6F91]/40 transition-all"
              >
                <Instagram className="text-[#B63A6D]" size={28} />
              </a>
            </div>
          </div>

          {/* Right Section - Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 bg-white/70 p-6 rounded-2xl shadow-md"
          >
            <div>
              <label className="block text-[#B63A6D] font-semibold mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full px-4 py-2 rounded-lg border border-pink-200 focus:ring-2 focus:ring-[#FF6F91] outline-none"
              />
            </div>

            <div>
              <label className="block text-[#B63A6D] font-semibold mb-1">Email</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full px-4 py-2 rounded-lg border border-pink-200 focus:ring-2 focus:ring-[#FF6F91] outline-none"
              />
            </div>

            <div>
              <label className="block text-[#B63A6D] font-semibold mb-1">Message</label>
              <textarea
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows="4"
                className="w-full px-4 py-2 rounded-lg border border-pink-200 focus:ring-2 focus:ring-[#FF6F91] outline-none"
              ></textarea>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#FF6F91] to-[#B63A6D] text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-pink-200 transition-all"
            >
              <Send size={20} />
              Send Message
            </motion.button>

            {status && (
              <p
                className={`text-center mt-2 ${
                  status.includes("success") ? "text-green-600" : "text-red-500"
                }`}
              >
                {status}
              </p>
            )}
          </form>
        </div>
      </motion.div>
    </section>
  );
}
