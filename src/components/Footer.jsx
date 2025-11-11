import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

const socials = [
  { icon: <Github size={22} />, link: "https://github.com/krishna54102" },
  { icon: <Linkedin size={22} />, link: "https://www.linkedin.com/in/krishna-prasad-vadithya-921509272" },
  { icon: <Mail size={22} />, link: "mailto:vadithyakrishnaprasad60@gmail.com" },
];

const Footer = () => {
  return (
    <footer className="py-12 mt-20 text-center relative overflow-hidden">
      {/* Subtle animated gradient background */}
      <motion.div
        className="absolute inset-0 bg-linear-to-t from-indigo-900/20 to-transparent blur-3xl"
        animate={{ opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          className="flex justify-center gap-6 mb-6"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {socials.map((s, i) => (
            <motion.a
              key={i}
              href={s.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{
                scale: 1.2,
                color: "#818cf8",
                textShadow: "0px 0px 8px rgba(129, 140, 248, 0.8)",
              }}
              transition={{ type: "spring", stiffness: 200 }}
              className="text-gray-400 hover:text-indigo-400 transition-colors"
            >
              {s.icon}
            </motion.a>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-sm text-gray-500"
        >
          © {new Date().getFullYear()} <span className="text-indigo-400 font-medium">kp</span>. Built with ❤️ using{" "}
          <span className="text-purple-400">React</span> &{" "}
          <span className="text-indigo-400">Tailwind CSS</span>.
        </motion.p>
      </div>
    </footer>
  );
};

export default Footer;
