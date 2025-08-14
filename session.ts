'use client'
import { useEffect } from 'react'
import { DAYS10 } from './utils'
import { useUI } from './store'
export default function SessionManager(){
  const { setKey, toggleTheme } = useUI()
  useEffect(()=>{
    const key = localStorage.getItem('eleven_key')
    const stamp = localStorage.getItem('last_used')
    const savedTheme = localStorage.getItem('theme') as 'light'|'dark'|null
    const now = Date.now()
    if(stamp){ const diff = now - parseInt(stamp,10); if(diff > DAYS10){ localStorage.removeItem('eleven_key') } }
    if(key){ setKey(key) }
    if(savedTheme){ document.documentElement.classList.toggle('dark', savedTheme==='dark') }
    const onAny = ()=> localStorage.setItem('last_used', String(Date.now()))
    window.addEventListener('click', onAny); window.addEventListener('keydown', onAny)
    return ()=>{ window.removeEventListener('click', onAny); window.removeEventListener('keydown', onAny) }
  }, [setKey, toggleTheme])
  return null
}
