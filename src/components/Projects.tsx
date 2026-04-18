"use client";

import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "ThriftNest",
    category: "Full Stack E-Commerce",
    image: "/thriftnest-cover.png",
    link: "https://github.com/namanbains"
  },
  {
    id: 2,
    title: "React To-Do List",
    category: "Task Management App",
    image: "/todo-cover.png",
    link: "https://github.com/namanbains"
  },
  {
    id: 3,
    title: "Portfolio Website",
    category: "Personal Portfolio",
    image: "/portfolio-cover.png",
    link: "https://github.com/namanbains"
  }
];

export default function Projects() {
  return (
    <section className="min-h-screen bg-[#101010] py-32 px-8 md:px-24 relative z-20">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Selected <span className="text-gray-500 font-light">Works</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-fuchsia-500 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.a
              key={project.id}
              href={project.link}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative block overflow-hidden rounded-2xl bg-white/5 border border-white/10 p-6 hover:bg-white/10 transition-colors duration-500"
            >
              <div className="relative h-80 w-full overflow-hidden rounded-xl mb-6">
                {/* Simulated Image - use a real next/image in production */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              <div className="relative z-10 flex justify-between items-end">
                <div>
                  <p className="text-sm text-gray-400 uppercase tracking-widest mb-2">
                    {project.category}
                  </p>
                  <h3 className="text-3xl font-semibold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-emerald-300 group-hover:to-cyan-300 transition-all duration-300">
                    {project.title}
                  </h3>
                </div>
                
                {/* Outer glow effect on hover via CSS child */}
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white/60 group-hover:bg-white/10 transition-all duration-300">
                  <svg className="w-6 h-6 text-white transform group-hover:rotate-45 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
              {/* Glow backdrop */}
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 group-hover:ring-white/30 group-hover:scale-105 opacity-0 group-hover:opacity-100 duration-700 pointer-events-none blur-md transition-all" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
