import Image from 'next/image'
import { bangers } from '../../fonts'
import { cv } from '../../../lib/data/cv'

const B = bangers.className
const K = '#0D0D0D'
const Y = '#FFE033'
const R = '#E8001F'
const BL = '#1A5FD4'
const CR = '#FFF8E7'

// Per-game accent colours
const TUTS = R          // Courtroom red
const TOA  = '#FF8C00'  // Halloween orange
const MAG  = BL         // Magnetic blue
const ILUN = '#C9A84C'  // Mystical gold

const ht: React.CSSProperties = {
  position: 'absolute', inset: 0, pointerEvents: 'none',
  backgroundImage: 'radial-gradient(circle,rgba(0,0,0,0.09) 1.5px,transparent 1.5px)',
  backgroundSize: '10px 10px',
}
const base = (right = true): React.CSSProperties => ({
  width: '100%', height: '100%', background: CR,
  borderRight: right ? `2px solid ${K}` : 'none',
  display: 'flex', flexDirection: 'column',
  position: 'relative', overflow: 'hidden',
})
const cap = (txt: string, bg = Y, color = K): React.CSSProperties => ({
  background: bg, color, borderBottom: `3px solid ${K}`,
  padding: '7px 14px', flexShrink: 0, fontSize: 19, letterSpacing: '0.08em',
})
const pill = (bg: string, color = K): React.CSSProperties => ({
  display: 'inline-flex', alignItems: 'center',
  background: bg, color, border: `2px solid ${K}`,
  padding: '3px 10px', fontSize: 10, letterSpacing: '0.1em',
  marginRight: 4, marginBottom: 4,
})
const pgNum = (n: number): React.ReactElement => (
  <div className={B} style={{
    position: 'absolute', bottom: 8, right: 10, zIndex: 2,
    background: K, color: '#fff', fontSize: 11, letterSpacing: '0.1em', padding: '2px 7px',
  }}>{n}</div>
)
const photoH = (src: string, alt: string, h: number, accent?: string): React.ReactElement => (
  <div style={{
    position: 'relative', width: '100%', height: h, flexShrink: 0,
    border: `3px solid ${accent ?? K}`, boxShadow: `3px 3px 0 ${K}`, overflow: 'hidden',
  }}>
    <Image src={src} alt={alt} fill style={{ objectFit: 'cover' }} sizes="460px" />
  </div>
)
const infoBox = (accent: string): React.CSSProperties => ({
  background: '#fff', border: `2px solid ${K}`, borderLeft: `5px solid ${accent}`,
  padding: '6px 10px', fontSize: 10, lineHeight: 1.55, color: K,
})
const linkBtn = (accent: string, textColor = '#fff'): React.CSSProperties => ({
  ...pill(accent, textColor), textDecoration: 'none',
  display: 'inline-flex', alignItems: 'center',
})

const [tutsak, toa, magtwin, ilunia] = cv.gameProjects

export function getProjectPages(): React.ReactElement[] {
  return [
    // ── PAGE 0: COVER ─────────────────────────────────────────────
    <div key="p0" style={{ width: '100%', height: '100%', position: 'relative', background: K, overflow: 'hidden' }}>
      <Image src="/cover2.png" alt="Projects Cover" fill style={{ objectFit: 'cover' }} sizes="480px" priority />
    </div>,

    // ── PAGE 1: TUTSAK main (left) ────────────────────────────────
    <div key="p1" style={base(true)}>
      <div style={ht} />
      <div className={B} style={cap('GAME #1', TUTS, '#fff')}>GAME #1</div>
      <div style={{ flex: 1, padding: '12px 14px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {photoH('/projects/game1/Tutsak_main_h.jpeg', 'TUTSAK', 210, TUTS)}
        <div style={{ borderLeft: `5px solid ${TUTS}`, paddingLeft: 8 }}>
          <div className={B} style={{ fontSize: 26, lineHeight: 1, letterSpacing: '0.06em', color: K }}>TUTSAK</div>
          <div style={{ fontSize: 10, color: '#555', letterSpacing: '0.05em' }}>{tutsak.subtitle}</div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          <span className={B} style={pill('#CD7F32', '#fff')}>🥉 AYAZJAM 2025</span>
          <span className={B} style={pill('#555', '#fff')}>50 TEAMS</span>
          <span className={B} style={pill(Y, K)}>NARRATIVE PUZZLE</span>
        </div>
        <div style={infoBox(TUTS)}>
          A courtroom puzzle game where you manipulate evidence to change the verdict.
          Investigation, player choices, and how information shapes the final outcome.
        </div>
      </div>
      {pgNum(1)}
    </div>,

    // ── PAGE 2: TUTSAK screenshots (right) ────────────────────────
    <div key="p2" style={base(false)}>
      <div style={ht} />
      <div className={B} style={cap('TUTSAK', TUTS, '#fff')}>TUTSAK</div>
      <div style={{ flex: 1, padding: '10px 14px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {['/projects/game1/tutsak-h1.jpg', '/projects/game1/tutsak-h2.jpg'].map((src, i) => (
            <div key={i} style={{
              position: 'relative', flex: 1, height: 120, flexShrink: 0,
              border: `3px solid ${K}`, boxShadow: `2px 2px 0 ${K}`, overflow: 'hidden',
            }}>
              <Image src={src} alt={`Tutsak ${i + 1}`} fill style={{ objectFit: 'cover' }} sizes="210px" />
            </div>
          ))}
        </div>
        {photoH('/projects/game1/tutsak-h3.jpg', 'Tutsak 3', 140, TUTS)}
        <div style={infoBox(TUTS)}>
          Photos, audio recordings, and written statements can be edited or rearranged —
          small changes in evidence lead to very different story outcomes.
        </div>
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
          {tutsak.links.map(l => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
              className={B} style={linkBtn(TUTS)}>
              {l.label}
            </a>
          ))}
        </div>
      </div>
      {pgNum(2)}
    </div>,

    // ── PAGE 3: TRICK OR ADMIT main (left) ────────────────────────
    <div key="p3" style={base(true)}>
      <div style={ht} />
      <div className={B} style={cap('GAME #2', TOA, '#fff')}>GAME #2</div>
      <div style={{ flex: 1, padding: '12px 14px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {photoH('/projects/game2/TrickorAdmit_main_h.png', 'Trick or Admit', 210, TOA)}
        <div style={{ borderLeft: `5px solid ${TOA}`, paddingLeft: 8 }}>
          <div className={B} style={{ fontSize: 20, lineHeight: 1.1, letterSpacing: '0.05em', color: K }}>
            TRICK OR ADMIT
          </div>
          <div style={{ fontSize: 10, color: '#555', letterSpacing: '0.05em' }}>{toa.subtitle}</div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          <span className={B} style={pill('#FFD700', K)}>🏆 GGJ 2026 — 1ST</span>
          <span className={B} style={pill('#555', '#fff')}>60 TEAMS</span>
          <span className={B} style={pill('#555', '#fff')}>48H BUILD</span>
          <span className={B} style={pill(TUTS, '#fff')}>DEDUCTION</span>
        </div>
        <div style={infoBox(TOA)}>
          A Halloween deduction game where you play as a party security guard —
          decide who's a real guest and who's suspicious.
        </div>
      </div>
      {pgNum(3)}
    </div>,

    // ── PAGE 4: TRICK OR ADMIT screenshots (right) ────────────────
    <div key="p4" style={base(false)}>
      <div style={ht} />
      <div className={B} style={cap('TRICK OR ADMIT', TOA, '#fff')}>TRICK OR ADMIT</div>
      <div style={{ flex: 1, padding: '10px 14px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {['/projects/game2/trickoradmit-h1.jpg', '/projects/game2/trickoradmit-h2.jpg'].map((src, i) => (
            <div key={i} style={{
              position: 'relative', flex: 1, height: 115, flexShrink: 0,
              border: `3px solid ${K}`, boxShadow: `2px 2px 0 ${K}`, overflow: 'hidden',
            }}>
              <Image src={src} alt={`TOA ${i + 1}`} fill style={{ objectFit: 'cover' }} sizes="210px" />
            </div>
          ))}
        </div>
        {photoH('/projects/game2/trickoradmit-h3.jpg', 'TOA 3', 140, TOA)}
        <div style={infoBox(TOA)}>
          Observe answers, behavior, and contradictions — every wrong call creates chaos.
          Asymmetric psychological deduction built on evidence-driven dialogue.
        </div>
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
          {toa.links.map(l => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
              className={B} style={linkBtn(TOA)}>
              {l.label}
            </a>
          ))}
        </div>
      </div>
      {pgNum(4)}
    </div>,

    // ── PAGE 5: MAGTWIN (left) ────────────────────────────────────
    <div key="p5" style={base(true)}>
      <div style={ht} />
      <div className={B} style={cap('GAME #3', MAG, '#fff')}>GAME #3</div>
      <div style={{ flex: 1, padding: '12px 14px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 7 }}>
        {photoH('/projects/game3/magtwin_main_h.png', 'MAGTWIN', 145, MAG)}
        <div style={{ borderLeft: `5px solid ${MAG}`, paddingLeft: 8 }}>
          <div className={B} style={{ fontSize: 24, lineHeight: 1, letterSpacing: '0.06em', color: K }}>MAGTWIN</div>
          <div style={{ fontSize: 10, color: '#555', letterSpacing: '0.05em' }}>{magtwin.subtitle}</div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          <span className={B} style={pill(MAG, '#fff')}>CO-OP</span>
          <span className={B} style={pill(Y, K)}>PUZZLE</span>
          <span className={B} style={pill('#555', '#fff')}>2-PLAYER PC</span>
        </div>
        {/* Two screenshots side by side */}
        <div style={{ display: 'flex', gap: 5 }}>
          {['/projects/game3/magtwin-h1.png', '/projects/game3/magtwin-h2.png'].map((src, i) => (
            <div key={i} style={{
              position: 'relative', flex: 1, height: 105, flexShrink: 0,
              border: `3px solid ${K}`, boxShadow: `2px 2px 0 ${K}`, overflow: 'hidden',
            }}>
              <Image src={src} alt={`MagTwin ${i + 1}`} fill style={{ objectFit: 'cover' }} sizes="210px" />
            </div>
          ))}
        </div>
        <div style={infoBox(MAG)}>
          Two players with opposite magnetic forces — attraction and repulsion
          solve puzzles requiring communication and perfect timing.
        </div>
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
          {magtwin.links.map(l => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
              className={B} style={linkBtn(MAG)}>
              {l.label}
            </a>
          ))}
        </div>
      </div>
      {pgNum(5)}
    </div>,

    // ── PAGE 6: ILUNIA (right) ────────────────────────────────────
    <div key="p6" style={{ ...base(false), background: '#0C1A0C' }}>
      <div className={B} style={cap('GAME #4', '#1A3D1A', ILUN)}>GAME #4</div>
      <div style={{ flex: 1, padding: '12px 14px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 7 }}>

        {/* Main image */}
        <div style={{
          position: 'relative', width: '100%', height: 140, flexShrink: 0,
          border: `3px solid ${ILUN}`, boxShadow: `3px 3px 0 ${ILUN}`, overflow: 'hidden',
        }}>
          <Image src="/projects/game4/Ilunia_main_h.png" alt="ILUNIA" fill style={{ objectFit: 'cover' }} sizes="460px" />
        </div>

        <div style={{ borderLeft: `5px solid ${ILUN}`, paddingLeft: 8 }}>
          <div className={B} style={{ fontSize: 22, letterSpacing: '0.08em', color: ILUN, lineHeight: 1 }}>
            PROJECT ILUNIA
          </div>
          <div style={{ fontSize: 10, color: '#8ab08a', letterSpacing: '0.05em' }}>{ilunia.subtitle}</div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {['PSYCHOLOGICAL', 'CO-OP', '2-PLAYER', 'PC'].map(t => (
            <span key={t} className={B} style={{
              background: 'transparent', color: ILUN,
              border: `2px solid ${ILUN}`, padding: '3px 8px', fontSize: 10, letterSpacing: '0.1em',
            }}>{t}</span>
          ))}
        </div>

        {/* Vertical photo row */}
        <div style={{ display: 'flex', gap: 5 }}>
          {['/projects/game4/ilunia-v1.jpeg', '/projects/game4/ilunia-v2.jpeg', '/projects/game4/ilunia-v3.jpeg'].map((src, i) => (
            <div key={i} style={{
              position: 'relative', flex: 1, height: 115, flexShrink: 0,
              border: `2px solid ${ILUN}`, overflow: 'hidden',
            }}>
              <Image src={src} alt={`Ilunia ${i}`} fill style={{ objectFit: 'cover' }} sizes="140px" />
            </div>
          ))}
        </div>

        <div style={{
          fontSize: 10, lineHeight: 1.55, color: '#8ab08a',
          background: 'rgba(0,0,0,0.35)', border: `1.5px solid ${ILUN}`,
          padding: '6px 10px',
        }}>
          Two players see the world differently — communication becomes
          the core mechanic. Symbols, mystery, shared perception.
        </div>

        {ilunia.links.map(l => (
          <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
            className={B}
            style={{ color: ILUN, fontSize: 11, letterSpacing: '0.15em', textDecoration: 'none' }}>
            ➤ {l.label}
          </a>
        ))}
      </div>
      {pgNum(6)}
    </div>,

    // ── PAGE 7: BACK COVER ────────────────────────────────────────
    <div key="p7" style={{ width: '100%', height: '100%', position: 'relative', background: K, overflow: 'hidden' }}>
      <Image src="/cover2-back.jpeg" alt="Back Cover" fill style={{ objectFit: 'cover' }} sizes="480px" />
    </div>,
  ]
}
