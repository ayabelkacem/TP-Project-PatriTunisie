import type { GovernorateId, Language } from '../types'
import { governorates } from '../data/governorates'
import { t } from '../i18n/translations'

export function GovernoratePicker({
  lang,
  value,
  onChange,
  includeAllOption = false,
}: {
  lang: Language
  value: GovernorateId | ''
  onChange: (id: GovernorateId | '') => void
  includeAllOption?: boolean
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-slate-700">
        {t(lang, 'selectGovernorate')}
      </span>
      <select
        className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
        value={value}
        onChange={(e) => onChange(e.target.value as GovernorateId | '')}
      >
        {includeAllOption ? (
          <option value="">{t(lang, 'allGovernorates')}</option>
        ) : (
          <option value="" disabled>
            —
          </option>
        )}
        {governorates.map((g) => (
          <option key={g.id} value={g.id}>
            {g.name[lang]}
          </option>
        ))}
      </select>
    </label>
  )
}
