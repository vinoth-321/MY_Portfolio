import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import {
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaEnvelope,
} from "react-icons/fa";

import profile from "../assets/protfolio.jpeg";
import portfolio from "../data/portfolioData";

export default function Hero() {
  return (
    <section
      id="home"
      className="
      min-h-screen
      flex
      items-center
      justify-center
      relative
      overflow-hidden
      px-6
      "
    >
      {/* Background Glow */}

      <div
        className="
        absolute
        top-20
        left-10
        w-72
        h-72
        bg-cyan-500/20
        blur-[120px]
        rounded-full
        "
      />

      <div
        className="
        absolute
        bottom-10
        right-10
        w-72
        h-72
        bg-blue-500/20
        blur-[120px]
        rounded-full
        "
      />

      {/* Main Content */}

      <div
        className="
        max-w-7xl
        mx-auto
        grid
        md:grid-cols-2
        gap-12
        items-center
        "
      >
        {/* LEFT SIDE */}

        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.p
            className="text-cyan-400 text-xl mb-4"
            animate={{
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
          >
            👋 Welcome to my Portfolio
          </motion.p>

          <h1 className="text-5xl md:text-7xl font-bold">
            Hi, I'm
          </h1>

          <h1
            className="
            text-5xl
            md:text-7xl
            font-bold
            text-cyan-400
            mt-2
            "
          >
            {portfolio.name}
          </h1>

          {/* Typing Animation */}

          <div className="mt-6 text-2xl md:text-4xl font-semibold">
            <TypeAnimation
              sequence={[
                "AI Developer",
                1500,
                "Full Stack Developer",
                1500,
                "Machine Learning Engineer",
                1500,
                "React Developer",
                1500,
              ]}
              wrapper="span"
              repeat={Infinity}
            />
          </div>

          <p
            className="
            mt-6
            text-gray-400
            max-w-xl
            leading-8
            "
          >
            Passionate AI & Full Stack Developer
            building intelligent applications,
            scalable web platforms and machine
            learning systems.
          </p>

          {/* Buttons */}

          <div className="flex gap-5 mt-10 flex-wrap">
            <a
              href="/resume.pdf"
              className="
              flex
              items-center
              gap-3
              bg-cyan-500
              px-6
              py-3
              rounded-xl
              font-semibold
              hover:scale-105
              transition
              "
            >
              <FaDownload />
              Resume
            </a>

            <a
              href="#contact"
              className="
              border
              border-cyan-400
              px-6
              py-3
              rounded-xl
              hover:bg-cyan-500/10
              transition
              "
            >
              Contact Me
            </a>
          </div>

          {/* Social Icons */}

          <div className="flex gap-6 mt-10 text-3xl">
            <a
              href={portfolio.github}
              target="_blank"
            >
              <FaGithub className="hover:text-cyan-400 hover:scale-125 transition" />
            </a>

            <a
              href={portfolio.linkedin}
              target="_blank"
            >
              <FaLinkedin className="hover:text-cyan-400 hover:scale-125 transition" />
            </a>

            <a
              href={`mailto:${portfolio.email}`}
            >
              <FaEnvelope className="hover:text-cyan-400 hover:scale-125 transition" />
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          {/* Floating Profile */}

          <motion.div
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="relative"
          >
            {/* Glow Ring */}

            <div
              className="
              absolute
              inset-0
              rounded-full
              bg-cyan-500
              blur-3xl
              opacity-30
              scale-110
              "
            />

            {/* Profile */}

            <img
              src={profile}
              alt="profile"
              className="
              relative
              w-[300px]
              h-[300px]
              md:w-[450px]
              md:h-[450px]
              rounded-full
              object-cover
              border-4
              border-cyan-400
              shadow-[0_0_80px_rgba(6,182,212,0.6)]
              "
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}

      <motion.div
        animate={{
          y: [0, 15, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="
        absolute
        bottom-8
        left-1/2
        -translate-x-1/2
        "
      >
        <div
          className="
          w-8
          h-14
          border-2
          border-cyan-400
          rounded-full
          flex
          justify-center
          "
        >
          <div
            className="
            w-2
            h-2
            bg-cyan-400
            rounded-full
            mt-2
            "
          />
        </div>
      </motion.div>
    </section>
  );
}