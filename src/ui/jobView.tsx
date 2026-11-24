import Image, { StaticImageData } from "next/image";
import styles from "./jobView.module.css";

export default function JobView({
  company,
  role,
  dates,
  src,
  url
}: {
  company: string,
  role: string,
  dates: string,
  src: StaticImageData
  url: string
}) {

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={`${styles.card} bg-surface hover:bg-hover focus-visible:bg-hover`}>
      <Image
        className={styles.logo}
        src={src}
        alt=""
        width={52}
        height={52}
      />
      <div className={styles.details}>
        <p className={styles.company}>{company}</p>
        <p className={styles.role}>{role}</p>
      </div>
      <p className={styles.dates}>{dates}</p>
    </a>
  );
}
