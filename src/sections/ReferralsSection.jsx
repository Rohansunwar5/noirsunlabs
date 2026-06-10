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

        // ── Measure & center ──────────────────────────────────────────
        const stickyW  = stickyEl.offsetWidth
        const paddingL = parseFloat(getComputedStyle(stickyEl).paddingLeft)
        const textW    = headEl.offsetWidth   // w-max + absolute = content width

        const centerLeft = (stickyW - textW) / 2   // horizontally centered
        const finalLeft  = paddingL                 // left-aligned at padding

        // Set initial centered position
        gsap.set(headEl, { left: centerLeft, top: '50%', yPercent: -50 })

        // ── SVG initial state ─────────────────────────────────────────
        const strokeEl = strokeRef.current
        const fillEl   = fillRef.current
        let strokeLen  = 0

        if (strokeEl) {
          strokeLen = strokeEl.getComputedTextLength()
          gsap.set(strokeEl, {
            strokeDasharray: strokeLen,
            strokeDashoffset: strokeLen,
          })
        }
        if (fillEl)             gsap.set(fillEl, { opacity: 0 })
        if (svgWrapRef.current) gsap.set(svgWrapRef.current, { opacity: 0 })
        if (badge)              gsap.set(badge, { y: -20, opacity: 0 })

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

        // ── 2. AUTO TIMELINE — Referrals handwriting (plays once) ─────
        const autoTl = gsap.timeline({
          paused: true,
          onStart: () => {
            if (svgWrapRef.current) svgWrapRef.current.style.opacity = '1'
          },
        })

        if (strokeEl && strokeLen > 0) {
          autoTl
            .to(strokeEl, {
              strokeDashoffset: 0,
              duration: 1.8,
              ease: 'power1.inOut',
            })
            .to(fillEl, {
              opacity: 1, duration: 0.5, ease: 'power2.in',
            }, '-=0.4')
            .to(strokeEl, {
              opacity: 0, duration: 0.3,
            }, '-=0.2')
        }

        // Fire when slide is ~done (105vh into the 150vh scroll range ≈ 70%)
        ScrollTrigger.create({
          trigger: section,
          start: 'top+=105vh top',
          once: true,
          onEnter: () => autoTl.play(),
        })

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
        className="sticky top-0 h-screen px-[5vw] overflow-hidden"
      >
        {/* ── Badge ────────────────────────────────────────────── */}
        <div
          ref={badgeRef}
          className="absolute top-[3.2rem] right-[5vw] flex items-center bg-[#E8341A] rounded-md overflow-hidden z-[5]"
        >
          <span className="font-['Inter'] text-[1.4rem] font-bold tracking-[0.12em] uppercase text-white whitespace-nowrap py-[1.8rem] pr-[2.8rem] pl-[3.2rem] max-[900px]:hidden">
            The Second Thing You Should Know About Us
          </span>
          <span className="font-['Inter'] text-[2.6rem] font-extrabold text-white border-l border-white/35 py-[1.4rem] px-[2.8rem] tracking-[0.04em]">
            02
          </span>
        </div>

        <h2 className="sr-only">
          Most of our client work comes from trusted referrals.
        </h2>

        {/* ── Headline — absolute + w-max = measurable content width ── */}
        <div
          ref={headRef}
          className="absolute w-max will-change-transform"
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
              className="absolute -right-[75%] -top-[40%] w-[clamp(460px,62vw,960px)] h-auto overflow-visible pointer-events-none z-[2] max-[900px]:w-[clamp(320px,52vw,580px)] max-[900px]:-right-[45%] max-[600px]:w-[clamp(240px,58vw,400px)] max-[600px]:-right-[30%]"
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
