export type SiteLang = 'en' | 'ar';

export const LANG_COOKIE = 'khater_lang';
export const DEFAULT_LANG: SiteLang = 'en';

export function normalizeLang(value?: string | null): SiteLang {
  return value === 'ar' ? 'ar' : 'en';
}

export function getDir(lang: SiteLang): 'ltr' | 'rtl' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}
