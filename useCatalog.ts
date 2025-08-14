'use client'
import { useEffect, useState } from 'react'
export function useCatalog(){
  const [data, setData] = useState<any>({ phones: [], clocks: [], furniture: {} })
  useEffect(()=>{
    const load = async()=>{
      const r = await fetch('/api/catalog'); const j = await r.json(); setData(j)
    }
    load()
    const id = setInterval(load, 1000*60*60*12) // تحديث تلقائي مرتين يوميًا
    return ()=> clearInterval(id)
  }, [])
  return data as { phones: string[]; clocks: string[]; furniture: Record<string,string[]> }
}
