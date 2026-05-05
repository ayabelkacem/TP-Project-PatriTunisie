import { createContext, useContext } from 'react'
import type { Language } from '../types'

export const AppLanguageContext = createContext<{
  lang: Language
  toggleLang: () => void
} | null>(null)

export function useAppLanguage(): {
  lang: Language
  toggleLang: () => void
} {
  const ctx = useContext(AppLanguageContext)
  if (!ctx) {
    return { lang: 'fr', toggleLang: () => {} }
  }
  return ctx
}
