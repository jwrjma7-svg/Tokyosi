'use client'
import { useState } from 'react'
import ThreeDButton from './ThreeDButton'
import { useCatalog } from '../lib/useCatalog'
export default function T2I(){
  const [prompt, setPrompt] = useState('A cinematic 3D scene, blue neon, ultra-detailed')
  const [result, setResult] = useState<string|null>(null)
  const { phones, clocks } = useCatalog()
  const [phone, setPhone] = useState('')
  const [clock, setClock] = useState('')
  const generate = async ()=>{
    await new Promise(r=>setTimeout(r,600))
    setResult('https://picsum.photos/seed/tokyo_t2i/1280/720')
  }
  return (
    <div className="space-y-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="card p-3"><label className="text-sm text-slate-500">الهاتف</label>
          <input list="phones" value={phone} onChange={e=>setPhone(e.target.value)} className="w-full mt-2 card px-3 py-2" placeholder="اختر هاتف 2019–2025" />
        </div>
        <div className="card p-3"><label className="text-sm text-slate-500">شكل الساعة</label>
          <input list="clocks" value={clock} onChange={e=>setClock(e.target.value)} className="w-full mt-2 card px-3 py-2" placeholder="Analog / Digital / Smart…" />
        </div>
      </div>
      <datalist id="phones">{phones.map(ph=> <option key={ph} value={ph} />)}</datalist>
      <datalist id="clocks">{clocks.map(c=> <option key={c} value={c} />)}</datalist>

      <textarea value={prompt} onChange={e=>setPrompt(e.target.value)} className="w-full h-32 card p-3 outline-none" />
      <ThreeDButton onClick={generate}>Generate</ThreeDButton>
      {result && <img src={result} alt="result" className="rounded-xl border" />}
    </div>
  )
}
