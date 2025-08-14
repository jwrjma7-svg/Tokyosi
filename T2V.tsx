'use client'
import { useEffect, useMemo, useState } from 'react'
import ThreeDButton from './ThreeDButton'
import { useCatalog } from '../lib/useCatalog'

interface Person {
  hairColor: string
  eyeColor: string
  shoeColor: string
  eyebrowColor: string
  skinTone: string
  voice: string
}

const defaultPerson: Person = {
  hairColor: 'brown',
  eyeColor: 'blue',
  shoeColor: 'black',
  eyebrowColor: 'brown',
  skinTone: 'medium',
  voice: 'ar-man'
}

function PersonConfigurator({ idx, p, onChange }: { idx:number; p:Person; onChange:(np:Person)=>void }){
  return (
    <div className="card p-3 space-y-2">
      <div className="font-medium">الشخص #{idx+1}</div>
      <div className="grid sm:grid-cols-3 gap-2">
        <label className="text-sm">لون الشعر<input value={p.hairColor} onChange={e=>onChange({ ...p, hairColor:e.target.value })} className="w-full mt-1 card px-2 py-1" /></label>
        <label className="text-sm">لون العين<input value={p.eyeColor} onChange={e=>onChange({ ...p, eyeColor:e.target.value })} className="w-full mt-1 card px-2 py-1" /></label>
        <label className="text-sm">لون الحذاء<input value={p.shoeColor} onChange={e=>onChange({ ...p, shoeColor:e.target.value })} className="w-full mt-1 card px-2 py-1" /></label>
        <label className="text-sm">لون الحواجب<input value={p.eyebrowColor} onChange={e=>onChange({ ...p, eyebrowColor:e.target.value })} className="w-full mt-1 card px-2 py-1" /></label>
        <label className="text-sm">لون البشرة<input value={p.skinTone} onChange={e=>onChange({ ...p, skinTone:e.target.value })} className="w-full mt-1 card px-2 py-1" /></label>
        <label className="text-sm">الصوت<select value={p.voice} onChange={e=>onChange({ ...p, voice:e.target.value })} className="w-full mt-1 card px-2 py-1">
          <option value="ar-child-m">ولد طفل (AR)</option>
          <option value="ar-teen-m">ولد مراهق (AR)</option>
          <option value="ar-man">رجل (AR)</option>
          <option value="ar-child-f">بنت طفلة (AR)</option>
          <option value="ar-teen-f">بنت مراهقة (AR)</option>
          <option value="ar-woman">بنت بالغة (AR)</option>
          <option value="en-child-m">Boy Child (EN)</option>
          <option value="en-teen-m">Boy Teen (EN)</option>
          <option value="en-man">Man (EN)</option>
          <option value="en-child-f">Girl Child (EN)</option>
          <option value="en-teen-f">Girl Teen (EN)</option>
          <option value="en-woman">Woman (EN)</option>
        </select></label>
      </div>
    </div>
  )
}

export default function T2V(){
  const [peopleCount, setPeopleCount] = useState(1)
  const [people, setPeople] = useState<Person[]>([defaultPerson])
  const [prompt, setPrompt] = useState('مشهد داخل غرفة حديثة، أشخاص يتحدثون العربية مع مزامنة حركات الفم والأعين والحواجب')
  const [videoUrl, setVideoUrl] = useState<string|null>(null)
  const { phones, clocks } = useCatalog()
  const [phone, setPhone] = useState('')
  const [clock, setClock] = useState('')

  useEffect(()=>{
    setPeople(prev=>{
      const next = [...prev]
      if(peopleCount > prev.length){
        for(let i=prev.length;i<peopleCount;i++) next.push({ ...defaultPerson })
      } else if(peopleCount < prev.length){
        next.length = peopleCount
      }
      return next
    })
  }, [peopleCount])

  const sceneSummary = useMemo(()=>{
    const per = people.map((p,i)=>`#${i+1} hair:${p.hairColor}, eyes:${p.eyeColor}, brows:${p.eyebrowColor}, skin:${p.skinTone}, shoes:${p.shoeColor}, voice:${p.voice}`).join(' | ')
    return `Phones:${phone||'default'} | Clock:${clock||'default'} | People: ${per}`
  }, [people, phone, clock])

  const generate = async ()=>{
    await new Promise(r=>setTimeout(r,1200))
    setVideoUrl('https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4')
  }

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-4 gap-3">
        <div className="card p-3"><label className="text-sm text-slate-500">عدد الأشخاص</label><input type="number" min={1} max={8} value={peopleCount} onChange={e=>setPeopleCount(parseInt(e.target.value,10)||1)} className="w-full mt-2 card px-3 py-2" /></div>
        <div className="card p-3"><label className="text-sm text-slate-500">الهاتف</label>
          <input list="phones" value={phone} onChange={e=>setPhone(e.target.value)} className="w-full mt-2 card px-3 py-2" placeholder="اختر هاتف 2019–2025" />
          <datalist id="phones">{phones.map(ph=> <option key={ph} value={ph} />)}</datalist>
        </div>
        <div className="card p-3"><label className="text-sm text-slate-500">شكل الساعة</label>
          <input list="clocks" value={clock} onChange={e=>setClock(e.target.value)} className="w-full mt-2 card px-3 py-2" placeholder="Analog / Digital / Smart…" />
          <datalist id="clocks">{clocks.map(c=> <option key={c} value={c} />)}</datalist>
        </div>
      </div>

      <div className="grid gap-3">
        {people.map((p,idx)=> (
          <PersonConfigurator key={idx} idx={idx} p={p} onChange={(np)=> setPeople(prev=> prev.map((pp,i)=> i===idx? np: pp))} />
        ))}
      </div>

      <textarea value={prompt} onChange={e=>setPrompt(e.target.value)} className="w-full h-32 card p-3 outline-none" />
      <div className="flex gap-2 flex-wrap">
        <ThreeDButton>Paste</ThreeDButton>
        <ThreeDButton className="dark">Next</ThreeDButton>
        <ThreeDButton onClick={generate}>Generate</ThreeDButton>
      </div>
      <div className="text-xs text-slate-500">ملخص المشهد: {sceneSummary}</div>

      {videoUrl && (
        <div className="space-y-2">
          <video controls className="w-full rounded-xl border" src={videoUrl} />
          <div className="flex gap-2 flex-wrap">
            <a download href={videoUrl} className="btn-3d">Download 480p</a>
            <a download href={videoUrl} className="btn-3d">Download 720p</a>
            <a download href={videoUrl} className="btn-3d">Download 1080p</a>
          </div>
        </div>
      )}
    </div>
  )
}
