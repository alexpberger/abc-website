import { images } from "../assets/images";
import { useLanguage } from "../content/language";
import layout from "../styles/layout.module.css";

import styles from "./Header.module.css";

export function Header() {
  const { language, setLanguage, site } = useLanguage();

  return (
    <header className={styles.header} id="top">
      <div className={`${layout.inner} ${styles.bar}`}>
        <a className={styles.brand} href="#top">
          <img
            className={styles.logo}
            src={images.logo.src}
            width={images.logo.width}
            height={images.logo.height}
            alt=""
          />
          <span>{site.name}</span>
        </a>
        <nav className={styles.nav} aria-label={site.navigationLabel}>
          {site.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={item.href === "#contact" ? styles.contact : undefined}
            >
              {item.label}
            </a>
          ))}
          <div className={styles.language} role="group" aria-label={site.languageLabel}>
            <button
              type="button"
              className={language === "da" ? styles.languageCurrent : undefined}
              aria-pressed={language === "da"}
              lang="da"
              onClick={() => setLanguage("da")}
            >
              DA
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              className={language === "en" ? styles.languageCurrent : undefined}
              aria-pressed={language === "en"}
              lang="en"
              onClick={() => setLanguage("en")}
            >
              EN
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
