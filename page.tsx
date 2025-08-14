'use client'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import SessionManager from '../lib/session'
import { useUI } from '../lib/store'
import T2S from '../components/T2S'
import T2I from '../components/T2I'
import T2V from '../components/T2V'
import SFXPad from '../components/SFXPad'
import SceneCustomizer from '../components/SceneCustomizer'

export default function Page(){
  const { section } = useUI()
  return (
    <>
      <SessionManager />
      <Header />
      <Sidebar />
      <main className="max-w-6xl mx-auto p-4 grid lg:grid-cols-3 gap-4">
        <section className="lg:col-span-2 card p-4 space-y-4">
          {section==='t2v' && <T2V />}
          {section==='t2i' && <T2I />}
          {section==='t2s' && <T2S />}
          {section==='sfx' && <SFXPad />}
          {section==='voice' && <div className="text-slate-600 dark:text-slate-300">اختر الأصوات والخصائص من Text to Speech.</div>}
        </section>
        <aside className="card p-4 space-y-4">
          <h3 className="font-semibold">تخصيص المشهد</h3>
          <SceneCustomizer />
        </aside>
      </main>
    </>
  )
}
