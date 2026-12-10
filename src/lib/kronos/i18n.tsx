import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
export type Language = 'es' | 'en';
export function detectLanguage(value: string): Language { return value.toLowerCase().startsWith('en') ? 'en' : 'es'; }
const LanguageContext = createContext<{language: Language; setLanguage:(v:Language)=>void; t:(es:string,en:string)=>string}>({language:'es',setLanguage:()=>{},t:(es)=>es});
export function LanguageProvider({children}:{children:ReactNode}) {
 const [language,set] = useState<Language>('es');
 useEffect(()=>{ const saved=localStorage.getItem('kronos-language'); set(saved==='en'||saved==='es'?saved:detectLanguage(navigator.language)); },[]);
 const setLanguage=(v:Language)=>{set(v);localStorage.setItem('kronos-language',v);};
 return <LanguageContext.Provider value={{language,setLanguage,t:(es,en)=>language==='es'?es:en}}>{children}</LanguageContext.Provider>;
}
export const useLanguage=()=>useContext(LanguageContext);
export const pageHead=(title:string,description:string)=>({meta:[{title:`${title} · KRONOS AI`},{name:'description',content:description},{property:'og:title',content:`${title} · KRONOS AI`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]});
