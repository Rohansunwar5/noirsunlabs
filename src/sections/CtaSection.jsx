import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

export default function CtaSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    let ctx

    const setup = () => {
      ctx = gsap.context(() => {
        const lineInners = section.querySelectorAll('.cta__line-inner')
        const sub        = section.querySelector('.cta__sub')
        const emailLink  = section.querySelector('.cta__email')
        const noise      = section.querySelector('.cta__noise')

        gsap.set(lineInners, { yPercent: 112 })
        gsap.set([sub, emailLink], { y: 22, opacity: 0 })
        if (noise) gsap.set(noise, { opacity: 0 })

        gsap.to(lineInners, {
          yPercent: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1,
          scrollTrigger: { trigger: section, start: 'top 72%', toggleActions: 'play none none reverse' },
        })

        gsap.to([sub, emailLink], {
          y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', stagger: 0.12,
          scrollTrigger: { trigger: section, start: 'top 68%', toggleActions: 'play none none reverse' },
        })

        if (noise) {
          gsap.to(noise, {
            opacity: 1, duration: 1.2, ease: 'power2.out',
            scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none reverse' },
          })
        }
      }, section)
    }

    document.fonts.ready.then(() => requestAnimationFrame(setup))
    return () => ctx?.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-[#000] overflow-hidden pt-[14rem] pb-[16rem] px-[5vw]"
      aria-label="Start a Project"
    >
      {/* ── Ghost watermark ─────────────────────────── */}
      <div
        className="cta__noise absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span className="font-['Inter'] font-black uppercase whitespace-nowrap text-white leading-none"
          style={{ fontSize: 'clamp(22rem,42vw,62rem)', letterSpacing: '-0.06em', opacity: 0.018 }}
        >
          NOIR
        </span>
      </div>

      {/* ── Top divider ─────────────────────────────── */}
      <div className="absolute top-0 left-[5vw] right-[5vw] h-[1px] bg-white/10" />

      <div className="relative z-[2]">
        {/* ── Eyebrow ─────────────────────────────────── */}
        <div className="overflow-hidden mb-[4rem]">
          <span className="cta__line-inner block font-['Inter'] text-[1.2rem] font-bold tracking-[0.14em] uppercase text-white/35">
            05 — Start a Project
          </span>
        </div>

        {/* ── Headline ────────────────────────────────── */}
        {["Let's Build", 'Something', 'Remarkable.'].map((line, i) => (
          <div key={line} className="overflow-hidden leading-[0.88]">
            <h2
              className={`cta__line-inner font-['Inter'] font-black tracking-[-0.04em] uppercase leading-[0.88] text-[clamp(5.5rem,10.5vw,14rem)] max-[600px]:text-[clamp(3.6rem,12vw,5.5rem)] ${i === 2 ? 'text-[#E8341A]' : 'text-white'}`}
            >
              {line}
            </h2>
          </div>
        ))}

        {/* ── Bottom row ──────────────────────────────── */}
        <div className="mt-[7rem] flex items-end justify-between gap-[4rem] max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-[4rem]">
          {/* Email CTA */}
          <a
            href="mailto:rohansunwar5@gmail.com"
            className="cta__email group inline-flex items-center gap-[2.2rem]"
            style={{ cursor: 'none', textDecoration: 'none' }}
          >
            <div className="w-[6rem] h-[6rem] rounded-full border border-white/20 flex items-center justify-center shrink-0 group-hover:bg-[#E8341A] group-hover:border-[#E8341A] transition-all duration-350">
              <span className="text-[2rem] text-white group-hover:translate-x-[2px] transition-transform duration-300">→</span>
            </div>
            <span
              className="font-['Inter'] font-black tracking-[-0.025em] uppercase text-white group-hover:text-[#E8341A] transition-colors duration-300 break-all text-[clamp(1.8rem,3.2vw,4.4rem)] max-[600px]:text-[clamp(1.9rem,6.4vw,2.8rem)]"
            >
              rohansunwar5@gmail.com
            </span>
          </a>

          {/* Sub-copy */}
          <p className="cta__sub font-['Inter'] text-[1.4rem] font-normal text-white/35 leading-[1.7] max-w-[28rem] text-right max-[600px]:text-left">
            We take on a limited number of projects each quarter to ensure every client receives our full attention and craft.
          </p>
        </div>
      </div>
    </section>
  )
}
