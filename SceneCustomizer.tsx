'use client'
import { useCatalog } from '../lib/useCatalog'
export default function SceneCustomizer(){
  const { furniture, clocks, phones } = useCatalog()
  const fields = [
    ['الهاتف (2019–2025)', 'اختر من القائمة', phones],
    ['الساعة', 'Analog / Digital / Smart', clocks],
    ['السرير','Modern / Classic', furniture.bed],
    ['الكنبة','L-shape / Minimal', furniture.sofa],
    ['الكرسي','Office / Lounge', furniture.chair],
    ['الطاولة','Coffee / Dining', furniture.table],
    ['المرايا','Round / Rect', furniture.mirror],
    ['الدولاب','Sliding / Hinged', furniture.wardrobe],
    ['التكييف','Wall / Floor', furniture.ac],
    ['المروحة','Ceiling / Tower', furniture.fan],
    ['الشباك','Big / Small', furniture.window],
    ['الباب','Wood / Glass', furniture.door],
    ['اللمبة','Warm / Cool', furniture.lamp],
    ['الفيشة','EU / UK / US', furniture.socket],
    ['التلفزيون (الحجم)','55” / 65” / 75”', furniture.tv]
  ] as const
  return (
    <div className="grid sm:grid-cols-2 gap-3">
      {fields.map(([label,ph, list])=> (
        <div key={label} className="card p-3">
          <label className="text-sm text-slate-500">{label}</label>
          {Array.isArray(list)? (
            <input list={label} className="w-full mt-2 card px-3 py-2" placeholder={ph as string} />
          ): (
            <input className="w-full mt-2 card px-3 py-2" placeholder={ph as string} />
          )}
          {Array.isArray(list) && <datalist id={label}>{(list as string[]).map(v=> <option key={v} value={v} />)}</datalist>}
        </div>
      ))}
    </div>
  )
}
