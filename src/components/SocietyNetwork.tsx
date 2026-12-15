import type { CSSProperties } from 'react'
import { delay } from '../lib/utils'

/**
 * Collection societies (left and right) feed royalties into the Monetunes hub.
 * Pure SVG + CSS keyframes: each rail carries a "comet" whose tapered tail is
 * a stack of dashes, and a ring ripples off the hub as each comet lands.
 */

type Society = {
  id: string
  name: string
  x: number
  y: number
  /** Rail from the hub's edge out to the society's ring. */
  rail: string
  /** Seconds per pulse and start offset, varied so rails never sync up. */
  dur: number
  offset: number
  logo?: { src: string; size: number }
}

const SOCIETIES: Society[] = [
  { id: 'prs', name: 'PRS for Music', x: 410, y: 200, rail: 'M550 276.5 L459.1 226.8', dur: 2.25, offset: 0, logo: { src: '/societies/prs.png', size: 38 } },
  { id: 'gema', name: 'GEMA', x: 410, y: 318, rail: 'M550 318 L466 318', dur: 2.78, offset: 0.91, logo: { src: '/societies/gema.png', size: 37 } },
  { id: 'sacem', name: 'SACEM', x: 410, y: 436, rail: 'M550 359.5 L459.1 409.2', dur: 1.96, offset: 1.61, logo: { src: '/societies/sacem.png', size: 50 } },
  { id: 'ascap', name: 'ASCAP', x: 842, y: 200, rail: 'M702 276.5 L792.9 226.8', dur: 2.58, offset: 0.39, logo: { src: '/societies/ascap.png', size: 56 } },
  { id: 'jasrac', name: 'JASRAC', x: 842, y: 318, rail: 'M702 318 L786 318', dur: 2.15, offset: 2.09, logo: { src: '/societies/jasrac.png', size: 56 } },
  { id: 'more', name: '200+ more', x: 842, y: 436, rail: 'M702 359.5 L792.9 409.2', dur: 3.07, offset: 1.23 },
]

/** Layers of one comet: short + thick at the head, long + thin at the tail. */
const COMET_LAYERS = Array.from({ length: 10 }, (_, i) => ({
  dash: Math.round(30 + (310 * i) / 9),
  width: Number((2.6 - (1.2 * i) / 9).toFixed(2)),
}))

const HUB = { x: 626, y: 318, size: 132 }
const RED = '#D81A37'

const flowTiming = (s: Society) =>
  ({ '--flow-dur': `${s.dur}s`, '--flow-delay': `${s.offset}s` }) as CSSProperties

const label = `Monetunes collecting royalties from ${SOCIETIES.filter((s) => s.logo)
  .map((s) => s.name)
  .join(', ')} and 200+ collection societies worldwide`

export function SocietyNetwork() {
  return (
    <svg viewBox="360 150 532 336" fill="none" role="img" aria-label={label} className="block h-auto w-full overflow-visible">
      <defs>
        <linearGradient id="mt-rail" gradientUnits="userSpaceOnUse" x1="459" y1="0" x2="787" y2="0">
          <stop offset="0" stopColor="#F9F9F9" stopOpacity="0.14" />
          <stop offset="0.5" stopColor="#F9F9F9" stopOpacity="0.34" />
          <stop offset="1" stopColor="#F9F9F9" stopOpacity="0.14" />
        </linearGradient>
        <radialGradient id="mt-hub-glow">
          <stop offset="0" stopColor={RED} stopOpacity="0.32" />
          <stop offset="1" stopColor={RED} stopOpacity="0" />
        </radialGradient>
        {/* Recolours the red mark to white. More reliable than CSS filter on SVG <image> in Safari. */}
        <filter id="mt-white" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0" />
        </filter>
      </defs>

      {/* Soft breathing glow behind the hub */}
      <g className="anim-pop" style={delay(250)}>
        <circle className="hub-glow" cx={HUB.x} cy={HUB.y} r="170" fill="url(#mt-hub-glow)" />
      </g>

      {/* Rails draw outwards from the hub once the nodes are in place */}
      <g stroke="url(#mt-rail)" strokeWidth="1.5" strokeLinecap="round">
        {SOCIETIES.map((s, i) => (
          <path key={s.id} d={s.rail} pathLength={1} className="anim-draw" style={delay(800 + i * 70)} />
        ))}
      </g>

      {/* Comets: society → hub */}
      <g stroke={RED} strokeLinecap="butt" aria-hidden="true">
        {SOCIETIES.map((s) => (
          <g key={s.id} className="flow-comet" style={flowTiming(s)}>
            {COMET_LAYERS.map((layer) => (
              <path
                key={layer.dash}
                d={s.rail}
                pathLength={1000}
                strokeDasharray={`${layer.dash} 2000`}
                strokeWidth={layer.width}
                strokeOpacity={0.2}
              />
            ))}
          </g>
        ))}
      </g>

      {/* Landing ripples on the hub */}
      <g aria-hidden="true">
        {SOCIETIES.map((s) => (
          <rect
            key={s.id}
            className="flow-land"
            style={flowTiming(s)}
            x={HUB.x - HUB.size / 2}
            y={HUB.y - HUB.size / 2}
            width={HUB.size}
            height={HUB.size}
            rx="12"
            stroke={RED}
            strokeWidth="1.5"
          />
        ))}
      </g>

      {/* Society nodes */}
      {SOCIETIES.map((s, i) => (
        <g key={s.id} transform={`translate(${s.x} ${s.y})`}>
          <g className="anim-pop" style={delay(450 + i * 80)}>
            <circle
              className="flow-depart"
              style={flowTiming(s)}
              r="48"
              fill="#F9F9F9"
              fillOpacity="0.04"
              stroke="rgb(249 249 249 / 0.18)"
            />
            {s.logo ? (
              <image
                href={s.logo.src}
                x={-s.logo.size / 2}
                y={-s.logo.size / 2}
                width={s.logo.size}
                height={s.logo.size}
                preserveAspectRatio="xMidYMid meet"
              />
            ) : (
              <text
                textAnchor="middle"
                dominantBaseline="central"
                fill={RED}
                fontSize="23"
                fontWeight="700"
                letterSpacing="-0.5"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                200+
              </text>
            )}
          </g>
        </g>
      ))}

      {/* Monetunes hub */}
      <g transform={`translate(${HUB.x} ${HUB.y})`}>
        <g className="anim-pop" style={delay(300)}>
          <rect x={-HUB.size / 2} y={-HUB.size / 2} width={HUB.size} height={HUB.size} rx="12" fill={RED} />
          <image href="/brand/monetunes-mark-512.png" x="-33" y="-33" width="66" height="66" filter="url(#mt-white)" />
        </g>
      </g>
    </svg>
  )
}
