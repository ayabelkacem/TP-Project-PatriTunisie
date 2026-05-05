import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { GovernorateId } from '../types'
import { GovernoratePicker } from '../components/GovernoratePicker'
import { TunisiaMapSvg } from '../components/TunisiaMapSvg'
import { getLocalStorageItem, setLocalStorageItem } from '../lib/storage'
import { useAppLanguage } from './useAppLanguage'
import { t } from '../i18n/translations'

const STORAGE_KEY = 'patritunisie.governorate'

export function HomePage() {
  const navigate = useNavigate()
  const { lang } = useAppLanguage()

  const initial = useMemo(() => {
    return (getLocalStorageItem(STORAGE_KEY) as GovernorateId | null) ?? ''
  }, [])

  const [governorateId, setGovernorateId] = useState<GovernorateId | ''>(initial)

  function goExplore() {
    if (!governorateId) return
    setLocalStorageItem(STORAGE_KEY, governorateId)
    navigate(`/g/${governorateId}`)
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
        {t(lang, 'appName')}
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-700">
        {t(lang, 'tagline')}
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="text-base font-semibold text-slate-900">
            {t(lang, 'mapTitle')} (MVP)
          </h2>
          <p className="mt-1 text-sm text-slate-700">
            {t(lang, 'mapHelp')}
          </p>

          <div className="mt-4 rounded-md bg-slate-50 p-3">
            <TunisiaMapSvg
              lang={lang}
              selected={governorateId}
              onSelect={setGovernorateId}
            />
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <GovernoratePicker
            lang={lang}
            value={governorateId}
            onChange={setGovernorateId}
          />
          <button
            type="button"
            onClick={goExplore}
            disabled={!governorateId}
            className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {t(lang, 'explore')}
          </button>
        </div>
      </div>
    </div>
  )
}
