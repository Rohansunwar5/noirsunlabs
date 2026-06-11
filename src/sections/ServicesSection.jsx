import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    num: '01',
    title: 'Web Design',
    sub: 'UI / UX',
    desc: 'Pixel-perfect interfaces crafted to convert visitors into loyal clients.',
  },
  {
    num: '02',
    title: 'Development',
    sub: 'React / Next.js',
    desc: 'Performant, scalable code powering ambitious digital products.',
  },
  {
    num: '03',
    title: 'Brand Identity',
    sub: 'Visual Systems',
    desc: 'Cohesive visual languages that command attention and build lasting trust.',
  },
  {
    num: '04',
    title: 'Motion & Interaction',
    sub: 'GSAP / Animation',
    desc: 'Cinematic animations that elevate every touchpoint into a statement.',
  },
]

export default function ServicesSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    let ctx

    const setup = () => {
      ctx = gsap.context(() => {
        const label   = section.querySelector('.srv__label')
        const heading = section.querySelector('.srv__heading')
        const badge   = section.querySelector('.srv__badge')

        gsap.set([label, heading, badge], { y: 28, opacity: 0 })
        gsap.to([label, heading, badge], {
          y: 0, opacity: 1, duration: 0.85, ease: 'power3.out', stagger: 0.1,
          scrollTrigger: {
            trigger: section, start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        })

        section.querySelectorAll('.srv__divider').forEach((d) => {
          gsap.set(d, { scaleX: 0, transformOrigin: 'left center' })
          gsap.to(d, {
            scaleX: 1, duration: 1.1, ease: 'power3.out',
            scrollTrigger: { trigger: d, start: 'top 92%', toggleActions: 'play none none reverse' },
          })
        })

        section.querySelectorAll('.srv__row').forEach((row) => {
          const inner = row.querySelector('.srv__row-inner')
          gsap.set(inner, { yPercent: 105 })
          gsap.to(inner, {
            yPercent: 0, duration: 0.88, ease: 'power3.out',
            scrollTrigger: { trigger: row, start: 'top 88%', toggleActions: 'play none none reverse' },
          })
        })
      }, section)
    }

    document.fonts.ready.then(() => requestAnimationFrame(setup))
    return () => ctx?.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative bg-[#0c0c0c] pt-[11rem] pb-[10rem] px-[5vw]"
      aria-label="Services"
    >
      {/* ── Header ─────────────────────────────────── */}
      <div className="flex items-end justify-between mb-[5.5rem] max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-[2.4rem]">
        <div>
          <span className="srv__label block font-['Inter'] text-[1.2rem] font-bold tracking-[0.14em] uppercase text-white/35 mb-[2rem]">
            What We Do
          </span>
          <h2 className="srv__heading font-['Inter'] text-[clamp(4.2rem,7vw,9.5rem)] font-black tracking-[-0.03em] uppercase text-white leading-[0.9]">
            Services
          </h2>
        </div>
        <div className="srv__badge flex items-center bg-[#E8341A] rounded-md overflow-hidden">
          <span className="font-['Inter'] text-[1.4rem] font-bold tracking-[0.12em] uppercase text-white whitespace-nowrap py-[1.8rem] pr-[2.8rem] pl-[3.2rem] max-[900px]:text-[1.1rem] max-[900px]:py-[1.2rem] max-[900px]:px-[1.6rem]">
            Our Core Offerings
          </span>
          <span className="font-['Inter'] text-[2.6rem] font-extrabold text-white border-l border-white/35 py-[1.4rem] px-[2.8rem] tracking-[0.04em] max-[900px]:text-[2rem] max-[900px]:py-[1.1rem] max-[900px]:px-[1.8rem]">
            03
          </span>
        </div>
      </div>

      {/* ── Top Divider ────────────────────────────── */}
      <div className="srv__divider w-full h-[1px] bg-white/10" />

      {/* ── Rows ───────────────────────────────────── */}
      {SERVICES.map((s) => (
        <div key={s.num} className="srv__row overflow-hidden">
          <div className="srv__row-inner flex items-center gap-[2.5vw] py-[3rem] group cursor-none max-[600px]:py-[2.2rem] max-[600px]:flex-wrap max-[600px]:gap-[1.2rem]">
            <span className="font-['Inter'] text-[1.2rem] font-bold tracking-[0.12em] text-white/25 w-[5rem] shrink-0">
              {s.num}
            </span>
            <span className="flex-1 font-['Inter'] text-[clamp(3rem,5vw,7rem)] font-black tracking-[-0.03em] uppercase text-white leading-[0.92] group-hover:text-[#E8341A] transition-colors duration-300 min-w-0">
              {s.title}
            </span>
            <span className="font-['Inter'] text-[1.2rem] font-bold tracking-[0.12em] uppercase text-white/35 w-[14rem] shrink-0 max-[900px]:hidden">
              {s.sub}
            </span>
            <p className="font-['Inter'] text-[1.4rem] font-normal text-white/45 max-w-[26rem] text-right leading-[1.6] shrink-0 max-[900px]:hidden">
              {s.desc}
            </p>
            <span className="text-white/25 group-hover:text-[#E8341A] group-hover:translate-x-2 transition-all duration-300 text-[2.2rem] ml-[1rem] shrink-0">
              →
            </span>
          </div>
          <div className="srv__divider w-full h-[1px] bg-white/10" />
        </div>
      ))}
    </section>
  )
}
