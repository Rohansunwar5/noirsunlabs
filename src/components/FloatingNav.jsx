/**
 * FloatingNav — NOIRSUNLABS
 *
 * Fixed pill nav that fades/slides in once the user scrolls past the hero.
 * Hidden while the hero is fully visible; the hero's own edge-to-edge nav
 * serves that viewport. Shares menuOpen state with the Hero menu button.
 */

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function FloatingNav({ menuOpen, setMenuOpen }) {
  const navRef = useRef(null)

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    gsap.set(nav, { y: -80, opacity: 0, pointerEvents: 'none' })

    const st = ScrollTrigger.create({
      start: () => window.innerHeight * 0.6,
      end: 'max',
      onEnter: () => {
        gsap.to(nav, {
          y: 0, opacity: 1, pointerEvents: 'auto',
          duration: 0.6, ease: 'power3.out',
        })
      },
      onLeaveBack: () => {
        gsap.to(nav, {
          y: -80, opacity: 0, pointerEvents: 'none',
          duration: 0.4, ease: 'power2.in',
        })
      },
    })

    return () => st.kill()
  }, [])

  return (
    <div
      ref={navRef}
      className="floating-nav"
      role="navigation"
      aria-label="Floating navigation"
    >
      <div className="floating-nav__inner">
        <a href="/" className="floating-nav__logo" style={{ cursor: 'none' }}>
          NOIRSUN<span className="floating-nav__dot">.</span>
        </a>

        <button
          className="floating-nav__btn"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <span
            className="floating-nav__plus"
            style={{ transform: menuOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
          >
            +
          </span>
          <span className="floating-nav__label-wrap">
            <span
              className="floating-nav__label"
              style={{ transform: menuOpen ? 'translateY(-100%)' : 'translateY(0%)' }}
            >
              MENU
            </span>
            <span
              className="floating-nav__label floating-nav__label--alt"
              style={{ transform: menuOpen ? 'translateY(0%)' : 'translateY(100%)' }}
            >
              CLOSE
            </span>
          </span>
        </button>
      </div>
    </div>
  )
}
