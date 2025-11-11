import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";

const Contact = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const form = e.target;

    const data = {
      from_name: form.name.value,
      from_email: form.email.value,
      message: form.message.value,
    };

    try {
      // Replace placeholders with your actual EmailJS credentials
      await emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        data,
        "YOUR_PUBLIC_KEY"
      );
      alert("✅ Message sent successfully!");
      form.reset();
    } catch (err) {
      console.error("EmailJS Error:", err);
      alert("❌ Failed to send message — please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 px-6 overflow-hidden">
      {/* Decorative floating gradient orbs */}
      <motion.div
        className="absolute top-10 left-10 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"
        animate={{ y: [0, 30, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
        animate={{ y: [0, -40, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="relative max-w-3xl mx-auto z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-purple-500 mb-6"
        >
          Get In Touch
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 mb-10 max-w-xl mx-auto"
        >
          Interested in working together, hiring, or collaboration? Fill out the form below or email me directly at{" "}
          <span className="text-indigo-400 font-medium">vadithyakrishnaprasad60@gmail.com</span>.
        </motion.p>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="grid gap-5"
        >
          <motion.input
            whileFocus={{ scale: 1.02, borderColor: "#6366f1" }}
            name="name"
            required
            placeholder="Your name"
            className="p-3 rounded-lg bg-(--bg) border border-gray-800 text-gray-200 outline-none transition-all focus:ring-2 focus:ring-indigo-500/40"
          />

          <motion.input
            whileFocus={{ scale: 1.02, borderColor: "#6366f1" }}
            name="email"
            type="email"
            required
            placeholder="Your email"
            className="p-3 rounded-lg bg-(--bg) border border-gray-800 text-gray-200 outline-none transition-all focus:ring-2 focus:ring-indigo-500/40"
          />

          <motion.textarea
            whileFocus={{ scale: 1.01, borderColor: "#6366f1" }}
            name="message"
            rows="6"
            required
            placeholder="Your message"
            className="p-3 rounded-lg bg-(--bg) border border-gray-800 text-gray-200 outline-none resize-none transition-all focus:ring-2 focus:ring-indigo-500/40"
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold text-white transition-all ${
              loading
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-linear-to-r from-indigo-500 to-purple-600 hover:shadow-lg hover:shadow-indigo-500/20"
            }`}
          >
            {loading ? "Sending..." : "Send Message"}
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
