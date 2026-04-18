"use client";

import { motion } from "framer-motion";

export default function Resume() {
  const skills = [
    "JavaScript (ES6+)", "Python", "Java",
    "React.js", "Next.js", "TailwindCSS",
    "Node.js", "Express.js", "RESTful APIs",
    "MongoDB", "Mongoose", "JWT",
    "Git & GitHub", "Postman", "Vercel",
    "AI/ML Basics"
  ];

  return (
    <section className="bg-[#121212] py-24 px-8 md:px-24 relative z-20 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        
        {/* Professional Summary */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-24 text-center md:text-left"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Professional <span className="text-emerald-400 font-light">Summary</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-cyan-500 rounded-full mb-8 mx-auto md:mx-0" />
          <p className="text-lg text-gray-400 leading-relaxed font-light max-w-4xl">
            Performance-driven MERN Stack Developer and recent B.Tech graduate with hands-on experience developing responsive, scalable web applications and RESTful backend services. Proficient in React.js, Node.js, Express.js, MongoDB, JWT authentication, and MVC architecture. Experienced with Git-based version control, agile workflows, and full software development life cycle (SDLC). Completed an AI Engineer bootcamp covering machine learning, NLP, and modern AI tooling.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="text-fuchsia-500">❖</span> Experience
            </h2>
            <div className="relative pl-8 border-l border-white/10 space-y-12">
              <div className="relative">
                <div className="absolute -left-10 mt-1.5 w-4 h-4 rounded-full bg-fuchsia-500 ring-4 ring-[#121212]" />
                <h3 className="text-xl font-bold text-white">MERN Stack Developer Trainee</h3>
                <p className="text-emerald-400 text-sm mb-4 font-mono">NetMax IT Technology | Jan 2025 – May 2025</p>
                <ul className="list-disc list-outside ml-4 space-y-3 text-gray-400 text-sm font-light leading-relaxed">
                  <li>Developed and deployed 3+ responsive full-stack web applications using React.js, Node.js, Express.js, and MongoDB.</li>
                  <li>Engineered 10+ RESTful APIs with JWT-based authentication, bcrypt password hashing, and role-based middleware.</li>
                  <li>Designed and optimized MongoDB schemas using Mongoose ODM, enabling efficient data retrieval.</li>
                  <li>Deployed projects to cloud platforms (Vercel/Render), gaining hands-on exposure to CI/CD pipelines.</li>
                </ul>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-white mt-16 mb-8 flex items-center gap-3">
              <span className="text-emerald-500">❖</span> Education
            </h2>
            <div className="relative pl-8 border-l border-white/10 space-y-8">
              <div className="relative">
                <div className="absolute -left-10 mt-1.5 w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-[#121212]" />
                <h3 className="text-xl font-bold text-white">B.Tech in Electronics & Communication</h3>
                <p className="text-emerald-400 text-sm mb-2 font-mono">Guru Nanak Dev University | 2021 – 2025</p>
                <p className="text-gray-400 text-sm font-light">CGPA: 7.10 / 10.0</p>
              </div>
            </div>
          </motion.div>

          {/* Skills & Certs */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="text-cyan-400">❖</span> Technical Skills
            </h2>
            <div className="flex flex-wrap gap-3 mb-16">
              {skills.map((skill, idx) => (
                <span 
                  key={idx}
                  className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-gray-300 text-sm font-light hover:bg-white/10 hover:border-emerald-400/50 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="text-purple-400">❖</span> Certifications
            </h2>
            <div className="space-y-4">
              <div className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group">
                <h3 className="text-lg font-semibold text-white leading-snug group-hover:text-purple-400 transition-colors">The AI Engineer Course 2026</h3>
                <p className="text-gray-400 text-sm font-light mt-2">Udemy (365 Careers) | 2025</p>
              </div>
              <div className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group">
                <h3 className="text-lg font-semibold text-white leading-snug group-hover:text-cyan-400 transition-colors">Industrial Training in MERN Stack</h3>
                <p className="text-gray-400 text-sm font-light mt-2">NetMax Technology | 2025</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
