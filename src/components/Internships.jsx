"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Internships() {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [resumeName, setResumeName] = useState("No file chosen");

  const internships = [
    {
      title: "Web Development",
      desc: "Work with React, Next.js, and Tailwind CSS to build production-ready web applications.",
      icon: "💻",
    },
    {
      title: "Data Analytics",
      desc: "Analyze datasets, visualize trends, and create data-driven reports using Python or Excel.",
      icon: "📊",
    },
    {
      title: "Artificial Intelligence",
      desc: "Dive into neural networks and intelligent systems with hands-on AI mini-projects.",
      icon: "🤖",
    },
    {
      title: "Cybersecurity",
      desc: "Learn how to secure applications, perform vulnerability scans, and defend systems.",
      icon: "🛡️",
    },
    {
      title: "Digital Marketing",
      desc: "Master SEO, campaigns, and social media analytics while growing real brand visibility.",
      icon: "📈",
    },
  ];

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .sendForm(
        "service_1ijjn0q", // ✅ Your EmailJS Service ID
        "template_0tpkdct", // ✅ Your Template ID
        form.current,
        "35DfpiNkBXTkEGlgG" // ✅ Your Public Key
      )
      .then(
        () => {
          setIsSending(false);
          setSent(true);
          e.target.reset();
          setResumeName("No file chosen");
          setTimeout(() => setSent(false), 4000);
        },
        (error) => {
          setIsSending(false);
          console.error("FAILED...", error);
          alert("❌ Something went wrong. Please try again later.");
        }
      );
  };

  return (
    <section
      id="internships"
      className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#FFF8FA] via-[#FFE6EC] to-[#FFF8FA] px-6 py-20 overflow-hidden"
    >
      {/* Decorative blurred circles */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#FFB6C1]/40 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#FF6F91]/30 rounded-full blur-3xl animate-pulse"></div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl font-extrabold text-[#B63A6D] mb-14 text-center z-10"
      >
        Explore <span className="text-[#FF6F91]">Internship Opportunities</span>
      </motion.h2>

      {/* Internship Cards */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mb-24">
        {internships.map((intern, i) => (
          <motion.div
            key={intern.title}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ scale: 1.05 }}
            className="p-8 bg-white/50 backdrop-blur-xl border border-white/40 rounded-3xl shadow-md hover:shadow-2xl transition-all duration-300"
          >
            <div className="text-5xl mb-4">{intern.icon}</div>
            <h3 className="text-2xl font-bold text-[#B63A6D] mb-3">
              {intern.title}
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed">{intern.desc}</p>
            <a
              href="#apply-form"
              className="inline-block bg-[#B63A6D] text-white px-6 py-2 rounded-full font-medium hover:bg-[#FF6F91] transition"
            >
              Apply Now
            </a>
          </motion.div>
        ))}
      </div>

      {/* Application Form */}
      <motion.div
        id="apply-form"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 bg-white/60 backdrop-blur-xl border border-white/40 shadow-2xl p-10 rounded-3xl max-w-3xl w-full text-center hover:shadow-pink-200/50 transition-shadow duration-300"
      >
        <h3 className="text-3xl font-bold text-[#B63A6D] mb-4">
          Submit Your Application
        </h3>
        <p className="text-gray-700 mb-8">
          Fill your details below — your application goes directly to{" "}
          <span className="font-semibold text-[#FF6F91]">Pranjal (Co-Founder)</span>.
        </p>

        <form ref={form} onSubmit={sendEmail} className="grid grid-cols-1 gap-4">
          <input
            type="text"
            name="user_name"
            placeholder="Full Name"
            className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#B63A6D]"
            required
          />
          <input
            type="email"
            name="user_email"
            placeholder="Email Address"
            className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#B63A6D]"
            required
          />
          <input
            type="text"
            name="user_contact"
            placeholder="Contact Number"
            className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#B63A6D]"
            required
          />
          <select
            name="user_internship"
            className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#B63A6D]"
            required
          >
            <option value="">Select Internship Domain</option>
            <option value="Web Development">Web Development</option>
            <option value="Data Analytics">Data Analytics</option>
            <option value="Artificial Intelligence">Artificial Intelligence</option>
            <option value="Cybersecurity">Cybersecurity</option>
            <option value="Digital Marketing">Digital Marketing</option>
          </select>

          {/* Resume Upload */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <label
              htmlFor="resume"
              className="bg-[#B63A6D] text-white px-5 py-2 rounded-full cursor-pointer hover:bg-[#FF6F91] transition w-full sm:w-auto text-center"
            >
              Upload Resume
            </label>
            <input
              type="file"
              id="resume"
              name="resume"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={(e) =>
                setResumeName(e.target.files[0]?.name || "No file chosen")
              }
              required
            />
            <span className="text-gray-600 text-sm truncate w-full sm:w-auto">
              📎 {resumeName}
            </span>
          </div>

          <textarea
            name="message"
            placeholder="Tell us why you want to join this internship"
            rows="3"
            className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#B63A6D]"
            required
          ></textarea>

          <button
            type="submit"
            disabled={isSending}
            className="mt-4 bg-[#B63A6D] text-white py-3 rounded-full text-lg font-medium hover:bg-[#FF6F91] transition disabled:opacity-60"
          >
            {isSending ? "Submitting..." : "Submit Application"}
          </button>
        </form>

        {sent && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-green-600 mt-4 font-semibold"
          >
            ✅ Application submitted successfully! We’ll get back to you soon.
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
