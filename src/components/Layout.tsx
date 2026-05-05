import { Outlet } from 'react-router-dom'
import type { Language } from '../types'
import { Header } from './Header'

export function Layout({
  lang,
  onToggleLang,
}: {
  lang: Language
  onToggleLang: () => void
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header lang={lang} onToggleLang={onToggleLang} />
      <main>
        <Outlet />
      </main>
    </div>
  )
}
