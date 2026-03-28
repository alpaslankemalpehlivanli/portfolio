'use client'

import Link from 'next/link'
import { bangers } from './fonts'

const B = bangers.className   // shorthand

const Y = '#FFE033'   // yellow
const R = '#E8001F'   // red
const BL = '#1A5FD4'  // blue
const K = '#0D0D0D'   // black
const CR = '#FFF8E7'  // cream

const halftone: React.CSSProperties = {
  position: 'absolute', inset: 0, pointerEvents: 'none',
  backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.13) 1.5px, transparent 1.5px)',
  backgroundSize: '11px 11px',
}

const sunburst: React.CSSProperties = {
  position: 'absolute', inset: 0, pointerEvents: 'none',
  backgroundImage: `repeating-conic-gradient(
    from 0deg at 50% 50%,
    rgba(255,224,51,0.07) 0deg 4deg,
    transparent 4deg 8deg
  )`,
}

export default function Home() {
  return (
    <div
      className="min-h-screen p-3 flex flex-col"
      style={{ background: CR }}
    >
      {/* Outer comic page border */}
      <div
        className="flex-1 flex flex-col overflow-hidden"
        style={{ border: `5px solid ${K}` }}
      >

        {/* ── TOP BANNER PANEL ── */}
        <div
          className="flex items-center justify-between px-5 py-2 shrink-0"
          style={{ background: Y, borderBottom: `4px solid ${K}` }}
        >
          <span className={`${B} text-sm tracking-[0.35em]`} style={{ color: K }}>
            ★ &nbsp; TIGERONE STUDIOS PRESENTS &nbsp; ★
          </span>
          <span
            className={`${B} text-xs tracking-widest px-3 py-1`}
            style={{ background: K, color: Y }}
          >
            ISSUE #001
          </span>
        </div>

        {/* ── MIDDLE: two panels ── */}
        <div className="flex flex-1 min-h-0">

          {/* LEFT — dark name panel */}
          <div
            className="relative flex flex-col justify-center p-10 overflow-hidden"
            style={{ flex: 3, background: K, borderRight: `4px solid ${K}` }}
          >
            <div style={sunburst} />
            <div style={{
              ...halftone,
              backgroundImage: 'radial-gradient(circle, rgba(255,224,51,0.07) 1.5px, transparent 1.5px)',
              backgroundSize: '14px 14px',
            }} />

            {/* Decorative corner lines */}
            {['top-0 left-0 border-t-2 border-l-2', 'top-0 right-0 border-t-2 border-r-2',
              'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'
            ].map((c, i) => (
              <span key={i} className={`absolute w-6 h-6 ${c}`}
                style={{ borderColor: `rgba(255,224,51,0.3)` }} />
            ))}

            <h1 className={`${B} relative z-10 leading-none`}>
              <span
                className="block"
                style={{
                  fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                  letterSpacing: '0.1em',
                  color: 'rgba(255,255,255,0.55)',
                }}
              >
                ALPASLAN KEMAL
              </span>
              <span
                className="block"
                style={{
                  fontSize: 'clamp(3.5rem, 9vw, 8rem)',
                  letterSpacing: '0.04em',
                  color: Y,
                  WebkitTextStroke: `2px ${K}`,
                  textShadow: `5px 5px 0 ${K}`,
                  lineHeight: 0.92,
                }}
              >
                PEHLİVANLI
              </span>
            </h1>
          </div>

          {/* RIGHT — info panel */}
          <div
            className="relative flex flex-col justify-around p-7 overflow-hidden"
            style={{ flex: 2, background: CR }}
          >
            <div style={halftone} />

            {/* Game Designer badge */}
            <div
              className={`${B} relative z-10 px-4 py-3`}
              style={{
                background: R, color: '#fff',
                border: `3px solid ${K}`,
                boxShadow: `4px 4px 0 ${K}`,
                transform: 'rotate(-1.5deg)',
              }}
            >
              <span className="block text-3xl tracking-widest">GAME DESIGNER</span>
              <span className="block text-sm tracking-widest opacity-80 mt-0.5">
                CO-FOUNDER @ TIGERONE STUDIOS
              </span>
            </div>

            {/* Stat boxes */}
            <div className="relative z-10 flex flex-col gap-2">
              {[
                { label: '6  GAME PROTOTYPES', color: Y },
                { label: '🏆  GAME JAM WINNER', color: BL },
                { label: 'METU  INDUSTRIAL ENG.', color: K },
              ].map(({ label, color }) => (
                <div
                  key={label}
                  className={`${B} text-sm tracking-widest px-3 py-2`}
                  style={{
                    background: color,
                    color: color === K ? '#fff' : K,
                    border: `2px solid ${K}`,
                    boxShadow: `3px 3px 0 ${K}`,
                  }}
                >
                  {label}
                </div>
              ))}
            </div>

            {/* Speech bubble hint */}
            <div className="relative z-10">
              <div
                className={`${B} text-xs tracking-widest px-4 py-2 relative`}
                style={{
                  background: '#fff',
                  border: `2px solid ${K}`,
                  borderRadius: '6px',
                  boxShadow: `3px 3px 0 ${K}`,
                }}
              >
                Click a book to explore my work!
                {/* tail */}
                <span
                  className="absolute -bottom-3 left-6"
                  style={{
                    width: 0, height: 0,
                    borderLeft: '6px solid transparent',
                    borderRight: '6px solid transparent',
                    borderTop: `10px solid ${K}`,
                    display: 'block',
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ── BOTTOM CTA PANEL ── */}
        <div
          className="shrink-0 flex items-center justify-center gap-6 py-5"
          style={{ background: K, borderTop: `4px solid ${K}` }}
        >
          <Link
            href="/library"
            className={`${B} inline-flex items-center gap-3 text-2xl tracking-widest px-10 py-4 transition-transform hover:-translate-y-1 active:translate-y-0`}
            style={{
              background: Y, color: K,
              border: `4px solid ${K}`,
              boxShadow: `6px 6px 0 ${Y}66`,
            }}
          >
            <span>➤</span>
            <span>ENTER THE LIBRARY!</span>
          </Link>
        </div>

      </div>
    </div>
  )
}
