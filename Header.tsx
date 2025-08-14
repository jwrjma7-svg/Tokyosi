'use client'
import MenuButton from './MenuButton'
import { useUI } from '../lib/store'
import { Moon, Sun } from 'lucide-react'

export default function Header(){
  const { setSidebarOpen, elevenKey, setKey, theme, toggleTheme } = useUI()
  return (
    <header className="sticky top-0 z-30 bg-[var(--bg)]/80 dark:bg-slate-900/80 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3"><MenuButton onClick={()=>setSidebarOpen(true)} /><span className="font-bold text-lg">Tokyo AI</span></div>
        <div className="flex items-center gap-2">
          <button className="btn-3d" onClick={()=>{
            const k = prompt('اكتب API Key الخاص بك من ElevenLabs:')
            if(k===null) return; setKey(k || null)
          }}>{elevenKey? 'تغيير مفتاح ElevenLabs':'إدخال ElevenLabs API Key'}</button>
          <button aria-label="theme" className="btn-3d dark" onClick={toggleTheme}>
            {theme==='light'? <Moon /> : <Sun />}
          </button>
        </div>
      </div>
    </header>
  )
}
