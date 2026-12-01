import { useLanguage } from "../content/language";
import section from "../styles/section.module.css";

import styles from "./Situations.module.css";

export function Situations() {
  const { site } = useLanguage();

  return (
    <section
      className={section.block}
      id={site.situations.id}
      aria-labelledby="work-heading"
    >
      <h2 id="work-heading" className="section-label">
        {site.situations.label}
      </h2>
      <hr className={section.rule} />
      <div className={styles.grid}>
        {site.situations.items.map((item, index) => (
          <article className={styles.card} key={item.verb}>
            <p className={styles.index} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className={styles.title}>
              {item.verb}
              <br />
              {item.object}
            </h3>
            <p className={styles.body}>{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
