import React from "react";
import { motion } from "framer-motion";

const skills = [
    { name: "HTML5", level: 90 },
    { name: "CSS3", level: 90 },
    { name: "JavaScript", level: 92 },
  { name: "React js", level: 90 },
  { name: "Tailwind CSS", level: 88 },
  { name: "MySql", level: 86 },
  { name: "Java", level: 70 },
  { name: "Git", level: 75 },
   { name: "Github", level: 70 },
   { name: "Mango DB", level: 73},
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-20 bg-(--card) relative overflow-hidden"
    >
      {/* Background motion shapes */}
      <motion.div
        className="absolute top-20 left-40 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"
        animate={{ y: [0, 40, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl"
        animate={{ y: [0, -50, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-extrabold text-center mb-12 text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-purple-500"
        >
          Skills
        </motion.h2>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              viewport={{ once: true }}
              className="relative p-5 rounded-2xl border border-gray-800 bg-(--bg)/40 backdrop-blur-md shadow-md"
            >
              <h3 className="font-semibold text-lg mb-2">{skill.name}</h3>
              <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="h-2 rounded-full bg-linear-to-r from-indigo-500 to-purple-500"
                ></motion.div>
              </div>
              <p className="text-sm text-gray-400 mt-2">{skill.level}%</p>

              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 rounded-2xl bg-linear-to-r from-indigo-500/5 to-purple-500/5 opacity-0 hover:opacity-100 transition duration-300"
                whileHover={{ opacity: 0.15 }}
              ></motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
