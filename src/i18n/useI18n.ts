import { useCallback, useMemo, useState } from 'react'
import type { Language } from '../types'
import { getLocalStorageItem, setLocalStorageItem } from '../lib/storage'

const STORAGE_KEY = 'patritunisie.lang'

export function useI18n(): {
  lang: Language
  setLang: (lang: Language) => void
  toggleLang: () => void
} {
  const initial = (getLocalStorageItem(STORAGE_KEY) as Language | null) ?? 'fr'
  const [lang, setLangState] = useState<Language>(
    initial === 'en' ? 'en' : 'fr',
  )

  const setLang = useCallback((next: Language) => {
    const normalized: Language = next === 'en' ? 'en' : 'fr'
    setLangState(normalized)
    setLocalStorageItem(STORAGE_KEY, normalized)
  }, [])

  const toggleLang = useCallback(() => {
    setLang(lang === 'fr' ? 'en' : 'fr')
  }, [lang, setLang])

  return useMemo(() => ({ lang, setLang, toggleLang }), [lang, setLang, toggleLang])
}
