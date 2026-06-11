/**
 * Hero — NOIRSUNLABS
 * Full-viewport hero with GSAP clip-path slide transitions,
 * RAF-smoothed custom cursor, and fluid heading fit.
 */

import { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'

// ── Image imports ─────────────────────────────────────────────────────────────
import img1 from '../../assets/hero-images/1718027632-home-hero-1.jpg'
import img2 from '../../assets/hero-images/1736349765-group-283.jpg'
import img3 from '../../assets/hero-images/1736349810-shed-lotte-dongtan-2712_swoosh-edit-1.jpg'
import img4 from '../../assets/hero-images/1739806287-ulu-cliffhouse-img_2145.jpg'
import img5 from '../../assets/hero-images/1739807954-image-54.jpg'
import img6 from '../../assets/hero-images/1739810341-10842_29872.jpg'

// ── Data ──────────────────────────────────────────────────────────────────────
const SLIDES = [
  { id: 1, image: img1, label: 'Creative Technology' },
  { id: 2, image: img2, label: 'Digital Experiences' },
  { id: 3, image: img3, label: 'Brand Identity' },
  { id: 4, image: img4, label: 'Web Development' },
  { id: 5, image: img5, label: 'UI/UX Design' },
  { id: 6, image: img6, label: 'Full-Stack Engineering' },
]
const TOTAL = SLIDES.length
const pad = (n) => String(n + 1).padStart(2, '0')

const MARQUEE =
  'Award-Winning Web Development  •  Digital Experiences  •  Creative Technology  •  Brand Identity  •  UI/UX Design  •  Full-Stack Engineering  •  '

// ── Hero Component ────────────────────────────────────────────────────────────
export default function Hero({ menuOpen, setMenuOpen, cursorRingRef, cursorDotRef }) {
  const [current, setCurrent] = useState(0)

  const intervalRef    = useRef(null)
  const headingRef     = useRef(null)
  const headingWrapRef = useRef(null)
  const slideRefs      = useRef([])
  const prevSlideRef   = useRef(0)

  const next = (current + 1) % TOTAL

  // ── Auto-advance ──────────────────────────────────────────────────────────
  const startInterval = useCallback(() => {
    clearInterval(intervalRef.current)
    intervalRef.current = setInterval(
      () => setCurrent((p) => (p + 1) % TOTAL),
      5500,
    )
  }, [])

  useEffect(() => { startInterval(); return () => clearInterval(intervalRef.current) }, [startInterval])

  const goTo = useCallback((i) => { setCurrent(i); startInterval() }, [startInterval])

  // ── Initial slide: show without animation ─────────────────────────────────
  useLayoutEffect(() => {
    const el = slideRefs.current[0]
    if (el) gsap.set(el, { clipPath: 'inset(0% 0% 0% 0%)', zIndex: 1 })
  }, [])

  // ── GSAP slide transition: top-to-bottom reveal ───────────────────────────
  useEffect(() => {
    const prev = prevSlideRef.current
    if (prev === current) return

    const newEl = slideRefs.current[current]
    const oldEl = slideRefs.current[prev]
    if (!newEl) return

    gsap.set(newEl, { clipPath: 'inset(0% 0% 100% 0%)', zIndex: 2 })
    gsap.to(newEl, {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 1.35,
      ease: 'power3.inOut',
      onComplete: () => {
        if (oldEl) gsap.set(oldEl, { zIndex: 0 })
        gsap.set(newEl, { zIndex: 1 })
      },
    })

    prevSlideRef.current = current
  }, [current])

  // ── Auto-fit heading to container width ──────────────────────────────────
  useEffect(() => {
    const heading = headingRef.current
    const wrapper = headingWrapRef.current
    if (!heading || !wrapper) return

    const fit = () => {
      heading.style.fontSize = '10vw'
      const ratio = wrapper.clientWidth / heading.scrollWidth
      heading.style.fontSize =
        parseFloat(window.getComputedStyle(heading).fontSize) * ratio * 1.004 + 'px'
    }

    document.fonts.ready.then(() => { fit(); requestAnimationFrame(fit) })

    const ro = new ResizeObserver(fit)
    ro.observe(wrapper)
    return () => ro.disconnect()
  }, [])

  return (
    <section className="hero" aria-label="Hero">

      {/* Slide backgrounds */}
      {SLIDES.map((s, i) => (
        <div
          key={s.id}
          ref={(el) => { slideRefs.current[i] = el }}
          className="slide-bg"
        >
          <img src={s.image} alt="" className="slide-img" draggable="false" />
        </div>
      ))}

      {/* Overlays */}
      <div className="overlay"    aria-hidden="true" />
      <div className="vignette"   aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />

      {/* ── NAV ───────────────────────────────────────────────────────── */}
      <nav className="site-nav nav-entry" aria-label="Site navigation">
        <a href="/" className="nav-logo" style={{ cursor: 'none' }}>
          NOIRSUN<span style={{ color: '#E8341A' }}>.</span>
        </a>

        <div className="marquee-wrapper" aria-hidden="true">
          <div className="marquee-track">
            <span className="marquee-text">{MARQUEE}</span>
            <span className="marquee-text" aria-hidden="true">{MARQUEE}</span>
          </div>
        </div>

        <button
          className="nav-menu-btn"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          <span className="menu-inner" aria-hidden="true">
            <span className="menu-default">
              {menuOpen
                ? <><span className="menu-plus">×</span> CLOSE</>
                : <><span className="menu-plus">+</span> MENU</>
              }
            </span>
            <span className="menu-hover">
              {menuOpen
                ? <><span className="menu-plus">×</span> CLOSE</>
                : <><span className="menu-plus">+</span> MENU</>
              }
            </span>
          </span>
          <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
        </button>
      </nav>

      {/* ── HERO HEADING ──────────────────────────────────────────────── */}
      <div className="heading-zone hero-entry">
        <div ref={headingWrapRef} className="heading-wrap">
          <h1 ref={headingRef} className="hero-display">
            THIS IS NOIR<span style={{ color: '#E8341A' }}>.</span>
          </h1>
        </div>
      </div>

      {/* ── BOTTOM BAR ────────────────────────────────────────────────── */}
      <div className="bottom-bar bottom-entry">

        {/* Left — next-slide oval preview */}
        <div className="slide-info">
          <button
            className="next-thumb"
            onClick={() => goTo(next)}
            aria-label={`Next slide: ${SLIDES[next].label}`}
          >
            {SLIDES.map((s, i) => (
              <img
                key={s.id}
                src={s.image}
                alt=""
                draggable="false"
                className={`next-thumb-img${i === next ? ' visible' : ''}`}
              />
            ))}
            <span className="next-label">NEXT</span>
          </button>

          <div className="slide-meta">
            <span className="slide-counter" aria-live="polite">
              {pad(current)}&thinsp;/&thinsp;{String(TOTAL).padStart(2, '0')}
            </span>
            <div className="slide-dots" role="tablist" aria-label="Slides">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  className={`dot${i === current ? ' active' : ''}`}
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Center label */}
        <p className="slide-label" aria-live="polite">
          {SLIDES[current].label}
        </p>

        {/* Right — SCROLL circle */}
        <button
          className="scroll-btn"
          onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })}
          aria-label="Scroll to next section"
        >
          <span className="scroll-btn-text">SCROLL</span>
          <svg width="10" height="14" viewBox="0 0 10 14" fill="none" aria-hidden="true" className="scroll-arrow">
            <path d="M5 0v11M1 8l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Progress bar */}
      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${((current + 1) / TOTAL) * 100}%` }} />
      </div>

    </section>
  )
}
