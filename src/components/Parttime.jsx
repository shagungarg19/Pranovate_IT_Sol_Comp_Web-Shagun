"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function PartTimeJobs() {
  const jobs = [
    {
      title: "Frontend Web Developer",
      desc: "Work with React, Tailwind, and Next.js to create modern, responsive UIs.",
      icon: "💻",
    },
    {
      title: "UI/UX Designer",
      desc: "Design clean, user-friendly interfaces using Figma or Adobe XD.",
      icon: "🎨",
    },
    {
      title: "Data Analyst",
      desc: "Work with datasets, build dashboards, and extract insights using Python or Excel.",
      icon: "📊",
    },
    {
      title: "Cybersecurity Intern",
      desc: "Assist in monitoring systems, finding vulnerabilities, and enhancing digital security.",
      icon: "🛡️",
    },
    {
      title: "AI Research Assistant",
      desc: "Help build and fine-tune AI models for real-world applications.",
      icon: "🤖",
    },
    {
      title: "Digital Marketing Associate",
      desc: "Plan and execute campaigns to grow online presence and engagement.",
      icon: "📈",
    },
  ];

  return (
    <section
      id="parttime"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-[#FFF8FA] via-[#FFE6EC] to-[#FFF8FA] px-6 py-20 overflow-hidden"
    >
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#FFB6C1]/40 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#FF6F91]/30 rounded-full blur-3xl"></div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 bg-white/30 backdrop-blur-lg border border-white/40 shadow-2xl p-10 md:p-16 rounded-3xl max-w-5xl text-center"
      >
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl md:text-5xl font-extrabold mb-6 text-[#B63A6D]"
        >
          Part-Time <span className="text-[#FF6F91]">Opportunities</span>
        </motion.h2>

        <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-10">
          Explore part-time positions in{" "}
          <span className="font-semibold text-[#B63A6D]">
            AI, Web Development, Data Analytics, Cybersecurity, and Digital Marketing
          </span>
          . Join{" "}
          <span className="font-semibold text-[#B63A6D]">Pranovate IT Solutions</span>{" "}
          and gain valuable industry experience while pursuing your studies.
        </p>

        {/* Job Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobs.map((job, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white/50 p-6 rounded-2xl border border-white/40 shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="text-5xl mb-3">{job.icon}</div>
              <h3 className="text-2xl font-bold text-[#B63A6D] mb-2">{job.title}</h3>
              <p className="text-gray-700 mb-4">{job.desc}</p>
              <button
                onClick={() =>
                  window.open(
                    `mailto:Pranovateprivatelimited@gmail.com?subject=Part-Time Job Application - ${encodeURIComponent(
                      job.title
                    )}&body=Hello Pranovate Team,%0D%0A%0D%0AI am interested in applying for the ${job.title} role.%0D%0A%0D%0AName:%0D%0AContact No:%0D%0AEmail:%0D%0A%0D%0ARegards,%0D%0A[Your Name]`
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#FF6F91] text-white font-medium hover:bg-[#B63A6D] transition-all"
              >
                Apply Now <ArrowRight size={18} />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="mt-12 text-gray-700 text-lg">
          <p>
            📧 <span className="font-medium text-[#B63A6D]">Email:</span>{" "}
            Pranovateprivatelimited@gmail.com
          </p>
          <p>
            📞 <span className="font-medium text-[#B63A6D]">Contact:</span> 7307748192
          </p>
        </div>
      </motion.div>
    </section>
  );
}
