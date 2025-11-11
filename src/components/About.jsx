import React from "react";
import { motion } from "framer-motion";
import img from "../assets/myimage.jpg"; // make sure this image exists in /src/assets/

const About = () => {
  return (
    <section
      id="about"
      className="relative py-20 bg-(--bg)/40 overflow-hidden"
    >
      {/* Background animated glow shapes */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl"
        animate={{ y: [0, 30, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl"
        animate={{ y: [0, -30, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Main container */}
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-extrabold text-center mb-12 text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-purple-500"
        >
          About Me
        </motion.h2>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="md:flex items-center gap-10 bg-(--bg)/40 p-8 rounded-2xl backdrop-blur-lg border border-gray-800 shadow-lg"
        >
          {/* Profile Image */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="shrink-0 mx-auto md:mx-0"
          >
            <img
              src={img}
              alt="profile"
              className="rounded-2xl w-56 h-56 object-cover shadow-xl hover:scale-105 transition-transform duration-500"
            />
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-8 md:mt-0 space-y-6"
          >
            <p className="text-gray-300 leading-relaxed text-lg">
              I’m a Frontend Developer passionate about crafting modern, fast,
              and accessible web applications. I love creating experiences that
              blend clean design, delightful motion, and technical precision.
            </p>

            <ul className="grid sm:grid-cols-2 gap-3 text-gray-400">
              <li>📍 Based in: Hyderabad, India</li>
              <li>💼 Available for freelance / full-time</li>
              <li>⚙️ Main stack: React, Tailwind CSS</li>
              <li>✉️ Email: vadithyakrishnaprasad60@gmail.com</li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
