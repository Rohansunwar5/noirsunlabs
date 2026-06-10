import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const NAV = [
  { label: 'Work',     href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About',    href: '#about' },
  { label: 'Contact',  href: '#contact' },
]

const SOCIAL = [
  { label: 'Twitter',   href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'LinkedIn',  href: '#' },
  { label: 'Dribbble',  href: '#' },
]

export default function FooterSection() {
  const footerRef = useRef(null)

  useEffect(() => {
    const footer = footerRef.current
    if (!footer) return
    let ctx

    const setup = () => {
      ctx = gsap.context(() => {
        const cols = footer.querySelectorAll('.ftr__col')
        gsap.set(cols, { y: 28, opacity: 0 })
        gsap.to(cols, {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.08,
          scrollTrigger: { trigger: footer, start: 'top 88%', toggleActions: 'play none none reverse' },
        })

        const logo = footer.querySelector('.ftr__logo')
        gsap.set(logo, { y: 20, opacity: 0 })
        gsap.to(logo, {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: footer, start: 'top 90%', toggleActions: 'play none none reverse' },
        })
      }, footer)
    }

    document.fonts.ready.then(() => requestAnimationFrame(setup))
    return () => ctx?.revert()
  }, [])

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#0c0c0c] border-t border-white/10"
      aria-label="Footer"
    >
      {/* ── Main grid ──────────────────────────── */}
      <div className="px-[5vw] pt-[8rem] pb-[6rem] grid grid-cols-[1fr_auto] gap-[6rem] max-[600px]:grid-cols-1 max-[600px]:gap-[4rem]">

        {/* Brand col */}
        <div className="ftr__logo">
          <a
            href="/"
            className="inline-block font-['Inter'] text-[2.6rem] font-black tracking-[-0.03em] uppercase text-white mb-[1.8rem]"
            style={{ cursor: 'none', textDecoration: 'none' }}
          >
            NOIRSUNLABS
          </a>
          <p className="font-['Inter'] text-[1.3rem] font-normal text-white/35 tracking-[0.03em] leading-[1.65] max-w-[26rem]">
            Premium digital experiences for brands that refuse to be ordinary.
          </p>

          {/* Tagline row */}
          <div className="mt-[3.6rem] flex items-center gap-[1.2rem]">
            <div className="w-[3.2rem] h-[1px] bg-[#E8341A]" />
            <span className="font-['Inter'] text-[1.1rem] font-bold tracking-[0.12em] uppercase text-white/25">
              Crafting in the dark since 2019
            </span>
          </div>
        </div>

        {/* Links grid */}
        <div className="flex gap-[7rem] max-[900px]:gap-[4rem] max-[600px]:gap-[3rem]">
          <div className="ftr__col">
            <span className="block font-['Inter'] text-[1.1rem] font-bold tracking-[0.14em] uppercase text-white/25 mb-[2.4rem]">
              Navigate
            </span>
            <nav className="flex flex-col gap-[1.2rem]">
              {NAV.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="font-['Inter'] text-[1.4rem] font-medium tracking-[0.04em] uppercase text-white/50 hover:text-white transition-colors duration-200"
                  style={{ cursor: 'none', textDecoration: 'none' }}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="ftr__col">
            <span className="block font-['Inter'] text-[1.1rem] font-bold tracking-[0.14em] uppercase text-white/25 mb-[2.4rem]">
              Follow
            </span>
            <nav className="flex flex-col gap-[1.2rem]">
              {SOCIAL.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="font-['Inter'] text-[1.4rem] font-medium tracking-[0.04em] uppercase text-white/50 hover:text-white transition-colors duration-200"
                  style={{ cursor: 'none', textDecoration: 'none' }}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ─────────────────────────── */}
      <div className="border-t border-white/[0.07] px-[5vw] py-[2.8rem] flex items-center justify-between max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-[1rem]">
        <span className="font-['Inter'] text-[1.1rem] font-normal tracking-[0.06em] text-white/20">
          © {new Date().getFullYear()} NOIRSUNLABS. All rights reserved.
        </span>
        <div className="flex items-center gap-[2rem]">
          <span className="font-['Inter'] text-[1.1rem] font-normal tracking-[0.06em] text-white/20">
            Privacy
          </span>
          <span className="text-white/10">·</span>
          <span className="font-['Inter'] text-[1.1rem] font-normal tracking-[0.06em] text-white/20">
            Terms
          </span>
        </div>
      </div>
    </footer>
  )
}
