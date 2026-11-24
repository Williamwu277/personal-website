import { strokePaths } from "../assets/nameStrokes/strokePath";
import styles from "./signature.module.css";

const name = "william wu";

export default function Signature() {
  return (
    <div className={styles.signature} role="img" aria-label="William Wu signature">
      {Array.from(name, (char, index) => char === " " ? (
        <span key={index} className={styles.space} aria-hidden="true" />
      ) : (
        <svg
          key={index}
          className={styles.letter}
          viewBox={strokePaths[char].viewBox}
          xmlns="http://www.w3.org/2000/svg"
          width={35}
          height={20}
          aria-hidden="true"
        >
          <path className={styles.stroke} d={strokePaths[char].path} pathLength={1} />
        </svg>
      ))}
    </div>
  );
}
