import { Link } from 'react-router-dom'
import type { Language } from '../types'
import { t } from '../i18n/translations'
import { LanguageToggle } from './LanguageToggle'

export function Header({
  lang,
  onToggleLang,
}: {
  lang: Language
  onToggleLang: () => void
}) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-base font-semibold text-slate-900">
          {t(lang, 'appName')}
        </Link>
        <LanguageToggle lang={lang} onToggle={onToggleLang} />
      </div>
    </header>
  )
}
