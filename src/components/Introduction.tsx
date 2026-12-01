import { useLanguage } from "../content/language";
import layout from "../styles/layout.module.css";
import section from "../styles/section.module.css";

import styles from "./Introduction.module.css";

export function Introduction() {
  const { site } = useLanguage();

  return (
    <section
      className={`${section.block} ${section.ruled}`}
      id={site.introduction.id}
      aria-labelledby="about-title"
    >
      <div className={layout.inner}>
        <h2 id="about-title" className="section-label">
          {site.introduction.label}
        </h2>
        <p className={styles.copy}>{site.introduction.body}</p>
        <p className={styles.copy}>{site.introduction.engagement}</p>
      </div>
    </section>
  );
}
