import {
 FaGithub,
 FaLinkedin,
 FaEnvelope
} from "react-icons/fa";

export default function Contact() {
  return (
    <section className="py-20 text-center">

      <h2 className="text-5xl font-bold">
        Contact Me
      </h2>

      <div className="flex justify-center gap-10 mt-10 text-5xl">

        <FaGithub />

        <FaLinkedin />

        <FaEnvelope />

      </div>

    </section>
  );
}