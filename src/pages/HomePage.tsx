import { useEffect } from "react";
import { Link } from "react-router";
import { useSectionReveal } from "../hooks/useSectionReveal";
import styles from "./HomePage.module.css";

interface LessonLink {
  readonly id: string;
  readonly title: string;
}

const LESSONS: readonly LessonLink[] = [
  { id: "lesson_1", title: "Lesson 1: Learning with movies" },
  { id: "lesson_2", title: "Lesson 2: Lost in Translation" },
];

function HomePage() {
  useEffect(() => {
    document.title = "English with Fun";
  }, []);
  const { ref, revealed } = useSectionReveal();

  return (
    <main className={styles.homePage}>
      <div className={styles.homeContent}>
        <div className={styles.heroPanel} ref={ref}>
          <div className={`${styles.titleWrap} ${revealed ? styles.revealed : ""}`}>
            <h1 className={styles.title}>English with Fun</h1>
          </div>
        </div>

        <nav className={styles.lessons} aria-label="Lessons">
          <h2 className={styles.lessonsTitle}>Lessons</h2>
          <ul className={styles.lessonList}>
            {LESSONS.map((lesson) => (
              <li key={lesson.id}>
                <Link className={styles.lessonLink} to={`/lesson/${lesson.id}`}>
                  {lesson.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}

export default HomePage;
