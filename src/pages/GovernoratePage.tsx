import { Link, useParams } from 'react-router-dom'
import { monuments } from '../data/monuments'
import { governorates } from '../data/governorates'
import type { GovernorateId } from '../types'
import { MonumentCard } from '../components/MonumentCard'
import { useAppLanguage } from './useAppLanguage'
import { t } from '../i18n/translations'

export function GovernoratePage() {
  const { lang } = useAppLanguage()
  const params = useParams()
  const governorateId = params.governorateId as GovernorateId | undefined

  const gov = governorates.find((g) => g.id === governorateId)
  const items = monuments.filter((m) => m.governorateId === governorateId)

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Link
        to="/"
        className="text-sm font-medium text-slate-700 hover:underline focus:outline-none focus:ring-2 focus:ring-slate-400"
      >
        ← {t(lang, 'back')}
      </Link>

      <h1 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">
        {gov ? gov.name[lang] : '—'} · {t(lang, 'monuments')}
      </h1>

      {items.length === 0 ? (
        <p className="mt-4 text-sm text-slate-700">
          {t(lang, 'noMonuments')}
        </p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {items.map((m) => (
            <MonumentCard key={m.id} monument={m} lang={lang} />
          ))}
        </ul>
      )}
    </div>
  )
}
