/**
 * ReferralsSection — NOIRSUNLABS  (Section 04)
 *
 * Scroll-pinned: 250vh outer, 100vh sticky inner.
 *
 * Centering fix: headEl is `position: absolute; w-max` so its width =
 * actual text content width. GSAP sets `left` to center it pixel-perfectly,
 * then animates `left` to the padding position (left-aligned).
 *
 * Two animation systems:
 *   1. SCRUBBED (scroll-driven) — holds center 0–40%, slides left 40–65%
 *   2. AUTO (time-based, once) — Referrals handwriting ~1.8s, fires when slide done
 */

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const LINES = ['Most of Our', 'Client Work', 'Comes from']

export default function ReferralsSection() {
  const sectionRef = useRef(null)
  const stickyRef  = useRef(null)
  const badgeRef   = useRef(null)
  const headRef    = useRef(null)
  const strokeRef  = useRef(null)
  const fillRef    = useRef(null)
  const svgWrapRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    let ctx

    const setup = () => {
      ctx = gsap.context(() => {
        const headEl   = headRef.current
        const stickyEl = stickyRef.current
        const badge    = badgeRef.current
        if (!headEl || !stickyEl) return

        // ── Handwriting reveal (shared by mobile + desktop) ───────────
        // Draws the cursive "Referrals" stroke, fills it, fades stroke out.
        // Fires once when `startTrigger` enters. `startTrigger` lets each
        // layout pick the right scroll position to begin.
        const runHandwriting = (sectionEl, startTrigger = 'top 55%') => {
          const strokeEl = strokeRef.current
          const fillEl   = fillRef.current
          if (!strokeEl) return

          const strokeLen = strokeEl.getComputedTextLength()
          gsap.set(strokeEl, { strokeDasharray: strokeLen, strokeDashoffset: strokeLen })
          if (fillEl)             gsap.set(fillEl, { opacity: 0 })
          if (svgWrapRef.current) gsap.set(svgWrapRef.current, { opacity: 0 })

          const autoTl = gsap.timeline({
            paused: true,
            onStart: () => { if (svgWrapRef.current) svgWrapRef.current.style.opacity = '1' },
          })

          if (strokeLen > 0) {
            autoTl
              .to(strokeEl, { strokeDashoffset: 0, duration: 1.8, ease: 'power1.inOut' })
              .to(fillEl,   { opacity: 1, duration: 0.5, ease: 'power2.in' }, '-=0.4')
              .to(strokeEl, { opacity: 0, duration: 0.3 }, '-=0.2')
          }

          ScrollTrigger.create({
            trigger: sectionEl,
            start: startTrigger,
            once: true,
            onEnter: () => autoTl.play(),
          })
        }

        /*
         * Mobile (≤768px): the headline is laid out statically (left-aligned,
         * in normal flow via CSS) so it can never overflow the viewport — the
         * desktop "slide from center → left" choreography only makes sense when
         * the text fits centered. We still run the handwriting SVG reveal.
         */
        const isMobile = window.matchMedia('(max-width: 768px)').matches

        if (isMobile) {
          if (badge) {
            gsap.set(badge, { y: -20, opacity: 0 })
            gsap.to(badge, {
              y: 0, opacity: 1, duration: 0.6, ease: 'power2.out',
              scrollTrigger: { trigger: section, start: 'top 80%', once: true },
            })
          }
          runHandwriting(section)
          return
        }

        // ── Measure & center ──────────────────────────────────────────
        const stickyW  = stickyEl.offsetWidth
        const paddingL = parseFloat(getComputedStyle(stickyEl).paddingLeft)
        const textW    = headEl.offsetWidth   // w-max + absolute = content width

        const centerLeft = (stickyW - textW) / 2   // horizontally centered
        const finalLeft  = paddingL                 // left-aligned at padding

        // Set initial centered position
        gsap.set(headEl, { left: centerLeft, top: '50%', yPercent: -50 })

        if (badge) gsap.set(badge, { y: -20, opacity: 0 })

        // ── 1. SCRUBBED TIMELINE — badge + slide ──────────────────────
        const scrubTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end:   'bottom bottom',
            scrub: 1.2,
          },
        })

        // Badge fades in
        scrubTl.to(badge, {
          y: 0, opacity: 1, ease: 'power2.out', duration: 0.08,
        }, 0)

        // Hold center 0→40%
        scrubTl.fromTo(headEl,
          { left: centerLeft },
          { left: centerLeft, duration: 0.40, ease: 'none' },
          0,
        )

        // Slide from center → left 40→65%
        scrubTl.to(headEl, {
          left: finalLeft,
          ease: 'power2.inOut',
          duration: 0.25,
        }, 0.40)

        // ── 2. Handwriting — fires when slide is ~done (≈70% in) ───────
        runHandwriting(section, 'top+=105vh top')

      }, section)
    }

    document.fonts.ready.then(() => requestAnimationFrame(setup))
    return () => ctx?.revert()
  }, [])

  const textAttrs = {
    x: '50%',
    y: '55%',
    textAnchor: 'middle',
    dominantBaseline: 'middle',
    fontFamily: "'Great Vibes', cursive",
    fontWeight: '400',
    fontSize: '180',
    letterSpacing: '0.01em',
  }

  return (
    <section
      ref={sectionRef}
      className="relative bg-white h-[250vh]"
      aria-label="Referrals"
    >
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen px-[5vw] overflow-hidden max-[768px]:flex max-[768px]:items-center"
      >
        {/* ── Badge ────────────────────────────────────────────── */}
        <div
          ref={badgeRef}
          className="absolute top-[3.2rem] right-[5vw] flex items-center bg-[#E8341A] rounded-md overflow-hidden z-[5] max-[768px]:top-[9rem]"
        >
          <span className="font-['Inter'] text-[1.4rem] font-bold tracking-[0.12em] uppercase text-white whitespace-nowrap py-[1.8rem] pr-[2.8rem] pl-[3.2rem] max-[900px]:whitespace-normal max-[900px]:text-[1rem] max-[900px]:tracking-[0.1em] max-[900px]:py-[1rem] max-[900px]:px-[1.4rem] max-[900px]:max-w-[20rem] max-[900px]:leading-[1.3]">
            The Second Thing You Should Know About Us
          </span>
          <span className="font-['Inter'] text-[2.6rem] font-extrabold text-white border-l border-white/35 py-[1.4rem] px-[2.8rem] tracking-[0.04em] max-[900px]:text-[2rem] max-[900px]:py-[1.1rem] max-[900px]:px-[1.8rem]">
            02
          </span>
        </div>

        <h2 className="sr-only">
          Most of our client work comes from trusted referrals.
        </h2>

        {/* ── Headline ──────────────────────────────────────────────
            Desktop: absolute + w-max so JS can measure content width and
            slide it from center → left on scroll.
            Mobile (≤768px): static, in normal flow, left-aligned — so the
            text wraps within the viewport instead of overflowing right. ── */}
        <div
          ref={headRef}
          className="absolute w-max will-change-transform max-[768px]:static max-[768px]:w-full max-[768px]:!left-0 max-[768px]:!top-auto max-[768px]:!translate-y-0"
          aria-hidden="true"
        >
          {LINES.map((t) => (
            <div key={t} className="overflow-hidden leading-none">
              <span className="block font-['Inter'] text-[clamp(6rem,13vw,16rem)] font-black tracking-[-0.04em] uppercase text-[#0a0a0a] leading-[0.90] max-[600px]:text-[clamp(3.5rem,14vw,6rem)]">
                {t}
              </span>
            </div>
          ))}

          {/* Last row */}
          <div className="relative inline-block overflow-visible">
            <div className="overflow-hidden leading-none">
              <span className="block font-['Inter'] text-[clamp(6rem,13vw,16rem)] font-black tracking-[-0.04em] uppercase text-[#0a0a0a] leading-[0.90] max-[600px]:text-[clamp(3.5rem,14vw,6rem)]">
                Trusted
              </span>
            </div>

            {/* Handwriting SVG — shifted further right */}
            <svg
              ref={svgWrapRef}
              className="absolute -right-[75%] -top-[40%] w-[clamp(460px,62vw,960px)] h-auto overflow-visible pointer-events-none z-[2] max-[900px]:w-[clamp(320px,52vw,580px)] max-[900px]:-right-[45%] max-[768px]:left-[1rem] max-[768px]:right-auto max-[768px]:top-[78%] max-[768px]:-bottom-auto max-[768px]:w-[min(68vw,340px)] max-[600px]:w-[min(74vw,290px)]"
              viewBox="0 0 780 260"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <text
                ref={strokeRef}
                {...textAttrs}
                fill="none"
                stroke="#E8341A"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                Referrals
              </text>
              <text
                ref={fillRef}
                {...textAttrs}
                fill="#E8341A"
              >
                Referrals
              </text>
            </svg>
          </div>
        </div>

      </div>
    </section>
  )
}
