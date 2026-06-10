/**
 * PageTransition — NOIRSUNLABS
 *
 * Intro sequence (plays once on initial page load):
 *   1. NOIRSUNLABS letters clip-reveal from bottom (staggered)
 *   2. Tagline fades in
 *   3. Red progress bar fills left → right
 *   4. Overlay wipes upward off-screen (translateY: 0 → -100%)
 *
 * Stays mounted until the full wipe is complete, then calls onComplete()
 * so App can remove it from the DOM without a flash.
 *
 * prefers-reduced-motion: skips all animation, calls onComplete immediately.
 */

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const LOGO = 'NOIRSUNLABS'.split('')

export default function PageTransition({ onComplete }) {
  const overlayRef  = useRef(null)
  const lettersRef  = useRef([])
  const taglineRef  = useRef(null)
  const barRef      = useRef(null)
  const counterRef  = useRef(null)

  useEffect(() => {
    // Respect reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete?.()
      return
    }

    const overlay = overlayRef.current
    if (!overlay) return

    // Lock page scroll for the duration of the transition
    document.body.style.overflow = 'hidden'

    const letters = lettersRef.current.filter(Boolean)

    // ── Initial states ────────────────────────────────────────────────────
    gsap.set(letters,         { yPercent: 112 })
    gsap.set(taglineRef.current, { opacity: 0, y: 10 })
    gsap.set(barRef.current,     { scaleX: 0, transformOrigin: 'left center' })
    if (counterRef.current) gsap.set(counterRef.current, { opacity: 0 })

    // ── Master timeline ───────────────────────────────────────────────────
    const tl = gsap.timeline({
      defaults: {},
      onComplete: () => {
        document.body.style.overflow = ''
        onComplete?.()
      },
    })

    // 1 — Letters reveal
    tl.to(letters, {
      yPercent: 0,
      duration: 0.72,
      ease: 'power3.out',
      stagger: 0.042,
    })

    // 2 — Tagline
    .to(taglineRef.current, {
      opacity: 1, y: 0,
      duration: 0.5,
      ease: 'power2.out',
    }, '-=0.35')

    // 3 — Counter opacity
    .to(counterRef.current, {
      opacity: 1,
      duration: 0.3,
      ease: 'power2.out',
    }, '<')

    // 4 — Progress bar fill + counter count-up (run in parallel)
    .to(barRef.current, {
      scaleX: 1,
      duration: 1.05,
      ease: 'power2.inOut',
    }, '-=0.15')

    .to({ val: 0 }, {
      val: 100,
      duration: 1.05,
      ease: 'power2.inOut',
      onUpdate() {
        if (counterRef.current)
          counterRef.current.textContent = `${Math.round(this.targets()[0].val)}%`
      },
    }, '<')

    // 5 — Brief hold at 100
    .to({}, { duration: 0.16 })

    // 6 — Curtain wipes upward (translateY 0 → -100%)
    .to(overlay, {
      yPercent: -100,
      duration: 0.78,
      ease: 'power3.inOut',
    })

    return () => {
      tl.kill()
      document.body.style.overflow = ''
    }
  }, [])  // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9998,
        background: '#000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        willChange: 'transform',
      }}
    >
      {/* ── Subtle grid texture ────────────────────────────────── */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage:
          'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),' +
          'linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
        backgroundSize: '8rem 8rem',
        pointerEvents: 'none',
      }} />

      {/* ── Logo letters ───────────────────────────────────────── */}
      <div style={{ display: 'flex', position: 'relative', zIndex: 1 }}>
        {LOGO.map((ch, i) => (
          <div key={i} style={{ overflow: 'hidden', lineHeight: 1 }}>
            <span
              ref={el => { lettersRef.current[i] = el }}
              style={{
                display: 'block',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(3.8rem, 6.5vw, 8.8rem)',
                letterSpacing: '-0.03em',
                color: '#fff',
                textTransform: 'uppercase',
                willChange: 'transform',
                userSelect: 'none',
              }}
            >
              {ch}
            </span>
          </div>
        ))}
      </div>

      {/* ── Tagline ────────────────────────────────────────────── */}
      <p
        ref={taglineRef}
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '1.15rem',
          fontWeight: 700,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.30)',
          marginTop: '2rem',
          userSelect: 'none',
          position: 'relative',
          zIndex: 1,
        }}
      >
        Premium Digital Experiences
      </p>

      {/* ── Counter ────────────────────────────────────────────── */}
      <span
        ref={counterRef}
        style={{
          position: 'absolute',
          bottom: '3.6rem',
          right: '4vw',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 700,
          fontSize: '1.2rem',
          letterSpacing: '0.1em',
          color: 'rgba(255,255,255,0.22)',
          userSelect: 'none',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        0%
      </span>

      {/* ── Red progress bar ───────────────────────────────────── */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '3px',
        background: 'rgba(255,255,255,0.06)',
      }}>
        <div
          ref={barRef}
          style={{
            height: '100%',
            background: '#E8341A',
            willChange: 'transform',
          }}
        />
      </div>
    </div>
  )
}
