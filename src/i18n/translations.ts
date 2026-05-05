import type { Language } from '../types'

export type TranslationKey =
  | 'appName'
  | 'tagline'
  | 'mapTitle'
  | 'mapHelp'
  | 'selectGovernorate'
  | 'explore'
  | 'allGovernorates'
  | 'monuments'
  | 'back'
  | 'noMonuments'
  | 'monumentNotFound'
  | 'notFoundTitle'
  | 'notFoundBody'

const translations: Record<Language, Record<TranslationKey, string>> = {
  fr: {
    appName: 'PatriTunisie',
    tagline:
      'Découvrir le patrimoine tunisien avec une expérience visuelle simple et moderne.',
    mapTitle: 'Carte',
    mapHelp:
      'Sélectionnez un gouvernorat sur la carte, ou utilisez la liste à droite.',
    selectGovernorate: 'Choisir un gouvernorat',
    explore: 'Explorer',
    allGovernorates: 'Tous les gouvernorats',
    monuments: 'Monuments',
    back: 'Retour',
    noMonuments: "Aucun monument n’est encore défini pour ce gouvernorat (MVP).",
    monumentNotFound: 'Monument introuvable.',
    notFoundTitle: 'Page introuvable',
    notFoundBody: "L’URL n’existe pas ou la page a été déplacée.",
  },
  en: {
    appName: 'PatriTunisie',
    tagline:
      'Discover Tunisian heritage with a simple, modern visual experience.',
    mapTitle: 'Map',
    mapHelp: 'Select a governorate on the map, or use the dropdown on the right.',
    selectGovernorate: 'Choose a governorate',
    explore: 'Explore',
    allGovernorates: 'All governorates',
    monuments: 'Monuments',
    back: 'Back',
    noMonuments: 'No monuments are defined for this governorate yet (MVP).',
    monumentNotFound: 'Monument not found.',
    notFoundTitle: 'Page not found',
    notFoundBody: 'The URL does not exist or the page has moved.',
  },
}

export function t(lang: Language, key: TranslationKey): string {
  return translations[lang][key]
}
