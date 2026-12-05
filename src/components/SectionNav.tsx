import { useEffect, useState } from "react";
import type { SectionHeading } from "../utils/collectSectionHeadings";
import styles from "./SectionNav.module.css";

interface SectionNavProps {
  readonly headings: readonly SectionHeading[];
}

function SectionNav({ headings }: SectionNavProps) {
  const [activeId, setActiveId] = useState(headings[0]?.id ?? "");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    function updateActive() {
      const threshold = window.innerHeight * 0.35;
      let current = headings[0]?.id ?? "";

      for (const heading of headings) {
        const element = document.getElementById(heading.id);
        if (element && element.getBoundingClientRect().top <= threshold) {
          current = heading.id;
        }
      }

      setActiveId(current);
    }

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav className={styles.nav} aria-label="Lesson sections">
      {headings.map((heading, index) => {
        const isHovered = index === hoveredIndex;
        const isAdjacent = hoveredIndex !== null && Math.abs(index - hoveredIndex) === 1;
        const className = [
          styles.bar,
          heading.id === activeId ? styles.active : "",
          isHovered ? styles.hovered : isAdjacent ? styles.adjacent : "",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <button
            key={`${heading.id}-${index}`}
            type="button"
            className={className}
            aria-label={heading.title}
            aria-current={heading.id === activeId ? "location" : undefined}
            onClick={() => {
              document
                .getElementById(heading.id)
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onFocus={() => setHoveredIndex(index)}
            onBlur={() => setHoveredIndex(null)}
          >
            <span className={styles.tooltip} aria-hidden="true">
              {heading.title}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

export default SectionNav;
