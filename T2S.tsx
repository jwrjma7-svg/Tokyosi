'use client'
import { useState } from 'react'
import ThreeDButton from './ThreeDButton'
import { toast } from 'sonner'
import { useUI } from '../lib/store'
import { arabicNumberToWords, englishNumberToWords } from '../lib/utils'

const voices = [
  { id:'ar-child-m', label:'ولد طفل (AR)' },
  { id:'ar-teen-m', label:'ولد مراهق (AR)' },
  { id:'ar-man', label:'رجل (AR)' },
  { id:'ar-child-f', label:'بنت طفلة (AR)' },
  { id:'ar-teen-f', label:'بنت مراهقة (AR)' },
  { id:'ar-woman', label:'بنت بالغة (AR)' },
  { id:'en-child-m', label:'Boy Child (EN)' },
  { id:'en-teen-m', label:'Boy Teen (EN)' },
  { id:'en-man', label:'Man (EN)' },
  { id:'en-child-f', label:'Girl Child (EN)' },
  { id:'en-teen-f', label:'Girl Teen (EN)' },
  { id:'en-woman', label:'Woman (EN)' }
]

const elevenMap:Record<string,string>={
  // حدّث هذه القيم لتطابق voice_id من حسابك في ElevenLabs
  'ar-man': 'EXAMPLE_AR_MAN',
  'ar-woman': 'EXAMPLE_AR_WOMAN',
  'en-man': 'EXAMPLE_EN_MAN',
  'en-woman': 'EXAMPLE_EN_WOMAN'
}

export default function T2S(){
  const { elevenKey } = useUI()
  const [txt, setTxt] = useState('اكتب النص هنا 123 وسيتم نطق الأرقام بالحروف حسب لغة النص')
  const [voice, setVoice] = useState('ar-man')
  const speak = async ()=>{
    if(!elevenKey){ toast.error('أدخل ElevenLabs API Key أولاً من الزر أعلى اليمين'); return }
    let processed = txt
    const hasArabic = /[\u0600-\u06FF]/.test(txt)
    processed = processed.replace(/(\d{1,3})/g,(m)=>{
      const n = parseInt(m,10)
      return hasArabic? arabicNumberToWords(n): englishNumberToWords(n)
    })
    const voice_id = elevenMap[voice] || Object.values(elevenMap)[0]
    const r = await fetch('/api/tts', { method:'POST', body: JSON.stringify({ text: processed, voice_id, api_key: elevenKey }), headers:{ 'Content-Type':'application/json' } })
    if(!r.ok){ toast.error('خطأ في توليد الصوت'); return }
    const blob = await r.blob(); const url = URL.createObjectURL(blob)
    const a = new Audio(url); a.play()
  }
  return (
    <div className="space-y-3">
      <textarea value={txt} onChange={e=>setTxt(e.target.value)} className="w-full h-32 card p-3 outline-none" />
      <div className="flex flex-wrap items-center gap-2">
        <select value={voice} onChange={e=>setVoice(e.target.value)} className="card px-3 py-2">
          {voices.map(v=> <option key={v.id} value={v.id}>{v.label}</option>)}
        </select>
        <ThreeDButton onClick={speak}>تشغيل (Text to Speech)</ThreeDButton>
      </div>
      <p className="text-sm text-slate-500">ملاحظة: حدّث قيم <code>elevenMap</code> بأصواتك من ElevenLabs.</p>
    </div>
  )
}
