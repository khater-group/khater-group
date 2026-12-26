'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { useRouter } from 'next/navigation';
import { getDir, LANG_COOKIE, type SiteLang } from '@/lib/i18n';

interface LanguageContextValue {
  lang: SiteLang;
  dir: 'ltr' | 'rtl';
  isRtl: boolean;
  setLang: (nextLang: SiteLang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  dir: 'ltr',
  isRtl: false,
  setLang: () => {},
  toggleLang: () => {},
});

export function LanguageProvider({
  initialLang,
  children,
}: {
  initialLang: SiteLang;
  children: ReactNode;
}) {
  const router = useRouter();
  const [lang, setLangState] = useState<SiteLang>(initialLang);

  useEffect(() => {
    setLangState(initialLang);
  }, [initialLang]);

  useEffect(() => {
    const dir = getDir(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang]);

  const setLang = useCallback(
    (nextLang: SiteLang) => {
      if (nextLang === lang) return;
      const dir = getDir(nextLang);
      document.cookie = `${LANG_COOKIE}=${nextLang}; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.lang = nextLang;
      document.documentElement.dir = dir;
      setLangState(nextLang);
      router.refresh();
    },
    [lang, router]
  );

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'ar' : 'en');
  }, [lang, setLang]);

  const dir = getDir(lang);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        dir,
        isRtl: lang === 'ar',
        setLang,
        toggleLang,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
