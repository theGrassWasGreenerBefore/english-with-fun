import type { ReactNode } from "react";
import { Link } from "react-router";
import styles from "./BackLink.module.css";

interface BackLinkProps {
  readonly children?: ReactNode;
}

function BackLink({ children }: BackLinkProps) {
  return (
    <div className={styles.container}>
      <Link className={styles.lessonLink} to="/" title="Back to list">
        <span className={styles.backGlyph}>{"«"}</span>
      </Link>
      {children}
    </div>
  );
}

export default BackLink;
