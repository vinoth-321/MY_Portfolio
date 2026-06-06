import { portfolio } from "../data/portfolioData";

export default function Projects() {
  return (
    <section className="py-20">

      <h2 className="text-center text-5xl font-bold mb-10">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-8 w-[90%] mx-auto">

        {portfolio.projects.map((project) => (

          <div
            key={project.title}
            className="
            p-8
            rounded-3xl
            bg-slate-900
            border border-cyan-400
            hover:-translate-y-2
            transition
            "
          >
            <h3 className="text-2xl font-bold">
              {project.title}
            </h3>

            <p className="text-cyan-400">
              {project.tech}
            </p>

            <p className="mt-3">
              {project.description}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}