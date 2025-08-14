'use client'
import { useEffect, useRef } from 'react'
import { Camera, Image as ImageIcon, Mic, Volume2, Waves } from 'lucide-react'
import { useUI } from '../lib/store'

const items = [
  { id: 't2v', label: 'Text to Video', icon: Camera },
  { id: 't2i', label: 'Text to Image', icon: ImageIcon },
  { id: 't2s', label: 'Text to Speech', icon: Mic },
  { id: 'sfx', label: 'SFX', icon: Waves },
  { id: 'voice', label: 'Voice', icon: Volume2 }
]

export default function Sidebar(){
  const { sidebarOpen, setSidebarOpen, section, setSection } = useUI()
  const touchStartX = useRef<number | null>(null)

  useEffect(()=>{
    const onTouchStart=(e:TouchEvent)=>{ touchStartX.current = e.touches[0].clientX }
    const onTouchMove=(e:TouchEvent)=>{
      if(touchStartX.current !== null){
        const dx = e.touches[0].clientX - touchStartX.current
        if(!sidebarOpen && dx > 45 && touchStartX.current < 24){ setSidebarOpen(true) }
        if(sidebarOpen && dx < -45){ setSidebarOpen(false) }
      }
    }
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    return ()=>{ window.removeEventListener('touchstart', onTouchStart); window.removeEventListener('touchmove', onTouchMove) }
  }, [sidebarOpen, setSidebarOpen])

  return (
    <>
      <div className={"overlay "+(sidebarOpen? 'show':'')} onClick={()=>setSidebarOpen(false)} />
      <aside className={"sidebar card "+(sidebarOpen? 'open':'')}>
        <div className="text-xl font-bold mb-4">Tokyo AI</div>
        <nav className="space-y-2">
          {items.map(it=>{
            const I = it.icon
            const active = section===it.id
            return (
              <button key={it.id} className={`w-full flex items-center gap-3 rounded-xl px-3 py-2 transition ${active? 'bg-brand-100 text-brand-800':'hover:bg-slate-100 dark:hover:bg-slate-800'}`} onClick={()=>{ setSection(it.id); setSidebarOpen(false) }}>
                <I className="text-brand-600" />
                <span className="font-medium">{it.label}</span>
              </button>
            )
          })}
        </nav>
      </aside>
    </>
  )
}
