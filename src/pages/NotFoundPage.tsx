import { Link } from 'react-router-dom'
import { t } from '../i18n/translations'
import { useAppLanguage } from './useAppLanguage'

export function NotFoundPage() {
  const { lang } = useAppLanguage()

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        {t(lang, 'notFoundTitle')}
      </h1>
      <p className="mt-2 text-sm text-slate-700">{t(lang, 'notFoundBody')}</p>
      <Link
        to="/"
        className="mt-4 inline-flex rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white"
      >
        {t(lang, 'back')}
      </Link>
    </div>
  )
}
