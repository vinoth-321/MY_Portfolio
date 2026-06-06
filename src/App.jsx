import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaCode,
  FaLaptopCode,
  FaBrain,
} from "react-icons/fa";

import profile from "./assets/protfolio.jpeg";

export default function App() {
  const skills = [
    "React",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Python",
    "Java",
    "Machine Learning",
    "OpenCV",
    "Docker",
    "Kubernetes",
    "MySQL",
  ];

  const projects = [
    {
      title: "Emergency Blood Donor Support System",
      desc: "Real-time donor matching platform using MERN, JWT and Socket.io.",
      icon: "🩸",
    },
    {
      title: "Stock Market Dashboard",
      desc: "Real-time financial analytics dashboard using APIs.",
      icon: "📈",
    },
    {
      title: "Facial Emotion Detection",
      desc: "CNN-powered emotion recognition system using OpenCV.",
      icon: "😀",
    },
    {
      title: "Genetic Algorithm Word Matching",
      desc: "Evolutionary algorithm simulation with mutation and crossover.",
      icon: "🧬",
    },
  ];

  return (
    <div className="bg-slate-950 text-white overflow-x-hidden">

      {/* Background Effects */}

      <div className="fixed top-0 left-0 w-96 h-96 bg-cyan-500/20 blur-[180px]" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-blue-500/20 blur-[180px]" />

      {/* Navbar */}

      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-black/20 border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between">
          <h1 className="font-bold text-2xl text-cyan-400">
            Vinoth.dev
          </h1>

          <div className="hidden md:flex gap-8">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}

      <section className="min-h-screen flex items-center px-6 pt-28">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ x: -80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <p className="text-cyan-400 text-xl">
              👋 Hello World
            </p>

            <h1 className="text-6xl md:text-7xl font-bold mt-3">
              Vinothkumar M
            </h1>

            <div className="text-3xl text-cyan-400 mt-5">

              <TypeAnimation
                sequence={[
                  "AI Developer",
                  1500,
                  "Full Stack Developer",
                  1500,
                  "ML Engineer",
                  1500,
                  "React Developer",
                  1500,
                ]}
                repeat={Infinity}
              />

            </div>

            <p className="mt-6 text-gray-400 leading-8 max-w-xl">
              Passionate AI & Full Stack Developer
              building intelligent systems,
              machine learning solutions and
              scalable web applications.
            </p>

            <div className="flex gap-4 mt-8">

              <button className="bg-cyan-500 px-6 py-3 rounded-xl flex items-center gap-3">
                <FaDownload />
                Resume
              </button>

              <button className="border border-cyan-400 px-6 py-3 rounded-xl">
                Contact
              </button>

            </div>

            <div className="flex gap-6 text-3xl mt-8">
              <FaGithub />
              <FaLinkedin />
              <FaEnvelope />
            </div>
          </motion.div>

          <motion.div
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="flex justify-center"
          >
            <div className="relative">

              <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-30 rounded-full scale-110" />

              <img
                src={profile}
                alt=""
                className="
                relative
                w-[320px]
                h-[320px]
                md:w-[450px]
                md:h-[450px]
                object-cover
                rounded-full
                border-4
                border-cyan-400
                shadow-[0_0_80px_rgba(6,182,212,0.5)]
                "
              />
            </div>
          </motion.div>

        </div>
      </section>

      {/* About */}

      <section
        id="about"
        className="py-28 px-6"
      >
        <div className="max-w-7xl mx-auto">

          <h2 className="text-center text-5xl font-bold mb-16">
            About Me
          </h2>

          <div className="grid md:grid-cols-2 gap-10">

            <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-cyan-500/20">
              <h3 className="text-3xl text-cyan-400 mb-6">
                Education
              </h3>

              <p className="text-xl">
                B.Tech Artificial Intelligence &
                Data Science
              </p>

              <p className="text-gray-400 mt-2">
                Shiv Nadar University Chennai
              </p>

              <p className="mt-3 text-cyan-400">
                CGPA: 8.15
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-cyan-500/20">

              <h3 className="text-3xl text-cyan-400 mb-6">
                Highlights
              </h3>

              <ul className="space-y-4">
                <li>🏆 State Level 3000m Champion</li>
                <li>🎓 SSN Trust Scholarship</li>
                <li>👨‍💼 Leadership Program</li>
                <li>💻 MERN Stack Developer</li>
              </ul>

            </div>

          </div>
        </div>
      </section>

      {/* Skills */}

      <section
        id="skills"
        className="py-28 px-6"
      >
        <div className="max-w-7xl mx-auto">

          <h2 className="text-center text-5xl font-bold mb-16">
            Skills
          </h2>

          <div className="flex flex-wrap justify-center gap-5">

            {skills.map((skill) => (
              <motion.div
                whileHover={{
                  scale: 1.1,
                }}
                key={skill}
                className="
                px-6
                py-3
                rounded-full
                bg-cyan-500/10
                border
                border-cyan-500/20
                "
              >
                {skill}
              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* Projects */}

      <section
        id="projects"
        className="py-28 px-6"
      >
        <div className="max-w-7xl mx-auto">

          <h2 className="text-center text-5xl font-bold mb-16">
            Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-10">

            {projects.map((project) => (

              <motion.div
                whileHover={{
                  y: -10,
                }}
                key={project.title}
                className="
                bg-white/5
                backdrop-blur-xl
                rounded-3xl
                p-8
                border
                border-cyan-500/20
                "
              >
                <div className="text-5xl mb-5">
                  {project.icon}
                </div>

                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="text-gray-400 mt-4">
                  {project.desc}
                </p>

              </motion.div>

            ))}

          </div>

        </div>
      </section>

      {/* Contact */}

      <section
        id="contact"
        className="py-28 px-6"
      >
        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-5xl font-bold mb-8">
            Let's Connect
          </h2>

          <p className="text-gray-400 text-lg">
            vinothkumar15122005@gmail.com
          </p>

          <div className="flex justify-center gap-10 mt-10 text-5xl">

            <FaGithub className="hover:text-cyan-400 cursor-pointer" />

            <FaLinkedin className="hover:text-cyan-400 cursor-pointer" />

            <FaEnvelope className="hover:text-cyan-400 cursor-pointer" />

          </div>

        </div>
      </section>

      {/* Footer */}

      <footer className="py-10 text-center border-t border-cyan-500/20">
        © 2026 Vinothkumar M | AI & Full Stack Developer
      </footer>

    </div>
  );
}