import React from "react";
import { motion } from "framer-motion";

const education = [
  {
    title: "B.Tech Information Technology",
    org: "Joginpally B.R. Engineering College",
    period: "2021 — 2025",
    details:
      "Specialized in software engineering. Final year project focused on realtime data pipelines and scalable system design.",
  },
   {
    title: "Intermediate (MPC)",
    org: "Krishnaveni Junior College",
    period: "2019 — 2021",
    details:
      "Science stream with Computer Science. Developed a foundational understanding of algorithms and logic building.",
  },
  {
    title: "High School",
    org: "Z.P High School",
    period: "2018 — 2019",
    details:
      "Science stream with Computer Science. Developed a foundational understanding of algorithms and logic building.",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="relative py-20 overflow-hidden bg-(--bg)/40"
    >
      {/* Floating background lights */}
      <motion.div
        className="absolute top-10 left-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl"
        animate={{ y: [0, 40, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
        animate={{ y: [0, -50, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-extrabold text-center mb-16 text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-purple-500"
        >
          Education
        </motion.h2>

        {/* Timeline */}
        <div className="relative border-l border-gray-800 pl-6 space-y-12">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              className="relative group"
            >
              {/* Dot indicator */}
              <div className="absolute -left-[11px] top-2 w-5 h-5 rounded-full bg-linear-to-r from-indigo-500 to-purple-500 border-2 border-gray-900 shadow-lg group-hover:scale-125 transition-transform duration-300"></div>

              {/* Card */}
              <div className="bg-(--bg)/40 backdrop-blur-md border border-gray-800 p-6 rounded-2xl shadow-md transition-all duration-300 hover:border-primary hover:shadow-primary/20">
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {edu.title}
                    </h3>
                    <p className="text-gray-400">{edu.org}</p>
                  </div>
                  <span className="text-sm text-gray-500">{edu.period}</span>
                </div>
                <p className="mt-4 text-gray-300 leading-relaxed">
                  {edu.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
