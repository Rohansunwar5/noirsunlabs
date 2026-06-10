/**
 * WorkReveal — NOIRSUNLABS text-mask scroll transition
 *
 * The word "NOIRSUNLABS" is a clip-path mask over a dark video.
 * As the user scrolls, the text scales up directly tied to scroll progress
 * until letters fill the entire viewport → clip removed → full portfolio reveal.
 *
 * Timeline (scroll 0 → 100% of 450vh):
 *   0–100%  text scales 1 → 18  (power2.in — slow start, cinematic acceleration)
 *   88%     clipPath stripped → seamless full-screen video
 *   90%     section label + ghost text fade out
 */

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const WORD = 'NOIRSUNLABS'

const PROJECTS = [
  { id: 1, title: 'Apex Studio',    cat: 'Brand Identity',  year: '2024', col: '#ff3b6b' },
  { id: 2, title: 'Orbit Digital',  cat: 'Web Platform',    year: '2024', col: '#4d9fff' },
  { id: 3, title: 'Neon Craft',     cat: 'Product Design',  year: '2025', col: '#b44ef7' },
  { id: 4, title: 'Grove Market',   cat: 'E-Commerce',      year: '2025', col: '#00e676' },
  { id: 5, title: 'Luna Fintech',   cat: 'Dashboard UI',    year: '2025', col: '#ffd24d' },
  { id: 6, title: 'Arch Studio',    cat: 'Motion Design',   year: '2025', col: '#ff6b35' },
]

// ─────────────────────────────────────────────────────────────────────────────

export default function WorkReveal() {
  const sectionRef   = useRef(null)
  const stickyRef    = useRef(null)
  const maskedRef    = useRef(null)
  const videoRef     = useRef(null)
  const textClipRef  = useRef(null)   // <text> inside <clipPath>
  const ghostTextRef = useRef(null)   // rendered text for getBBox + faint outline
  const labelsRef    = useRef(null)   // top/bottom labels fade out at end

  useEffect(() => {
    const section  = sectionRef.current
    const sticky   = stickyRef.current
    const masked   = maskedRef.current
    const textEl   = textClipRef.current
    const ghostEl  = ghostTextRef.current
    const labels   = labelsRef.current
    if (!section || !sticky || !masked || !textEl || !ghostEl) return

    let ctx

    const setup = () => {
      const vw = window.innerWidth
      const vh = window.innerHeight

      // ── Font size: fill 90% of viewport width ──────────────────────────
      const seedFs = 150
      ghostEl.setAttribute('font-size', seedFs)
      const bbox = ghostEl.getBBox()
      const finalFs = bbox.width > 0
        ? Math.floor((vw * 0.90 / bbox.width) * seedFs)
        : Math.floor(vw / 8)

      ghostEl.setAttribute('font-size', finalFs)
      gsap.set(textEl, {
        attr: { fontSize: finalFs, x: vw / 2, y: vh / 2 },
      })

      // ── ScrollTrigger ────────────────────────────────────────────────────
      ctx = gsap.context(() => {

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end:   'bottom bottom',
            scrub: 1,           // 1s smoothing — "scroll a bit → zoom a bit"
          },
        })

        const origin = `${vw / 2} ${vh / 2}`

        // Main scale: 1 → 18 over full scroll range
        // power2.in = slow at first, then accelerates → premium cinematic feel
        tl.to(textEl, {
          scale: 18,
          svgOrigin: origin,
          ease: 'power2.in',
          duration: 1,
        }, 0)

        // Subtle video parallax drift (horizontal)
        if (videoRef.current) {
          tl.to(videoRef.current, {
            x: -80,
            ease: 'none',
            duration: 1,
          }, 0)
        }

        // Labels fade: start fading at 78%, gone by 88%
        if (labels) {
          tl.to(labels, {
            opacity: 0,
            ease: 'power1.in',
            duration: 0.10,
          }, 0.78)
        }

        // Ghost text fade (matches labels)
        tl.to(ghostEl, {
          opacity: 0,
          ease: 'power1.in',
          duration: 0.10,
        }, 0.78)

        // Strip clip-path at 88% — letters are massive by then, seamless cut
        tl.call(() => {
          if (masked) masked.style.clipPath = 'none'
        }, [], 0.88)

      }, section)
    }

    // Wait for Inter so getBBox uses the actual font metrics
    document.fonts.ready.then(() => requestAnimationFrame(setup))

    return () => ctx?.revert()
  }, [])

  return (
    <>
      {/* ── Scroll-animation section ──────────────────────────────────── */}
      <section
        ref={sectionRef}
        style={{ position: 'relative', height: '450vh', background: '#0c0c0c' }}
      >
        <div
          ref={stickyRef}
          style={{
            position: 'sticky', top: 0,
            height: '100vh', overflow: 'hidden',
            background: '#0c0c0c',
          }}
        >

          {/* SVG defs — clipPath definition */}
          <svg
            style={{ position: 'absolute', width: 0, height: 0, overflow: 'visible' }}
            aria-hidden="true"
          >
            <defs>
              <clipPath id="noirsun-clip" clipPathUnits="userSpaceOnUse">
                <text
                  ref={textClipRef}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontFamily="Inter, sans-serif"
                  fontWeight="900"
                  letterSpacing="-0.01em"
                />
              </clipPath>
            </defs>
          </svg>

          {/* Masked content — video visible only through letters */}
          <div
            ref={maskedRef}
            style={{
              position: 'absolute', inset: 0,
              clipPath: 'url(#noirsun-clip)',
              willChange: 'filter',
            }}
          >
            {/* Gradient fallback */}
            <div style={{
              position: 'absolute', inset: 0, zIndex: 0,
              background: 'linear-gradient(135deg, #0a0a1a 0%, #1a0533 50%, #071628 100%)',
            }} />

            <video
              ref={videoRef}
              autoPlay muted loop playsInline
              style={{
                position: 'absolute', inset: 0, zIndex: 1,
                width: '110%', height: '100%',   /* wider for parallax room */
                objectFit: 'cover', objectPosition: 'center',
                willChange: 'transform',
              }}
            >
              <source
                src="https://edge.studio/wp-content/uploads/Edge-Studio-design-showreel.mp4"
                type="video/mp4"
              />
            </video>
          </div>

          {/* Ghost outline text — faint letterforms visible on dark bg */}
          <svg
            style={{
              position: 'absolute', inset: 0,
              width: '100%', height: '100%',
              overflow: 'visible',
              pointerEvents: 'none', zIndex: 2,
            }}
            aria-hidden="true"
          >
            <text
              ref={ghostTextRef}
              x="50%" y="50%"
              textAnchor="middle"
              dominantBaseline="middle"
              fontFamily="Inter, sans-serif"
              fontWeight="900"
              fill="none"
              stroke="rgba(255,255,255,0.07)"
              strokeWidth="0.7"
              letterSpacing="-0.01em"
              fontSize="150"
            >
              {WORD}
            </text>
          </svg>

          {/* Section labels */}
          <div ref={labelsRef} style={{ position: 'absolute', inset: 0, zIndex: 5, pointerEvents: 'none' }}>
            {/* Top-left */}
            <div style={{
              position: 'absolute', top: '3rem', left: '3.8rem',
              display: 'flex', alignItems: 'center', gap: '1.2rem',
            }}>
              <div style={{ width: '2.4rem', height: '1px', background: 'rgba(255,255,255,0.2)' }} />
              <span style={lightLabel}>Our Work</span>
            </div>

            {/* Bottom bar */}
            <div style={{
              position: 'absolute', bottom: '3rem',
              left: '3.8rem', right: '3.8rem',
              display: 'flex', justifyContent: 'space-between',
            }}>
              <span style={lightLabel}>Selected Projects</span>
              <span style={lightLabel}>2024 — 2025</span>
            </div>
          </div>

        </div>
      </section>

      {/* ── Portfolio section — revealed after the transition ─────────────── */}
      <section style={{ background: '#0c0c0c', paddingBottom: '8rem' }}>

        {/* Header */}
        <div style={{
          padding: '8rem 3.8rem 5rem',
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
        }}>
          <h2 style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 'clamp(3.2rem, 6vw, 8rem)',
            fontWeight: 900,
            color: '#f0eeea',
            letterSpacing: '-0.03em',
            lineHeight: 1,
            margin: 0,
          }}>
            Selected<br />Work
          </h2>
          <span style={{ ...lightLabel, opacity: 0.5 }}>06 Projects</span>
        </div>

        {/* Project grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '1px',
          background: 'rgba(255,255,255,0.07)',
          margin: '0 3.8rem',
        }}>
          {PROJECTS.map((p) => (
            <ProjectCard key={p.id} {...p} />
          ))}
        </div>

      </section>
    </>
  )
}

// ── Project card ──────────────────────────────────────────────────────────────

function ProjectCard({ title, cat, year, col }) {
  const cardRef = useRef(null)

  useEffect(() => {
    const el = cardRef.current
    if (!el) return

    const enter = () => gsap.to(el.querySelector('.card-inner'), {
      y: -6, duration: 0.4, ease: 'power2.out',
    })
    const leave = () => gsap.to(el.querySelector('.card-inner'), {
      y: 0, duration: 0.4, ease: 'power2.out',
    })

    el.addEventListener('mouseenter', enter)
    el.addEventListener('mouseleave', leave)
    return () => {
      el.removeEventListener('mouseenter', enter)
      el.removeEventListener('mouseleave', leave)
    }
  }, [])

  return (
    <div
      ref={cardRef}
      style={{
        background: '#0c0c0c',
        padding: '3.6rem 3.2rem 3.2rem',
        cursor: 'none',
        overflow: 'hidden',
      }}
    >
      <div className="card-inner">
        {/* Number + category row */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: '3rem',
        }}>
          <span style={{ ...lightLabel, opacity: 0.3 }}>{year}</span>
          <span style={{ ...lightLabel, color: col, opacity: 0.8 }}>{cat}</span>
        </div>

        {/* Placeholder image area */}
        <div style={{
          width: '100%', aspectRatio: '16/9',
          background: 'rgba(255,255,255,0.04)',
          borderRadius: '6px',
          marginBottom: '2.4rem',
          border: '1px solid rgba(255,255,255,0.05)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          overflow: 'hidden',
        }}>
          <div style={{
            width: '3rem', height: '3rem',
            borderRadius: '50%',
            background: col,
            opacity: 0.25,
          }} />
        </div>

        {/* Title + arrow */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <span style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 'clamp(1.8rem, 2.2vw, 2.6rem)',
            fontWeight: 700,
            color: '#f0eeea',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
          }}>
            {title}
          </span>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"
            style={{ flexShrink: 0, opacity: 0.35, marginLeft: '1rem' }}>
            <path d="M4 18L18 4M18 4H8M18 4V14"
              stroke="#f0eeea" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  )
}

// ── Shared styles ─────────────────────────────────────────────────────────────

const lightLabel = {
  fontFamily: 'Inter, sans-serif',
  fontSize: '1.05rem',
  fontWeight: 400,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: 'rgba(255,255,255,0.35)',
}
