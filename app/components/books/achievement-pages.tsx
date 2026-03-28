import Image from 'next/image'
import { bangers } from '../../fonts'
import { cv } from '../../../lib/data/cv'

const B = bangers.className
const K = '#0D0D0D'
const Y = '#FFE033'
const R = '#E8001F'
const CR = '#FFF8E7'
const GOLD   = '#C8960C'
const BRONZE = '#A0522D'
const SILVER = '#607080'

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
const photoH = (src: string, alt: string, h: number, accent = K): React.ReactElement => (
  <div style={{
    position: 'relative', width: '100%', height: h, flexShrink: 0,
    border: `3px solid ${accent}`, boxShadow: `3px 3px 0 ${K}`, overflow: 'hidden',
  }}>
    <Image src={src} alt={alt} fill style={{ objectFit: 'cover' }} sizes="460px" />
  </div>
)
const bullet = (text: string, accent: string, i: number): React.ReactElement => (
  <div key={i} style={{
    fontSize: 10, lineHeight: 1.55, color: K,
    background: '#fff', border: `2px solid ${K}`,
    borderLeft: `5px solid ${accent}`,
    padding: '6px 10px',
  }}>
    {text}
  </div>
)

const [ggj, ayaz, loreal] = cv.achievements

export function getAchievementPages(): React.ReactElement[] {
  return [
    // ── PAGE 0: COVER ─────────────────────────────────────────────
    <div key="p0" style={{ width: '100%', height: '100%', position: 'relative', background: K, overflow: 'hidden' }}>
      <Image src="/cover3.png" alt="Achievements Cover" fill style={{ objectFit: 'cover' }} sizes="480px" priority />
    </div>,

    // ── PAGE 1: GLOBAL GAME JAM — 1st Place (left) ────────────────
    <div key="p1" style={base(true)}>
      <div style={ht} />
      <div className={B} style={cap('🏆  1ST PLACE', GOLD, '#fff')}>🏆  1ST PLACE</div>
      <div style={{ flex: 1, padding: '12px 14px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {photoH('/achievements/achievement1/TrickorAdmit_main_h.png', 'Trick or Admit', 200, GOLD)}
        <div style={{ borderLeft: `5px solid ${GOLD}`, paddingLeft: 8 }}>
          <div className={B} style={{ fontSize: 17, lineHeight: 1.1, letterSpacing: '0.05em', color: K }}>
            GLOBAL GAME JAM<br />GGCONVENTION 2026
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          <span className={B} style={pill(GOLD, '#fff')}>1ST / 60 TEAMS</span>
          <span className={B} style={pill('#333', '#fff')}>48H BUILD</span>
          <span className={B} style={pill(Y, K)}>JAN 2026</span>
        </div>
        <div style={{
          fontSize: 10, lineHeight: 1.55, color: K,
          background: '#fff', border: `2px solid ${K}`, borderLeft: `5px solid ${GOLD}`,
          padding: '6px 10px',
        }}>
          Led design of Trick or Admit — asymmetric psychological deduction game
          with evidence-driven dialogue. 1st locally among 60 teams.
        </div>
      </div>
      {pgNum(1)}
    </div>,

    // ── PAGE 2: GGJ gallery (right) ───────────────────────────────
    <div key="p2" style={base(false)}>
      <div style={ht} />
      <div className={B} style={cap('GLOBAL GAME JAM', GOLD, '#fff')}>GLOBAL GAME JAM</div>
      <div style={{ flex: 1, padding: '10px 14px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 7 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {['/achievements/achievement1/globalgamejam_h1.png', '/achievements/achievement1/globalgamejam_h2.png'].map((src, i) => (
            <div key={i} style={{
              position: 'relative', flex: 1, height: 115, flexShrink: 0,
              border: `3px solid ${GOLD}`, boxShadow: `2px 2px 0 ${K}`, overflow: 'hidden',
            }}>
              <Image src={src} alt={`GGJ ${i + 1}`} fill style={{ objectFit: 'cover' }} sizes="210px" />
            </div>
          ))}
        </div>

        {/* Vertical + bullets */}
        <div style={{ display: 'flex', gap: 8, flex: 1 }}>
          <div style={{
            position: 'relative', width: 100, flexShrink: 0, minHeight: 160,
            border: `3px solid ${GOLD}`, boxShadow: `3px 3px 0 ${K}`, overflow: 'hidden',
          }}>
            <Image src="/achievements/achievement1/globalgamejam_v1.jpeg" alt="GGJ v1" fill
              style={{ objectFit: 'cover' }} sizes="100px" />
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {ggj.bullets.map((b, i) => bullet(b, GOLD, i))}
          </div>
        </div>

        {/* Medal badge */}
        <div style={{
          background: GOLD, border: `2px solid ${K}`, padding: '8px 14px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <span className={B} style={{ color: '#fff', fontSize: 14, letterSpacing: '0.1em' }}>🏆 1ST PLACE</span>
          <span className={B} style={{ color: '#fff', fontSize: 12, opacity: 0.85 }}>60 TEAMS</span>
        </div>
      </div>
      {pgNum(2)}
    </div>,

    // ── PAGE 3: AYAZJAM — 3rd Place (left) ───────────────────────
    <div key="p3" style={base(true)}>
      <div style={ht} />
      <div className={B} style={cap('🥉  3RD PLACE', BRONZE, '#fff')}>🥉  3RD PLACE</div>
      <div style={{ flex: 1, padding: '12px 14px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {photoH('/achievements/achievement2/Tutsak_main_h.jpeg', 'TUTSAK', 200, BRONZE)}
        <div style={{ borderLeft: `5px solid ${BRONZE}`, paddingLeft: 8 }}>
          <div className={B} style={{ fontSize: 20, lineHeight: 1.1, letterSpacing: '0.05em', color: K }}>
            AYAZJAM 2025
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          <span className={B} style={pill(BRONZE, '#fff')}>3RD / 50 TEAMS</span>
          <span className={B} style={pill('#555', '#fff')}>DEC 2025</span>
          <span className={B} style={pill(Y, K)}>NARRATIVE PUZZLE</span>
        </div>
        <div style={{
          fontSize: 10, lineHeight: 1.55, color: K,
          background: '#fff', border: `2px solid ${K}`, borderLeft: `5px solid ${BRONZE}`,
          padding: '6px 10px',
        }}>
          TUTSAK — a courtroom narrative puzzle game. Designed core game
          and level mechanics focused on evidence manipulation and player choice.
        </div>
      </div>
      {pgNum(3)}
    </div>,

    // ── PAGE 4: AYAZJAM details (right) ───────────────────────────
    <div key="p4" style={base(false)}>
      <div style={ht} />
      <div className={B} style={cap('AYAZJAM 2025', BRONZE, '#fff')}>AYAZJAM 2025</div>
      <div style={{ flex: 1, padding: '10px 14px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 7 }}>

        {/* Two horizontal photos */}
        <div style={{ display: 'flex', gap: 6 }}>
          {['/achievements/achievement2/ayazjam_h1.JPG', '/achievements/achievement2/ayazjam_h2.JPG'].map((src, i) => (
            <div key={i} style={{
              position: 'relative', flex: 1, height: 110, flexShrink: 0,
              border: `3px solid ${BRONZE}`, boxShadow: `2px 2px 0 ${K}`, overflow: 'hidden',
            }}>
              <Image src={src} alt={`AyazJam ${i + 1}`} fill style={{ objectFit: 'cover' }} sizes="210px" />
            </div>
          ))}
        </div>

        {/* Vertical big photo */}
        <div style={{
          position: 'relative', width: '100%', height: 200, flexShrink: 0,
          border: `3px solid ${BRONZE}`, boxShadow: `3px 3px 0 ${K}`, overflow: 'hidden',
        }}>
          <Image src="/achievements/achievement2/ayazjam_v1.jpeg" alt="AyazJam" fill
            style={{ objectFit: 'cover', objectPosition: 'center top' }} sizes="460px" />
        </div>

        {ayaz.bullets.map((b, i) => bullet(b, BRONZE, i))}
      </div>
      {pgNum(4)}
    </div>,

    // ── PAGE 5: L'OREAL — 2nd Place (left) ───────────────────────
    <div key="p5" style={base(true)}>
      <div style={ht} />
      <div className={B} style={cap("🥈  2ND PLACE", SILVER, '#fff')}>🥈  2ND PLACE</div>
      <div style={{ flex: 1, padding: '12px 14px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {photoH('/achievements/achievement3/loreal_main_h.png', "L'Oréal", 200, SILVER)}
        <div style={{ borderLeft: `5px solid ${SILVER}`, paddingLeft: 8 }}>
          <div className={B} style={{ fontSize: 17, lineHeight: 1.1, letterSpacing: '0.04em', color: K }}>
            L'ORÉAL BRANDSTORM 2025
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          <span className={B} style={pill(SILVER, '#fff')}>2ND / 200 TEAMS</span>
          <span className={B} style={pill(R, '#fff')}>ISTANBUL FINALS</span>
          <span className={B} style={pill(Y, K)}>TOP 4 FINALIST</span>
        </div>
        <div style={{
          fontSize: 10, lineHeight: 1.55, color: K,
          background: '#fff', border: `2px solid ${K}`, borderLeft: `5px solid ${SILVER}`,
          padding: '6px 10px',
        }}>
          Developed an innovative VR-based beauty and care solution.
          Selected as one of the top 4 finalist teams in Istanbul finals.
        </div>
      </div>
      {pgNum(5)}
    </div>,

    // ── PAGE 6: L'OREAL gallery (right) ───────────────────────────
    <div key="p6" style={base(false)}>
      <div style={ht} />
      <div className={B} style={cap("L'ORÉAL BRANDSTORM", SILVER, '#fff')}>L'ORÉAL BRANDSTORM</div>
      <div style={{ flex: 1, padding: '10px 14px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
        {photoH('/achievements/achievement3/loreal1_h1.jpg', 'Loreal 1', 118, SILVER)}
        {photoH('/achievements/achievement3/loreal2_h2.jpg', 'Loreal 2', 118, SILVER)}
        {photoH('/achievements/achievement3/loreal3_h3.jpg', 'Loreal 3', 118, SILVER)}
        {loreal.bullets.map((b, i) => bullet(b, SILVER, i))}
      </div>
      {pgNum(6)}
    </div>,

    // ── PAGE 7: SUMMARY BACK PAGE ─────────────────────────────────
    <div key="p7" style={{ width: '100%', height: '100%', background: K, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle,rgba(200,150,12,0.08) 1.5px,transparent 1.5px)',
        backgroundSize: '12px 12px',
      }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, gap: 16, zIndex: 1 }}>
        <div className={B} style={{ color: GOLD, fontSize: 13, letterSpacing: '0.4em' }}>★ ★ ★</div>
        <div className={B} style={{ color: '#fff', fontSize: 22, letterSpacing: '0.08em', textAlign: 'center', lineHeight: 1.2 }}>
          ACHIEVEMENTS<br />UNLOCKED
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
          {[
            { n: '🏆 1ST', label: 'GGJ 2026 — 60 TEAMS',    color: GOLD },
            { n: '🥉 3RD', label: 'AYAZJAM 2025 — 50 TEAMS', color: BRONZE },
            { n: '🥈 2ND', label: "L'OREAL 2025 — 200 TEAMS", color: SILVER },
          ].map(({ n, label, color }) => (
            <div key={label} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: 'rgba(255,255,255,0.05)', border: `2px solid ${color}`,
              padding: '10px 14px',
            }}>
              <span className={B} style={{ color, fontSize: 18, flexShrink: 0 }}>{n}</span>
              <span className={B} style={{ color: '#fff', fontSize: 11, letterSpacing: '0.1em' }}>{label}</span>
            </div>
          ))}
        </div>
        <div className={B} style={{ color: GOLD, fontSize: 11, letterSpacing: '0.3em', marginTop: 8 }}>TIGERONE STUDIOS</div>
      </div>
    </div>,
  ]
}
