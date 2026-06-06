import { motion } from "framer-motion";
import portfolio from "../data/portfolioData";

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-32 px-6 relative overflow-hidden"
    >
      {/* Background Glow */}

      <div
        className="
        absolute
        left-0
        top-20
        w-72
        h-72
        bg-cyan-500/10
        blur-[120px]
        rounded-full
        "
      />

      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.h2
          initial={{
            opacity: 0,
            y: 50,
          }}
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
          My
          <span className="text-cyan-400">
            {" "}Skills
          </span>
        </motion.h2>

        {/* Categories */}

        <div className="grid md:grid-cols-2 gap-10">

          {portfolio.skillCategories.map(
            (category, index) => (

              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.02,
                }}
                className="
                p-8
                rounded-3xl
                bg-white/5
                backdrop-blur-lg
                border
                border-cyan-500/20
                "
              >
                <h3
                  className="
                  text-3xl
                  font-bold
                  text-cyan-400
                  mb-8
                  "
                >
                  {category.title}
                </h3>

                <div className="space-y-6">

                  {category.skills.map(
                    (skill, skillIndex) => (

                      <div key={skillIndex}>
                        <div
                          className="
                          flex
                          justify-between
                          mb-2
                          "
                        >
                          <span>
                            {skill.name}
                          </span>

                          <span
                            className="
                            text-cyan-400
                            "
                          >
                            {skill.level}%
                          </span>
                        </div>

                        <div
                          className="
                          h-3
                          bg-slate-800
                          rounded-full
                          overflow-hidden
                          "
                        >
                          <motion.div
                            initial={{
                              width: 0,
                            }}
                            whileInView={{
                              width:
                                `${skill.level}%`,
                            }}
                            transition={{
                              duration: 1.5,
                            }}
                            viewport={{
                              once: true,
                            }}
                            className="
                            h-full
                            bg-gradient-to-r
                            from-cyan-400
                            to-blue-500
                            rounded-full
                            "
                          />
                        </div>
                      </div>
                    )
                  )}

                </div>

              </motion.div>
            )
          )}

        </div>

        {/* Technology Chips */}

        <div
          className="
          flex
          flex-wrap
          justify-center
          gap-5
          mt-20
          "
        >
          {portfolio.skills.map(
            (skill, index) => (

              <motion.div
                key={index}
                whileHover={{
                  scale: 1.1,
                  y: -5,
                }}
                className="
                px-6
                py-3
                rounded-full
                bg-cyan-500/10
                border
                border-cyan-500/30
                backdrop-blur-lg
                cursor-pointer
                "
              >
                {skill}
              </motion.div>
            )
          )}
        </div>

      </div>
    </section>
  );
}