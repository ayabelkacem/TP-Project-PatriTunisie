import { Link, useParams } from 'react-router-dom'
import { monuments } from '../data/monuments'
import { governorates } from '../data/governorates'
import { useAppLanguage } from './useAppLanguage'
import { t } from '../i18n/translations'

export function MonumentPage() {
  const { lang } = useAppLanguage()
  const { monumentId } = useParams()

  const monument = monuments.find((m) => m.id === monumentId)
  const governorate = governorates.find((g) => g.id === monument?.governorateId)

  const imageSrc = monument?.imageSrc ?? '/monuments/placeholder.svg'

  if (!monument) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10">
        <Link
          to="/"
          className="text-sm font-medium text-slate-700 hover:underline focus:outline-none focus:ring-2 focus:ring-slate-400"
        >
          ← {t(lang, 'back')}
        </Link>
        <p className="mt-4 text-sm text-slate-700">{t(lang, 'monumentNotFound')}</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Link
        to={`/g/${monument.governorateId}`}
        className="text-sm font-medium text-slate-700 hover:underline focus:outline-none focus:ring-2 focus:ring-slate-400"
      >
        ← {t(lang, 'back')}
      </Link>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <img
            src={imageSrc}
            alt={monument.name[lang]}
            className="aspect-[4/3] w-full rounded-md bg-slate-100 object-cover"
            loading="lazy"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {(monument.tags ?? []).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-600">
            {governorate?.name[lang] ?? '—'}
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
            {monument.name[lang]}
          </h1>
          <p className="mt-3 text-sm text-slate-700">
            {monument.description[lang]}
          </p>
        </div>
      </div>
    </div>
  )
}
