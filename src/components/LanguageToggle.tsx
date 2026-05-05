import type { Language } from '../types'

export function LanguageToggle({
  lang,
  onToggle,
}: {
  lang: Language
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex items-center rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400"
      aria-label={lang === 'fr' ? 'Changer de langue' : 'Change language'}
    >
      {lang === 'fr' ? 'FR' : 'EN'}
    </button>
  )
}
