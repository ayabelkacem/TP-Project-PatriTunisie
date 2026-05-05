import type { GovernorateId, Language } from '../types'
import { governorates } from '../data/governorates'
import tunisiaMap from '@svg-maps/tunisia'

function getGovernorateLabel(id: GovernorateId, lang: Language): string {
  return governorates.find((g) => g.id === id)?.name[lang] ?? id
}

type MapLocation = {
  id: string
  name: string
  path: string
}

function normalizeLocationId(id: string): GovernorateId | null {
  const base = id.replace(/-\d+$/, '')
  // Upstream map uses a typo for Medenine
  const fixed = base === 'mednine' ? 'medenine' : base
  const match = governorates.find((g) => g.id === fixed)?.id
  return match ?? null
}

function parseViewBox(viewBox: string): { x: number; y: number; w: number; h: number } {
  const parts = viewBox
    .trim()
    .split(/\s+/)
    .map((p) => Number(p))
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n))) {
    return { x: 0, y: 0, w: 260, h: 480 }
  }
  const [x, y, w, h] = parts
  return { x, y, w, h }
}

export function TunisiaMapSvg({
  lang,
  selected,
  onSelect,
}: {
  lang: Language
  selected: GovernorateId | ''
  onSelect: (id: GovernorateId) => void
}) {
  const map = tunisiaMap as unknown as { label: string; viewBox: string; locations: MapLocation[] }
  const vb = parseViewBox(map.viewBox)

  return (
    <div className="w-full">
      <svg
        viewBox={map.viewBox}
        className="h-auto w-full"
        role="img"
        aria-label={lang === 'fr' ? 'Carte schématique de la Tunisie' : 'Schematic map of Tunisia'}
      >
        <rect
          x={vb.x + 6}
          y={vb.y + 6}
          width={vb.w - 12}
          height={vb.h - 12}
          rx={18}
          className="fill-white stroke-slate-200"
        />

        <g>
          {map.locations.map((loc) => {
            const id = normalizeLocationId(loc.id)
            if (!id) return null
            const isSelected = selected === id
            const label = getGovernorateLabel(id, lang)

            return (
              <path
                key={loc.id}
                d={loc.path}
                tabIndex={0}
                role="button"
                aria-label={label}
                aria-pressed={isSelected}
                onClick={() => onSelect(id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelect(id)
                  }
                }}
                className={
                  isSelected
                    ? 'cursor-pointer fill-slate-900 stroke-slate-900 outline-none'
                    : 'cursor-pointer fill-slate-100 stroke-slate-300 outline-none hover:fill-slate-200'
                }
              />
            )
          })}
        </g>
      </svg>
    </div>
  )
}
