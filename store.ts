'use client'
import { create } from 'zustand'
interface UIState{ sidebarOpen:boolean; section:'t2v'|'t2i'|'t2s'|'sfx'|'voice'; setSidebarOpen:(v:boolean)=>void; setSection:(s:UIState['section'])=>void; theme:'light'|'dark'; toggleTheme:()=>void }
interface KeyState{ elevenKey?:string|null; setKey:(k:string|null)=>void }
interface AppState extends UIState, KeyState { lastUsed?:number }
export const useUI = create<AppState>((set)=>({
  sidebarOpen:false,
  section:'t2v',
  setSidebarOpen:(v)=>set({sidebarOpen:v}),
  setSection:(s)=>set({section:s}),
  elevenKey: undefined,
  setKey:(k)=>{ if(typeof window!=='undefined'){ if(k) localStorage.setItem('eleven_key',k); else localStorage.removeItem('eleven_key') } set({elevenKey:k, lastUsed: Date.now()}) },
  lastUsed: Date.now(),
  theme: 'light',
  toggleTheme: ()=> set((s)=>{
    const next = s.theme === 'light' ? 'dark' : 'light'
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', next==='dark')
    }
    localStorage.setItem('theme', next)
    return { theme: next }
  })
})) 
