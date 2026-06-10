/**
 * AboutReveal — NOIRSUNLABS
 *
 * Scroll-driven text reveal section.
 *
 * Each line has TWO layers:
 *   1. Ghost  — always visible at opacity ~0.07, sits beneath everything
 *   2. Solid  — clip-path starts inset(0 0 100% 0) → wipes to inset(0 0 0% 0)
 *               creating a true top-to-bottom "paint fill" as the user scrolls
 *
 * Images sit BEHIND both text layers (z-index 2) so solid text always
 * renders cleanly on top of the photos — no colour bleed.
 *
 * Parallax begins the moment the section enters the viewport ('top bottom').
 */

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import imgCurlfest from '../../assets/2nd-section/69b214b9a8e35ee30e788da5_Curlfest_Target_Ashley Brooke Creative Studio .webp'
import imgNewBalance from '../../assets/2nd-section/69b214cec187aa2142ac7d98_Ashley-Brooke-Creative-New-Balance-ComplexCon-Jamal-Murray.webp'
import imgCoachella from '../../assets/2nd-section/69b214de1e87afedba3d70cd_Coachella_Ashley Brooke Creative.webp'
import imgAnderson from '../../assets/2nd-section/69b214e8ab5bbe5415ea289b_Anderson Paak_Boiler Room TV_Ashley Brooke Creative Studio.webp'

gsap.registerPlugin(ScrollTrigger)

// ── Copy ─────────────────────────────────────────────────────────────────────
const LINES = [
  'WE GREW FOR',
  'THREE YEARS',
  'WITHOUT A',
  'WEBSITE,',
  'BECAUSE WE',
  "DIDN'T NEED ONE",
]

// ── Image cards ───────────────────────────────────────────────────────────────
// Images overlap the outer text lanes for editorial depth.
// Images sit at z-index 2 so solid text (z-index 7+) always renders above them.
const IMAGES = [
  {
    src: imgCurlfest,
    alt: 'Curlfest × Target activation',
    wrapStyle: {
      top: '4%',
      left: '6%',
      width: '24vw',
      maxWidth: '340px',
      aspectRatio: '4/3',
    },
    parallaxY: -110,
  },
  {
    src: imgNewBalance,
    alt: 'New Balance × ComplexCon — Jamal Murray',
    wrapStyle: {
      top: '10%',
      right: '6%',
      width: '19vw',
      maxWidth: '280px',
      aspectRatio: '3/4',
    },
    parallaxY: -80,
  },
  {
    src: imgCoachella,
    alt: 'Coachella creative direction',
    wrapStyle: {
      top: '52%',
      left: '7%',
      width: '21vw',
      maxWidth: '300px',
      aspectRatio: '4/3',
    },
    parallaxY: -140,
  },
  {
    src: imgAnderson,
    alt: 'Anderson Paak × Boiler Room TV',
    wrapStyle: {
      bottom: '4%',
      right: '6%',
      width: '21vw',
      maxWidth: '310px',
      aspectRatio: '16/9',
    },
    parallaxY: -70,
  },
]

// ─────────────────────────────────────────────────────────────────────────────

export default function AboutReveal() {
  const sectionRef = useRef(null)
  const solidRefs = useRef([])   // the clip-path fill layer per line
  const imgRefs = useRef([])
  const tagRef = useRef(null)
  const counterRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    let ctx

    const setup = () => {
      ctx = gsap.context(() => {
        const totalLines = solidRefs.current.length

        // Set all solid layers to fully hidden before scroll starts
        gsap.set(solidRefs.current.filter(Boolean), {
          clipPath: 'inset(0% 0% 100% 0%)',
        })

        // ── Per-line top-to-bottom clip-path wipe driven by scroll ──────────
        solidRefs.current.forEach((solid, i) => {
          if (!solid) return

          // Each line shares an equal portion of the first 80% of scroll
          const bandSize = 0.80 / totalLines
          const start = i * bandSize
          const end = start + bandSize * 0.88

          gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: `top+=${start * 100}% top`,
              end: `top+=${end * 100}% top`,
              scrub: 1.4,
            },
          }).fromTo(
            solid,
            { clipPath: 'inset(0% 0% 100% 0%)' },  // hidden — clipped from bottom
            {
              clipPath: 'inset(0% 0% 0% 0%)',       // fully revealed top→bottom
              ease: 'power2.inOut'
            },
          )
        })

        // ── Image parallax — begins on section entry ─────────────────────────
        imgRefs.current.forEach((img, i) => {
          if (!img) return

          gsap.fromTo(img,
            { y: 0 },
            {
              y: IMAGES[i].parallaxY,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.8,
              },
            },
          )
        })

        // ── Section tag + counter ────────────────────────────────────────────
        const metaEls = [tagRef.current, counterRef.current].filter(Boolean)
        if (metaEls.length) {
          gsap.fromTo(metaEls,
            { opacity: 0, y: 10 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            },
          )
        }

      }, section)
    }

    document.fonts.ready.then(() => requestAnimationFrame(setup))
    return () => ctx?.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="about-reveal"
      aria-label="About Noirsun"
    >
      <div className="about-reveal__sticky">

        {/* ── Section meta ─────────────────────────────────────────── */}
        <div className="about-reveal__meta">
          <span ref={tagRef} className="about-reveal__tag">
            THE FIRST THING YOU SHOULD KNOW ABOUT US
          </span>
          <span ref={counterRef} className="about-reveal__counter">01</span>
        </div>

        {/* ── Floating images — z-index 2, always beneath text ─────── */}
        {IMAGES.map((img, i) => (
          <div
            key={i}
            ref={(el) => { imgRefs.current[i] = el }}
            className="about-reveal__img-wrap"
            style={img.wrapStyle}
            aria-hidden="true"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="about-reveal__img"
              draggable="false"
            />
          </div>
        ))}

        {/* ── Headline text ─────────────────────────────────────────── */}
        <p className="sr-only">{LINES.join(' ')}</p>

        <div className="about-reveal__text" aria-hidden="true">
          {LINES.map((line, i) => (
            /*
              Each line-wrap uses position:relative so the solid layer
              (position:absolute) can sit pixel-perfectly on top of the ghost.
            */
            <div key={i} className="about-reveal__line-wrap">

              {/* Ghost — always at ~7% opacity, acts as placeholder outline */}
              <span className="about-reveal__line about-reveal__line--ghost">
                {line}
              </span>

              {/* Solid fill — clip-path wipe: top→bottom via GSAP + scroll */}
              <span
                ref={(el) => { solidRefs.current[i] = el }}
                className="about-reveal__line about-reveal__line--solid"
              >
                {line}
              </span>

            </div>
          ))}
        </div>

        {/* ── Bottom hairline ───────────────────────────────────────── */}
        <div className="about-reveal__rule" aria-hidden="true" />

      </div>
    </section>
  )
}
