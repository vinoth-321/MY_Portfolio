import { motion } from "framer-motion";
import portfolio from "../data/portfolioData";

export default function About() {
  const stats = [
    {
      number: "8.15",
      label: "CGPA",
    },
    {
      number: "4+",
      label: "Projects",
    },
    {
      number: "10+",
      label: "Technologies",
    },
    {
      number: "2027",
      label: "Graduation",
    },
  ];

  return (
    <section
      id="about"
      className="py-32 px-6 relative overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          className="
          text-center
          text-5xl
          md:text-6xl
          font-bold
          mb-20
          "
        >
          About
          <span className="text-cyan-400">
            {" "}Me
          </span>
        </motion.h2>

        {/* Main Grid */}

        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Card */}

          <motion.div
            initial={{
              opacity: 0,
              x: -80,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            className="
            p-8
            rounded-3xl
            backdrop-blur-lg
            bg-white/5
            border
            border-white/10
            "
          >
            <h3 className="text-3xl font-bold text-cyan-400 mb-6">
              Who Am I?
            </h3>

            <p className="text-gray-300 leading-8">
              {portfolio.bio}
            </p>

            <div className="mt-8 space-y-4">

              <div>
                <span className="text-cyan-400">
                  Name:
                </span>
                {" "}
                {portfolio.name}
              </div>

              <div>
                <span className="text-cyan-400">
                  Location:
                </span>
                {" "}
                {portfolio.location}
              </div>

              <div>
                <span className="text-cyan-400">
                  Role:
                </span>
                {" "}
                {portfolio.role}
              </div>

              <div>
                <span className="text-cyan-400">
                  Email:
                </span>
                {" "}
                {portfolio.email}
              </div>

            </div>
          </motion.div>

          {/* Right Card */}

          <motion.div
            initial={{
              opacity: 0,
              x: 80,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            className="
            p-8
            rounded-3xl
            backdrop-blur-lg
            bg-white/5
            border
            border-white/10
            "
          >
            <h3 className="text-3xl font-bold text-cyan-400 mb-6">
              Education
            </h3>

            <div className="space-y-5">

              <div
                className="
                p-5
                rounded-2xl
                bg-slate-900/60
                "
              >
                <h4 className="text-xl font-bold">
                  {portfolio.education}
                </h4>

                <p className="text-gray-400">
                  {portfolio.university}
                </p>

                <p className="text-cyan-400 mt-2">
                  CGPA : {portfolio.cgpa}
                </p>
              </div>

              <div
                className="
                p-5
                rounded-2xl
                bg-slate-900/60
                "
              >
                <h4 className="text-xl font-bold">
                  Higher Secondary Education
                </h4>

                <p className="text-gray-400">
                  Government Higher Secondary School
                </p>

                <p className="text-cyan-400 mt-2">
                  90.5%
                </p>
              </div>

            </div>

          </motion.div>

        </div>

        {/* Statistics */}

        <div
          className="
          grid
          sm:grid-cols-2
          md:grid-cols-4
          gap-8
          mt-20
          "
        >
          {stats.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.08,
              }}
              className="
              text-center
              p-8
              rounded-3xl
              bg-white/5
              border
              border-cyan-500/20
              backdrop-blur-lg
              "
            >
              <h3
                className="
                text-5xl
                font-bold
                text-cyan-400
                "
              >
                {item.number}
              </h3>

              <p className="mt-3 text-gray-300">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}