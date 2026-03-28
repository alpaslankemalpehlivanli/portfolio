import Image from 'next/image'
import { bangers } from '../../fonts'
import { cv } from '../../../lib/data/cv'

const B = bangers.className
const K = '#0D0D0D'
const Y = '#FFE033'
const R = '#E8001F'
const BL = '#1A5FD4'
const CR = '#FFF8E7'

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
  padding: '3px 10px', fontSize: 11, letterSpacing: '0.1em',
  marginRight: 4, marginBottom: 4,
})
const pgNum = (n: number): React.ReactElement => (
  <div className={B} style={{
    position: 'absolute', bottom: 8, right: 10, zIndex: 2,
    background: K, color: '#fff', fontSize: 11, letterSpacing: '0.1em', padding: '2px 7px',
  }}>{n}</div>
)
const box = (accent: string): React.CSSProperties => ({
  background: '#fff', border: `2px solid ${K}`,
  borderLeft: `5px solid ${accent}`,
  padding: '7px 10px', fontSize: 10, lineHeight: 1.6, color: K,
})

export function getProfilePages(): React.ReactElement[] {
  const exp = cv.workExperience[0]
  const edu = cv.education

  return [
    // ── PAGE 0: COVER ─────────────────────────────────────────────
    <div key="p0" style={{ width: '100%', height: '100%', position: 'relative', background: K, overflow: 'hidden' }}>
      <Image src="/cover1.png" alt="Profile Cover" fill style={{ objectFit: 'cover' }} sizes="480px" priority />
    </div>,

    // ── PAGE 1: ABOUT ME (left) ───────────────────────────────────
    <div key="p1" style={base(true)}>
      <div style={ht} />
      <div className={B} style={cap('ABOUT ME', Y, K)}>ABOUT ME</div>
      <div style={{ flex: 1, padding: '12px 14px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>

        {/* Photo + Name side by side */}
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{
            position: 'relative', width: 138, height: 182, flexShrink: 0,
            border: `3px solid ${K}`, boxShadow: `4px 4px 0 ${K}`, overflow: 'hidden',
          }}>
            <Image src="/profile/profile_v.png" alt="Alpaslan" fill
              style={{ objectFit: 'cover', objectPosition: 'center top' }} sizes="138px" />
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 5 }}>
            <div className={B} style={{
              fontSize: 21, lineHeight: 1.0, color: K, letterSpacing: '0.02em',
              borderLeft: `5px solid ${Y}`, paddingLeft: 8,
            }}>
              ALPASLAN<br />KEMAL<br />PEHLİVANLI
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3, paddingLeft: 8 }}>
              <span className={B} style={{ ...pill(R, '#fff'), fontSize: 10 }}>GAME DESIGNER</span>
              <span className={B} style={{ ...pill(BL, '#fff'), fontSize: 10 }}>CO-FOUNDER</span>
              <span className={B} style={{ ...pill(Y, K), fontSize: 10 }}>TIGERONE STUDIOS</span>
            </div>
            <div className={B} style={{ fontSize: 10, color: '#555', letterSpacing: '0.1em', paddingLeft: 8 }}>
              📍 {cv.contact.location}
            </div>
          </div>
        </div>

        {/* Bio */}
        <div style={box(Y)}>
          Game Designer &amp; Co-Founder with 6 shipped prototypes in 6 months.
          Mechanic-first systems, strong core loops, and fast onboarding.
          METU Industrial Engineering — 3rd year.
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 6 }}>
          {[['6', 'PROTOS'], ['6', 'MONTHS'], ['3', 'PODIUMS']].map(([n, label]) => (
            <div key={label} style={{
              flex: 1, background: K, padding: '10px 4px', textAlign: 'center',
              border: `2px solid ${K}`,
            }}>
              <div className={B} style={{ color: Y, fontSize: 28, lineHeight: 1 }}>{n}</div>
              <div className={B} style={{ color: '#fff', fontSize: 9, letterSpacing: '0.08em' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
      {pgNum(1)}
    </div>,

    // ── PAGE 2: SKILLS (right) ────────────────────────────────────
    <div key="p2" style={base(false)}>
      <div style={ht} />
      <div className={B} style={cap('SKILLS & TOOLS', BL, '#fff')}>SKILLS &amp; TOOLS</div>
      <div style={{ flex: 1, padding: '12px 14px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 5 }}>

        {cv.skills.professional.map((s) => (
          <div key={s.label} style={{
            display: 'flex', alignItems: 'stretch',
            background: '#fff', border: `2px solid ${K}`,
            boxShadow: `2px 2px 0 ${K}`, overflow: 'hidden',
          }}>
            <div style={{ width: 8, flexShrink: 0, background: `#${s.color}` }} />
            <div style={{ flex: 1, padding: '7px 10px', display: 'flex', alignItems: 'center' }}>
              <span className={B} style={{ fontSize: 14, letterSpacing: '0.07em', color: K }}>
                {s.label.toUpperCase()}
              </span>
            </div>
          </div>
        ))}

        {/* Languages */}
        <div style={{ marginTop: 6 }}>
          <div className={B} style={{
            background: K, color: Y, padding: '5px 10px',
            fontSize: 13, letterSpacing: '0.15em', marginBottom: 6,
          }}>LANGUAGES</div>
          <div style={{ display: 'flex', gap: 6 }}>
            {cv.skills.languages.map((l) => (
              <div key={l.name} style={{
                flex: 1, background: `#${l.color}`, color: '#fff',
                border: `2px solid ${K}`, padding: '8px 8px', textAlign: 'center',
                boxShadow: `2px 2px 0 ${K}`,
              }}>
                <div className={B} style={{ fontSize: 13, letterSpacing: '0.05em' }}>{l.name.toUpperCase()}</div>
                <div style={{ fontSize: 10, opacity: 0.9, marginTop: 2 }}>{l.level}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {pgNum(2)}
    </div>,

    // ── PAGE 3: EXPERIENCE (left) ─────────────────────────────────
    <div key="p3" style={base(true)}>
      <div style={ht} />
      <div className={B} style={cap('EXPERIENCE', R, '#fff')}>EXPERIENCE</div>
      <div style={{ flex: 1, padding: '12px 14px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>

        {/* T1 Logo */}
        <div style={{
          position: 'relative', width: '100%', height: 64, flexShrink: 0,
          border: `3px solid ${K}`, boxShadow: `3px 3px 0 ${K}`, overflow: 'hidden', background: '#fff',
        }}>
          <Image src="/profile/T1_logo_h.png" alt="TigerOne" fill
            style={{ objectFit: 'contain', objectPosition: 'left center' }} sizes="440px" />
        </div>

        {/* Company + Role */}
        <div>
          <div className={B} style={{ fontSize: 18, color: K, letterSpacing: '0.04em', marginBottom: 5 }}>
            {exp.company.toUpperCase()}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            <span className={B} style={pill(R, '#fff')}>{exp.role.toUpperCase()}</span>
            <span className={B} style={pill(Y, K)}>{exp.period.start} – {exp.period.end}</span>
            <span className={B} style={pill('#eee', K)}>{exp.location.toUpperCase()}</span>
          </div>
        </div>

        {/* Bullets */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {exp.bullets.slice(0, 3).map((b, i) => (
            <div key={i} style={box(R)}>{b}</div>
          ))}
        </div>
      </div>
      {pgNum(3)}
    </div>,

    // ── PAGE 4: EXPERIENCE CONT. (right) ─────────────────────────
    <div key="p4" style={base(false)}>
      <div style={ht} />
      <div className={B} style={cap('EXPERIENCE / CONT.', R, '#fff')}>EXPERIENCE / CONT.</div>
      <div style={{ flex: 1, padding: '12px 14px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>

        <div style={box(R)}>{exp.bullets[3]}</div>

        {/* Speech bubble */}
        <div style={{
          background: Y, border: `2.5px solid ${K}`,
          borderRadius: 4, padding: '12px 14px', boxShadow: `4px 4px 0 ${K}`,
          position: 'relative',
        }}>
          <div className={B} style={{ fontSize: 16, letterSpacing: '0.05em', color: K, lineHeight: 1.2 }}>
            6 PLAYABLE PROTOTYPES<br />IN 6 MONTHS!
          </div>
          <div style={{
            position: 'absolute', bottom: -11, left: 22, width: 0, height: 0,
            borderLeft: '9px solid transparent', borderRight: '9px solid transparent',
            borderTop: `11px solid ${K}`,
          }} />
        </div>

        {/* Stat boxes */}
        <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
          {[['4', 'PC\nPROTOS'], ['2', 'MOBILE\nPROTOS'], ['6', 'MONTHS']].map(([n, label]) => (
            <div key={label} style={{
              flex: 1, background: K, border: `2px solid ${K}`,
              padding: '12px 6px', textAlign: 'center',
            }}>
              <div className={B} style={{ color: Y, fontSize: 30, lineHeight: 1 }}>{n}</div>
              <div className={B} style={{ color: '#fff', fontSize: 9, letterSpacing: '0.08em', whiteSpace: 'pre-line', lineHeight: 1.2 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Watermark */}
        <div style={{ flex: 1 }} />
        <div className={B} style={{
          fontSize: 11, color: K, opacity: 0.06, letterSpacing: '0.15em',
          lineHeight: 1.8, wordBreak: 'break-all', userSelect: 'none',
        }}>
          DESIGN BUILD SHIP DESIGN BUILD SHIP DESIGN BUILD SHIP DESIGN BUILD SHIP DESIGN BUILD SHIP
        </div>
      </div>
      {pgNum(4)}
    </div>,

    // ── PAGE 5: EDUCATION (left) ──────────────────────────────────
    <div key="p5" style={base(true)}>
      <div style={ht} />
      <div className={B} style={cap('EDUCATION', BL, '#fff')}>EDUCATION</div>
      <div style={{ flex: 1, padding: '12px 14px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>

        <div style={{
          position: 'relative', width: '100%', height: 72, flexShrink: 0,
          border: `3px solid ${K}`, boxShadow: `3px 3px 0 ${K}`, overflow: 'hidden', background: '#fff',
        }}>
          <Image src="/profile/metu_logo_h.png" alt="METU" fill
            style={{ objectFit: 'contain', objectPosition: 'center' }} sizes="440px" />
        </div>

        <div className={B} style={{ fontSize: 16, lineHeight: 1.1, color: K, letterSpacing: '0.04em' }}>
          {edu.institution.toUpperCase()}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          <span className={B} style={pill(BL, '#fff')}>{edu.degree.toUpperCase()}</span>
          <span className={B} style={pill(Y, K)}>{edu.year.toUpperCase()}</span>
          <span className={B} style={pill('#eee', K)}>{edu.period.start} – {edu.period.end}</span>
        </div>
        <div className={B} style={{ fontSize: 10, color: '#555', letterSpacing: '0.1em' }}>
          📍 {edu.location.toUpperCase()}
        </div>

        <div style={{ height: 2, background: K, margin: '2px 0' }} />

        <div className={B} style={{
          background: BL, color: '#fff', padding: '5px 10px',
          fontSize: 13, letterSpacing: '0.12em', display: 'inline-block',
        }}>INTERESTS</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {cv.skills.interests.map((t) => (
            <span key={t} className={B} style={{
              background: '#fff', border: `2px solid ${K}`, padding: '3px 8px',
              fontSize: 10, letterSpacing: '0.06em', color: K,
            }}>{t.toUpperCase()}</span>
          ))}
        </div>
      </div>
      {pgNum(5)}
    </div>,

    // ── PAGE 6: CONTACT (right) ───────────────────────────────────
    <div key="p6" style={base(false)}>
      <div style={ht} />
      <div className={B} style={cap('CONTACT', K, Y)}>CONTACT</div>
      <div style={{ flex: 1, padding: '14px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[
          { icon: '✉', label: 'EMAIL',    val: cv.contact.email,                              bg: R },
          { icon: '🔗', label: 'LINKEDIN', val: cv.contact.linkedin,                           bg: BL },
          { icon: '🌐', label: 'WEBSITE',  val: cv.contact.website.replace('https://', ''),    bg: '#333' },
          { icon: '📍', label: 'LOCATION', val: cv.contact.location,                           bg: '#555' },
        ].map(({ icon, label, val, bg }) => (
          <div key={label} style={{
            background: '#fff', border: `2px solid ${K}`,
            boxShadow: `3px 3px 0 ${K}`, overflow: 'hidden',
          }}>
            <div className={B} style={{ background: bg, color: '#fff', padding: '5px 10px', fontSize: 12, letterSpacing: '0.15em' }}>
              {icon} {label}
            </div>
            <div style={{ padding: '6px 10px', fontSize: 10, color: K, wordBreak: 'break-all' }}>{val}</div>
          </div>
        ))}

        <div style={{ marginTop: 'auto', background: Y, border: `2px solid ${K}`, borderRadius: 4, padding: '10px 14px', boxShadow: `3px 3px 0 ${K}` }}>
          <div className={B} style={{ fontSize: 14, letterSpacing: '0.05em', color: K }}>
            LET'S DESIGN SOMETHING UNFORGETTABLE!
          </div>
        </div>
      </div>
      {pgNum(6)}
    </div>,

    // ── PAGE 7: BACK COVER ────────────────────────────────────────
    <div key="p7" style={{ width: '100%', height: '100%', position: 'relative', background: K, overflow: 'hidden' }}>
      <Image src="/cover1-back.jpeg" alt="Back Cover" fill style={{ objectFit: 'cover' }} sizes="480px" />
    </div>,
  ]
}
