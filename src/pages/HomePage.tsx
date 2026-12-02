import { useEffect } from "react";
import { Link } from "react-router";
import styles from "./HomePage.module.css";

interface LessonLink {
  readonly id: string;
  readonly title: string;
}

const LESSONS: readonly LessonLink[] = [
  { id: "lesson_1", title: "Lesson 1: Learning with movies" },
  { id: "lesson_2", title: "Lesson 2: Lost in Translation" },
];

const TITLE_RAYS = ["ray1", "ray2", "ray4", "ray5", "ray6", "ray8"] as const;

function HomePage() {
  useEffect(() => {
    document.title = "English with Fun";
  }, []);

  return (
    <main className={styles.homePage}>
      <svg className={styles.svgFilters} aria-hidden="true" focusable="false">
        <defs>
          <filter id="marker-texture">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" result="noise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="2"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <filter id="hand-drawn-border">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" result="noise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="1.5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <linearGradient id="arrow-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="50%" stopColor="#4c1d95" />
            <stop offset="100%" stopColor="#6d28d9" />
          </linearGradient>
        </defs>
      </svg>

      <h1 className={styles.titleContainer}>
        <span className={styles.titlePart}>English with</span>
        <span className={`${styles.titlePart} ${styles.titleFun}`}>
          FUN
          <span className={styles.rays} aria-hidden="true">
            {TITLE_RAYS.map((ray) => (
              <span key={ray} className={`${styles.ray} ${styles[ray]}`} />
            ))}
          </span>
        </span>
      </h1>

      <h2 className={styles.lessonsLabel}>Lessons</h2>

      <nav className={styles.lessonsContainer} aria-label="Lessons">
        {LESSONS.map((lesson) => (
          <Link key={lesson.id} className={styles.lessonBtn} to={`/lesson/${lesson.id}`}>
            <span className={styles.btnText}>{lesson.title}</span>
            <span className={styles.arrow} aria-hidden="true">
              <svg viewBox="0 0 40 20" preserveAspectRatio="none">
                <path d="M 2 10 Q 10 9, 20 10 Q 30 11, 36 10 M 30 4 Q 34 7, 36 10 Q 34 13, 30 16" />
              </svg>
            </span>
          </Link>
        ))}
      </nav>
    </main>
  );
}

export default HomePage;
