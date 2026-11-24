import { Github, ExternalLink } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import TagGroup from "./tagGroup";
import styles from "./projectView.module.css";

type ProjectViewProps = {
  name: string;
  desc: string;
  src: StaticImageData;
  github: string;
  links: string[];
  announcements: string[];
  tags: string[];
};

export default function ProjectView({ name, desc, src, github, links, announcements, tags }: ProjectViewProps) {
  return (
    <article className={`${styles.card} w-full min-w-0 overflow-hidden rounded-lg border font-clean hover-grow`}>
      <div className="relative h-48 w-full">
        <Image
          className="object-cover"
          src={src}
          alt={name}
          fill
          sizes="(max-width: 628px) 92vw, 576px"
          loading="eager"
        />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-4">
          <h2 className="min-w-0 break-words text-xl font-semibold leading-7 text-textlight">{name}</h2>
          {(github !== "" || links.length > 0) && (
            <div className="flex shrink-0 gap-1">
              {github !== "" && (
                <a
                  className="flex h-8 w-8 items-center justify-center rounded text-textlight transition-colors duration-200 hover:text-accent focus-visible:text-accent"
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} on GitHub`}
                >
                  <Github size={20} aria-hidden="true" />
                </a>
              )}
              {links.map((v, index) => (
                <a
                  key={index}
                  className="flex h-8 w-8 items-center justify-center rounded text-textlight transition-colors duration-200 hover:text-accent focus-visible:text-accent"
                  href={v}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${name} external link${links.length > 1 ? ` ${index + 1}` : ""}`}
                >
                  <ExternalLink size={20} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
        <p className="mt-2 text-xs leading-[1.6] text-foreground">{desc}</p>
        <div className="mt-3">
          <TagGroup important={announcements} tags={tags} />
        </div>
      </div>
    </article>
  );
}
