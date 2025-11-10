"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-[#FFE6EC] via-[#FFF8FA] to-[#FFE6EC] px-6 py-20 overflow-hidden">
      {/* Decorative blurred background circles */}
      <div className="absolute -top-10 -left-10 w-72 h-72 bg-[#FFB6C1]/40 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#FF6F91]/30 rounded-full blur-3xl"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 bg-white/30 backdrop-blur-lg border border-white/40 shadow-xl p-10 md:p-16 rounded-3xl max-w-3xl text-center"
      >
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl md:text-5xl font-extrabold mb-6 text-[#B63A6D]"
        >
          About <span className="text-[#FF6F91]">Us</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="text-gray-700 leading-relaxed text-lg md:text-xl"
        >
          <span className="font-semibold text-[#B63A6D]">Pranovate IT Solution</span> 
          &nbsp;is a forward-thinking education and career development company based in 
          <span className="text-[#FF6F91] font-medium"> Lucknow, India.</span> We bridge 
          the gap between academia and industry by providing{" "}
          <span className="font-semibold">internships, mentorships, and real-world training</span> 
          opportunities designed to prepare students and professionals for tomorrow’s digital world.
          <br /><br />
          We believe in the power of{" "}
          <span className="font-semibold text-[#B63A6D]">innovation</span> and{" "}
          <span className="font-semibold text-[#B63A6D]">practical learning</span>. 
          Our mission is to empower individuals to learn, grow, and lead through structured learning experiences, 
          expert-led sessions, and hands-on projects that shape confident, future-ready professionals.
        </motion.p>
      </motion.div>
    </section>
  );
}
