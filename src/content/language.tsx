import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { content, type Language, type SiteContent } from "./site";

const STORAGE_KEY = "language";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  site: SiteContent;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function storedLanguage(): Language {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    if (value === "da" || value === "en") {
      return value;
    }
  } catch {
    // Keep the Danish default when storage is unavailable.
  }

  return "da";
}

function applyDocumentLanguage(language: Language) {
  const site = content[language];
  document.documentElement.lang = language;
  document.title = site.meta.title;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", site.meta.description);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(storedLanguage);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Keep the choice for this visit when storage is unavailable.
    }
  }, []);

  useLayoutEffect(() => {
    applyDocumentLanguage(language);
  }, [language]);

  const value = useMemo(
    () => ({ language, setLanguage, site: content[language] }),
    [language, setLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const value = useContext(LanguageContext);

  if (!value) {
    throw new Error("useLanguage must be used within LanguageProvider.");
  }

  return value;
}
