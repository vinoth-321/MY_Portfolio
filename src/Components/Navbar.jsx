import { Link } from "react-scroll";
import { motion } from "framer-motion";

export default function Navbar() {

  const links = [
    "home",
    "about",
    "skills",
    "projects",
    "timeline",
    "contact"
  ];

  return (

    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className="
      fixed
      top-0
      left-0
      right-0
      z-50
      backdrop-blur-md
      bg-black/20
      border-b
      border-cyan-500/20
      "
    >

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center h-20">

          <motion.h1
            whileHover={{ scale: 1.1 }}
            className="
            text-2xl
            font-bold
            text-cyan-400
            cursor-pointer
            "
          >
            Vinoth.dev
          </motion.h1>

          <div className="hidden md:flex gap-8">

            {links.map((item) => (

              <Link
                key={item}
                to={item}
                smooth={true}
                duration={500}
                className="
                cursor-pointer
                capitalize
                hover:text-cyan-400
                transition
                "
              >
                {item}
              </Link>

            ))}

          </div>

        </div>

      </div>

    </motion.nav>
  );
}