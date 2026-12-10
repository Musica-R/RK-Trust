import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const Ctx = createContext({ lang: 'en', setLang: () => {}, t: (v) => v });

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('rk-lang') || 'en'; } catch { return 'en'; }
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('rk-lang', lang); } catch {}
  }, [lang]);
  // t({en, ml}) -> string | array for the active language; plain values pass through
  const t = useCallback(
    (v) => (v && typeof v === 'object' && !Array.isArray(v) && 'en' in v ? v[lang] ?? v.en : v),
    [lang]
  );
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);
