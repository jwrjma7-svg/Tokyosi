'use client'
import { useRef } from 'react'
import ThreeDButton from './ThreeDButton'
const bank = [
  { id:'ball', label:'كرة' },
  { id:'keyboard', label:'كيبورد' },
  { id:'mouse', label:'ماوس' },
  { id:'mouse-move', label:'تحريك ماوس' },
  { id:'steps', label:'أقدام' },
  { id:'hand', label:'يد' },
  { id:'chair', label:'كرسي' },
  { id:'table', label:'طاولة' },
  { id:'sofa', label:'كنبة' },
  { id:'click', label:'ضغط زر' }
]
export default function SFXPad(){
  const audios = useRef<Record<string, HTMLAudioElement>>({})
  const play = (id:string)=>{
    if(!audios.current[id]){
      const srcMap:Record<string,string>={
        'ball':'/sfx/ball.mp3','keyboard':'/sfx/keyboard.mp3','mouse':'/sfx/mouse.mp3','mouse-move':'/sfx/mouse-move.mp3','steps':'/sfx/steps.mp3','hand':'/sfx/hand.mp3','chair':'/sfx/chair.mp3','table':'/sfx/table.mp3','sofa':'/sfx/sofa.mp3','click':'/sfx/click.mp3'
      }
      audios.current[id] = new Audio(srcMap[id])
    }
    audios.current[id].currentTime = 0
    audios.current[id].play()
  }
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {bank.map(b=> (
        <ThreeDButton key={b.id} onClick={()=>play(b.id)} className="text-sm">{b.label}</ThreeDButton>
      ))}
    </div>
  )
}
