/**
 * App — NOIRSUNLABS
 *
 * Root orchestrator. Owns:
 *   • PageTransition  — full-screen intro sequence on initial load
 *   • Custom cursor   — RAF-smoothed, mix-blend-mode: difference
 *   • Global menu state (shared across nav sections)
 *   • Section composition — each section is a self-contained module
 *
 * Section order:
 *   01. Hero            — full-viewport image slider
 *   02. AboutReveal     — scroll-driven text + image parallax
 *   03. CardReveal      — sticky card drop-in
 *   04. ReferralsSection — scroll-pinned headline, white bg
 *   05. ServicesSection — numbered services list, dark
 *   06. WorkSection     — horizontal sticky scroll portfolio, dark
 *   07. CtaSection      — contact CTA, dark
 *   08. FooterSection   — footer, dark
 */

import { useState, useEffect, useRef } from 'react'
import Hero             from './sections/Hero.jsx'
import AboutReveal      from './sections/AboutReveal.jsx'
import CardReveal       from './sections/CardReveal.jsx'
import ReferralsSection from './sections/ReferralsSection.jsx'
import ServicesSection  from './sections/ServicesSection.jsx'
import WorkSection      from './sections/WorkSection.jsx'
import CtaSection       from './sections/CtaSection.jsx'
import FooterSection    from './sections/FooterSection.jsx'
import PageTransition   from './components/PageTransition.jsx'
import FloatingNav      from './components/FloatingNav.jsx'
import FullscreenMenu   from './components/FullscreenMenu.jsx'

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [menuOpen,        setMenuOpen]        = useState(false)
  const [cursorVisible,   setCursorVisible]   = useState(false)
  const [transitionDone,  setTransitionDone]  = useState(false)

  const cursorRingRef = useRef(null)
  const cursorDotRef  = useRef(null)

  // ── RAF-smoothed custom cursor ──────────────────────────────────────────
  useEffect(() => {
    let rafId
    const target = { x: -100, y: -100 }
    const smooth = { x: -100, y: -100 }
    const lerp = (a, b, t) => a + (b - a) * t

    const onMove  = (e) => { target.x = e.clientX; target.y = e.clientY; setCursorVisible(true) }
    const onLeave = () => setCursorVisible(false)
    const onEnter = () => setCursorVisible(true)

    const tick = () => {
      smooth.x = lerp(smooth.x, target.x, 0.14)
      smooth.y = lerp(smooth.y, target.y, 0.14)
      if (cursorRingRef.current)
        cursorRingRef.current.style.transform = `translate(${smooth.x - 18}px,${smooth.y - 18}px)`
      if (cursorDotRef.current)
        cursorDotRef.current.style.transform  = `translate(${target.x - 3}px,${target.y - 3}px)`
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  return (
    <>
      {/* ── Page Transition Overlay ─────────────────────────────── */}
      {!transitionDone && (
        <PageTransition onComplete={() => setTransitionDone(true)} />
      )}

      {/* ── Custom Cursor ───────────────────────────────────────── */}
      <div
        ref={cursorRingRef}
        className="cursor-ring"
        style={{ opacity: cursorVisible ? 1 : 0 }}
        aria-hidden="true"
      />
      <div
        ref={cursorDotRef}
        className="cursor-dot"
        style={{ opacity: cursorVisible ? 1 : 0 }}
        aria-hidden="true"
      />

      {/* ── 01: Hero ────────────────────────────────────────────── */}
      <Hero
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        cursorRingRef={cursorRingRef}
        cursorDotRef={cursorDotRef}
      />

      {/* ── 02: About Reveal ────────────────────────────────────── */}
      <AboutReveal />

      {/* ── 03: Card Reveal ─────────────────────────────────────── */}
      <CardReveal />

      {/* ── 04: Referrals ───────────────────────────────────────── */}
      <ReferralsSection />

      {/* ── 05: Services ────────────────────────────────────────── */}
      <ServicesSection />

      {/* ── 06: Selected Work ───────────────────────────────────── */}
      <WorkSection />

      {/* ── 07: CTA ─────────────────────────────────────────────── */}
      <CtaSection />

      {/* ── 08: Footer ──────────────────────────────────────────── */}
      <FooterSection />

      {/* ── Floating pill nav (appears on scroll) ───────────────── */}
      <FloatingNav menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      {/* ── Fullscreen menu overlay ──────────────────────────────── */}
      <FullscreenMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
