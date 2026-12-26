import { cookies } from 'next/headers';
import { LANG_COOKIE, normalizeLang, type SiteLang } from '@/lib/i18n';

export async function getServerLang(): Promise<SiteLang> {
  const cookieStore = await cookies();
  return normalizeLang(cookieStore.get(LANG_COOKIE)?.value);
}
