import type { GovernorateId, Language } from '../types'
import { governorates } from '../data/governorates'

export function GovernorateMapMvp({
  lang,
  selected,
  onSelect,
}: {
  lang: Language
  selected: GovernorateId | ''
  onSelect: (id: GovernorateId) => void
}) {
  return (
    <div
      className="grid grid-cols-2 gap-2 sm:grid-cols-3"
      role="group"
      aria-label={lang === 'fr' ? 'Sélecteur de gouvernorat' : 'Governorate picker'}
    >
      {governorates.map((g) => {
        const isSelected = selected === g.id
        return (
          <button
            key={g.id}
            type="button"
            onClick={() => onSelect(g.id)}
            aria-pressed={isSelected}
            className={
              isSelected
                ? 'rounded-md border border-slate-900 bg-slate-900 px-2 py-2 text-left text-xs font-medium text-white focus:outline-none focus:ring-2 focus:ring-slate-400'
                : 'rounded-md border border-slate-300 bg-white px-2 py-2 text-left text-xs font-medium text-slate-800 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400'
            }
          >
            {g.name[lang]}
          </button>
        )
      })}
    </div>
  )
}
