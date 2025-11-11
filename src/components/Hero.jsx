import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-center px-6 overflow-hidden"
    >
      {/* Background blobs */}
      <motion.div
        className="absolute top-10 left-20 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl"
        animate={{ y: [0, 30, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-96 h-96 bg-purple-700/20 rounded-full blur-3xl"
        animate={{ y: [0, -40, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Content */}
      <div className="z-10">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight"
        >
          Hey, I'm{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-purple-500">
           Krishna Prasad
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl"
        >
          A Frontend Developer crafting fast, modern, and visually engaging web
          experiences with React and Tailwind CSS.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href="#projects"
            className="bg-primary px-8 py-3 rounded-full text-white font-medium hover:bg-indigo-600 transition"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="border border-primary px-8 py-3 rounded-full font-medium hover:bg-primary hover:text-white transition"
          >
            Contact Me
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-0.5 h-10 bg-gray-500 mx-auto rounded-full overflow-hidden">
          <motion.div
            className="w-full h-full bg-primary"
            animate={{ y: [-40, 40] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
