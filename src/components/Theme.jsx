import React,{createContext,useContext,useEffect,useState} from 'react';
import {Moon,Sun} from 'lucide-react';
const ThemeContext=createContext(null);
export function ThemeProvider({children}){
 const [theme,setTheme]=useState(()=>document.documentElement.dataset.theme==='dark'?'dark':'light');
 useEffect(()=>{document.documentElement.dataset.theme=theme;document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#060b16':'#ffffff'},[theme]);
 
 const toggle=()=>setTheme(t=>{const next=t==='dark'?'light':'dark';try{localStorage.setItem('nex7-theme',next)}catch{}return next});
 return <ThemeContext.Provider value={{theme,toggle}}>{children}</ThemeContext.Provider>
}
export function ThemeToggle(){const {theme,toggle}=useContext(ThemeContext);return <button className="icon-button theme-toggle" onClick={toggle} aria-label={theme==='dark'?'Ativar tema claro':'Ativar tema escuro'} title={theme==='dark'?'Ativar tema claro':'Ativar tema escuro'} aria-pressed={theme==='dark'}>{theme==='dark'?<Sun size={19}/>:<Moon size={19}/>}</button>}
