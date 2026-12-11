import Image from "next/image";
import {
  FaBriefcase,
  FaGraduationCap,
  FaExternalLinkAlt,
} from "react-icons/fa";

// Which kind of entry this card shows (decides the icon when there is no image)
type ResumeVariant = "experience" | "education";

// Props for one resume card
interface ResumeCardProps {
  title: string;
  subtitle: string;
  description?: string;
  date?: string;
  image?: string; // optional certificate photo, e.g. "/images/dm1.jpeg"
  variant: ResumeVariant;
  delay: number; // animation delay (ms) for the scroll animation
}

const ResumeCard = ({
  title,
  subtitle,
  description,
  date,
  image,
  variant,
  delay,
}: ResumeCardProps) => {
  // Pick the icon used in the top area when there is no image
  const Icon = variant === "experience" ? FaBriefcase : FaGraduationCap;

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={delay}
      className="flex h-full flex-col overflow-hidden rounded-2xl bg-blue-950/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-950/60"
    >
      {/* Top area: certificate photo if there is one, otherwise a big icon */}
      {image ? (
        <div className="relative aspect-video w-full overflow-hidden rounded-t-2xl bg-[#141341]">
          {/* object-contain shows the whole certificate without cropping */}
          <Image
            src={image}
            alt={`Certificate for ${title}`}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain transition-transform duration-500 hover:scale-105"
          />
        </div>
      ) : (
        <div className="flex h-40 w-full items-center justify-center rounded-t-2xl bg-linear-to-br from-blue-800 to-[#0F142E]">
          <Icon className="h-14 w-14 text-cyan-200" />
        </div>
      )}

      {/* Text area */}
      <div className="flex flex-1 flex-col p-6">
        {/* Pill-shaped date badge (only if a date is given) */}
        {date ? (
          <span className="mb-3 w-fit rounded-full bg-blue-800 px-3 py-1 text-xs font-medium text-cyan-200">
            {date}
          </span>
        ) : null}

        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <p className="mt-1 text-sm font-medium text-cyan-300">{subtitle}</p>

        {description ? (
          <p className="mt-3 text-sm leading-relaxed text-gray-400">
            {description}
          </p>
        ) : null}

        {/* Link to the full certificate (only if there is an image) */}
        {image ? (
          <div className="mt-auto pt-5">
            <a
              href={image}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-fit items-center space-x-2 text-sm font-medium text-white transition-colors hover:text-cyan-300"
            >
              <FaExternalLinkAlt className="h-3 w-3" />
              <span>View certificate</span>
            </a>
          </div>
        ) : null}
      </div>
    </article>
  );
};

export default ResumeCard;