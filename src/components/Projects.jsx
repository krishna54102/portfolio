import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import price from "../assets/ecomers.png";
import calculator from "../assets/cal.png";
import formValidation from "../assets/form.jpg";
import rayromano from "../assets/c1.jpg";
import social from "../assets/social.png";
import publer from "../assets/c2.jpg";
import confroom from "../assets/c3.jpeg";
import studio from "../assets/c4.jpg";
import notes from "../assets/notes.png";


const all = [
  {
    id: 1,
    title: "Bootcamp  ",
    cats: ["Front End", "Full Stack"],
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3",
    desc: "React Bootcamp Management System .",
    details:
      "Powered Bootcamp Management System is a modern web application built with React.js, Tailwind CSS, and MongoDB. It enables user registration, login, and full CRUD operations for managing bootcamps and courses. The platform features a clean, responsive UI designed for a smooth admin experience",
    link: "https://boot-camp-delta.vercel.app/",
  },
  {
    id: 2,
  title: "UltraShop",
  cats: ["Front End"],
  img: price, 
  desc: "A modern e-commerce web app with dynamic product listings and interactive shopping cart.",
  details: "Built with React and Tailwind CSS, UltraShop fetches products from the Fake Store API and displays them with images, names, descriptions, and prices. It features a fully functional shopping cart, responsive design, and smooth hover animations, providing an engaging and seamless online shopping experience.",
link: "https://e-commerce-app-amber-xi.vercel.app/",
  },
  {
    id: 3,
    title: "Online Calculator",
  cats: ["Front End", "Full Stack"],
  img: calculator,
  desc: "A simple web-based calculator built using HTML, CSS, and JavaScript.",
  details:
    "This project performs real-time arithmetic operations like addition, subtraction, multiplication, and division. It features a clean, responsive UI and demonstrates DOM manipulation, event handling, and JavaScript logic for instant results.",
 link: "https://online-calculator-virid.vercel.app/",
  },
  {
  id: 4,
  title: "React Notes App",
  cats: ["Front End", "Full Stack"],
  img: notes, 
  desc: "A modern notes application built with React and Tailwind CSS allowing users to create, edit, search, and delete notes.",
  details:
    "This Notes App provides a clean and beautiful UI using Tailwind CSS, glassmorphism styling, and modular React components. Users can add, edit, delete, and search notes, with data persistent through localStorage. Designed to be responsive, intuitive, and fast.",
  link: "https://react-notes-app-rho-pink.vercel.app/"
},
  {
  id: 5,
  title: "Form Validation System",
  cats: ["Front End", "Full Stack"],
  img: formValidation,
 desc: "A React-based system for validating user input in web forms with Tailwind CSS.",
  details:
    "This project validates required fields, checks email format, and ensures password confirmation matches before submission. Built with React and Tailwind CSS, it provides instant feedback and a modern, responsive UI for improved user experience.",
  link: "https://validation-form-six-kappa.vercel.app/"
},
{
  id:6,
  title: "Mini Social Feed",
  cats: ["Front End"],
  img:social, 
  desc: "A React-based mini social media feed that displays posts with user info, images, and interactions.",
  details: "This project mimics a simple social media feed where users can see posts with profile pictures, usernames, timestamps, content, and images. Built with React and Tailwind CSS, it features interactive 'like' buttons, responsive layout, and clean modern UI, demonstrating front-end design and state management.",
  link: "https://mini-social-media-feed-beryl.vercel.app/"


},
{
  id: 7,
  title: "Ray Romano Clone",
  cats: ["clone"],
  img: rayromano,
  desc: "A responsive portfolio clone built using React.js and Tailwind CSS.",
  details:
    "This project recreates the Ray Romano portfolio website using React.js, JavaScript, and Tailwind CSS. It focuses on responsive UI, smooth animations, and reusable components for a professional portfolio experience.",
  link: "https://ryaroman.vercel.app/",
},

{
  id: 8,
  title: "Conference Room Booking Clone",
  cats: ["clone"],
  img: confroom,
  desc: "A React.js and Tailwind CSS-based conference room booking UI clone.",
  details:
    "Built with React.js, JavaScript, and Tailwind CSS, this project replicates a conference room booking system. It includes interactive components, booking forms, and a clean, responsive layout for easy user interaction.",
  link: "https://confroom-gilt.vercel.app/",
},

{
  id: 9,
  title: "Publer Clone",
  cats: ["clone"],
  img:publer ,
  desc: "A React-based social media scheduler that lets users draft, schedule, and preview posts across platforms.",
  details: "This project mimics a social media scheduling tool like Publer. Users can create posts with text and images, select multiple social accounts, schedule posts for future dates, and preview them. Built with React and Tailwind CSS, it features a clean dashboard, interactive post cards, modals for scheduling, and a responsive modern UI.",
  link: "https://publer.vercel.app/"
},
{
  id: 10,
  title: "Barbaro Studio Clone",
  cats: ["clone"],
  img: studio, 
  desc: "A React and Tailwind CSS clone of the modern creative agency website, Barbaro Brand Studio.",
  details: "This project recreates the UI/UX of Barbaro Brand Studio, featuring full-screen hero sections, interactive project showcases, smooth scroll animations, and responsive design. Built with React and Tailwind CSS, it demonstrates advanced front-end design techniques and modern web animations for an engaging user experience.",
  link: "https://barbaro-brand-studio.vercel.app/"
},
{
  id: 11,
  title: "Feane Clone",
  cats: ["clone"],
  img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3" ,
  desc: "A React-based clone of the Feane template website showcasing services, portfolio, and modern UI.",
  details: "This project recreates the Feane website template using React and Tailwind CSS. It features a fully responsive landing page, service sections, portfolio gallery, client testimonials, and smooth scroll animations. The clone demonstrates modern front-end design, reusable React components, and Tailwind styling for an elegant and professional UI.",
  link: "https://feane-clone-eosin.vercel.app/"
}







];

const cats = ["All", "Front End", "Full Stack", "clone"];

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [modal, setModal] = useState(null);

  const items = filter === "All" ? all : all.filter((p) => p.cats.includes(filter));

  return (
    <section id="projects" className="relative py-24 overflow-hidden bg-(--bg)">
      {/* Animated background orbs */}
      <motion.div
        className="absolute top-20 left-10 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"
        animate={{ y: [0, 40, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-10 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
        animate={{ y: [0, -50, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-purple-500">
          Projects
        </h2>

        {/* Category filters */}
        <div className="flex justify-center flex-wrap gap-3 mb-12">
          {cats.map((c) => (
            <motion.button
              key={c}
              whileTap={{ scale: 0.9 }}
              onClick={() => setFilter(c)}
              className={`px-5 py-2 rounded-full border backdrop-blur-md transition-all ${
                filter === c
                  ? "bg-linear-to-r from-indigo-500 to-purple-500 text-white"
                  : "text-gray-300 border-gray-700 hover:text-white hover:border-indigo-400"
              }`}
            >
              {c}
            </motion.button>
          ))}
        </div>

        {/* Project cards */}
        <motion.div layout className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
          <AnimatePresence>
            {items.map((p, i) => (
              <motion.div
                layout
                key={p.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: i * 0.08 }}
                className="bg-(--card)/40 border border-gray-800 rounded-2xl overflow-hidden shadow-lg backdrop-blur-sm hover:shadow-indigo-500/10 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                    src={p.img}
                    alt={p.title}
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-indigo-400">{p.title}</h3>
                  <p className="text-gray-300 mt-2">{p.desc}</p>
                  <div className="mt-4 flex justify-between items-center">
                    <div className="text-sm text-gray-400">{p.cats.join(" • ")}</div>
                    <div className="flex gap-3">
                      <a href={p.link} className="text-indigo-400 hover:underline">
                        Live
                      </a>
                      <button onClick={() => setModal(p)} className="text-gray-300 hover:text-indigo-300">
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Modal */}
        <AnimatePresence>
          {modal && (
            <motion.div
              className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", duration: 0.4 }}
                className="bg-(--card) border border-gray-800 p-6 rounded-2xl max-w-3xl w-full shadow-lg"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-indigo-400">{modal.title}</h3>
                  <button onClick={() => setModal(null)} className="text-gray-400 hover:text-white">
                    ✕
                  </button>
                </div>
                <img src={modal.img} alt={modal.title} className="w-full h-56 object-cover rounded-lg mb-4" />
                <p className="text-gray-300">{modal.details}</p>
                <div className="mt-6 flex gap-4">
                  <a href={modal.link} className="bg-linear-to-r from-indigo-500 to-purple-600 px-5 py-2 rounded-lg text-white font-medium">
                    View Live
                  </a>
                  <button
                    onClick={() => {
                      const link = window.location.href;
                      if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard
                          .writeText(link)
                          .then(() => alert("Link copied!"))
                          .catch(() => alert("Could not copy link. Please copy it manually: " + link));
                      } else {
                        // fallback for old browsers
                        try {
                          const input = document.createElement("input");
                          document.body.appendChild(input);
                          input.value = link;
                          input.select();
                          document.execCommand("copy");
                          document.body.removeChild(input);
                          alert("Link copied!");
                        } catch (err) {
                          alert("Copy this link: " + link);
                        }
                      }
                    }}
                    className="px-5 py-2 border border-gray-700 rounded-lg text-gray-300 hover:border-indigo-500"
                  >
                    Share
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;