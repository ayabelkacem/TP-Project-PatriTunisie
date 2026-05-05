import { Layout } from './components/Layout'
import { useAppLanguage } from './pages/useAppLanguage'

export default function App() {
  const { lang, toggleLang } = useAppLanguage()
  return <Layout lang={lang} onToggleLang={toggleLang} />
}
