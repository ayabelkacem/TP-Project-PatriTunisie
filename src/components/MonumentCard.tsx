import { Link } from 'react-router-dom'
import type { Language, Monument } from '../types'

export function MonumentCard({
  monument,
  lang,
}: {
  monument: Monument
  lang: Language
}) {
  const imageSrc = monument.imageSrc ?? '/monuments/placeholder.svg'

  return (
    <li className="rounded-lg border border-slate-200 bg-white p-4">
      <img
        src={imageSrc}
        alt={monument.name[lang]}
        className="aspect-[16/9] w-full rounded-md bg-slate-100 object-cover"
        loading="lazy"
      />
      <h3 className="mt-3 text-base font-semibold text-slate-900">
        <Link
          to={`/m/${monument.id}`}
          className="hover:underline focus:outline-none focus:ring-2 focus:ring-slate-400"
        >
          {monument.name[lang]}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-slate-700">
        {monument.shortDescription[lang]}
      </p>
    </li>
  )
}
