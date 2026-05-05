import { useMemo } from 'react'
import type { ReactNode } from 'react'
import { AppLanguageContext } from './pages/useAppLanguage'
import { useI18n } from './i18n/useI18n'

export function AppProvider({ children }: { children: ReactNode }) {
  const { lang, toggleLang } = useI18n()

  const value = useMemo(() => ({ lang, toggleLang }), [lang, toggleLang])
  return (
    <AppLanguageContext.Provider value={value}>
      {children}
    </AppLanguageContext.Provider>
  )
}
