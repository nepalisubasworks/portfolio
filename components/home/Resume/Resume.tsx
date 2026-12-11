import ResumeCard from "./ResumeCard";
import { education, experience } from "@/constant/constant";

const Resume = () => {
  return (
    <section id="resume" className="py-16 md:py-24">
      <div className="mx-auto w-[90%] max-w-7xl">
        <h2
          data-aos="fade-up"
          className="text-center text-3xl font-bold text-white md:text-4xl"
        >
          My <span className="text-cyan-200">Resume</span>
        </h2>

        {/* Experience: 2-column card grid, same style as Projects */}
        <h3
          data-aos="fade-up"
          className="mt-12 text-2xl font-semibold text-white"
        >
          Experience
        </h3>
        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
          {experience.map((item, index) => (
            <ResumeCard
              key={item.id}
              title={item.title}
              subtitle={item.subtitle}
              description={item.description}
              date={item.date}
              image={item.image}
              variant="experience"
              delay={(index % 2) * 120}
            />
          ))}
        </div>

        {/* Education: 2-column card grid, same style as Projects */}
        <h3
          data-aos="fade-up"
          className="mt-16 text-2xl font-semibold text-white"
        >
          Education
        </h3>
        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
          {education.map((item, index) => (
            <ResumeCard
              key={item.id}
              title={item.title}
              subtitle={item.subtitle}
              description={item.description}
              date={item.date}
              image={item.image}
              variant="education"
              delay={(index % 2) * 120}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Resume;