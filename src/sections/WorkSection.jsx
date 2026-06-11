import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

// ── Project screenshots ───────────────────────────────────────────────────────
import imgKsheerabdhi from '../../assets/projects/ksherbidi.png'
import imgDaadis      from '../../assets/projects/daadis.png'
import imgSynergy     from '../../assets/projects/synergy.png'
import imgUrbanvana   from '../../assets/projects/urbanvana.png'
import imgNomadLane   from '../../assets/projects/nomads-lane.png'
import imgShalicon    from '../../assets/projects/shalicon.png'
import imgKultivated  from '../../assets/projects/kultivated-karats.png'

const PROJECTS = [
  {
    num: '01',
    title: 'Daadis',
    category: 'Food & Snacks / Brand',
    year: '2024',
    desc: 'A warm, nostalgic identity and site for a homemade-snacks label. Playful type and appetite-driven imagery sit alongside a shop built to convert.',
    url: 'https://www.daadis.in/',
    image: imgDaadis,
    accent: '#f0eeea',
    bg: 'radial-gradient(ellipse 80% 60% at 70% 50%, #f0eeea0a 0%, transparent 70%)',
  },
  {
    num: '02',
    title: 'Shalicon\nInfra',
    category: 'Real Estate / Infrastructure',
    year: '2023',
    desc: 'A solid, confidence-building site for an infrastructure firm. Project showcases and capability highlights lead into a structured enquiry flow.',
    url: 'https://shaliconinfra.com/',
    image: imgShalicon,
    accent: '#f0eeea',
    bg: 'radial-gradient(ellipse 80% 60% at 70% 50%, #f0eeea0a 0%, transparent 70%)',
  },
  {
    num: '03',
    title: 'Urbanvana',
    category: 'AgriTech / E-Commerce',
    year: '2024',
    desc: 'An e-commerce platform for aeroponic home-grow towers. Clean product storytelling and fluid grids guide visitors along a considered path to purchase.',
    url: 'https://www.urbanvana.com/',
    image: imgUrbanvana,
    accent: '#E8341A',
    bg: 'radial-gradient(ellipse 80% 60% at 70% 50%, #1a0a0520 0%, transparent 70%)',
  },
  {
    num: '04',
    title: 'Synergy\nChemicals',
    category: 'Industrial / Corporate',
    year: '2023',
    desc: 'A precise, authoritative corporate presence for a chemicals manufacturer. A structured product catalogue sits within a credibility-first layout.',
    url: 'https://synergychemicals.in/',
    image: imgSynergy,
    accent: '#6EE7B7',
    bg: 'radial-gradient(ellipse 80% 60% at 70% 50%, #6ee7b70a 0%, transparent 70%)',
  },
  {
    num: '05',
    title: 'Nomad Lane',
    category: 'Travel / Product',
    year: '2024',
    desc: 'A sleek product narrative for travel goods. Cinematic scroll and crisp detailing tell a story that moves the traveller from glance to purchase.',
    url: 'https://nomad-lane.vercel.app/',
    image: imgNomadLane,
    accent: '#7DD3FC',
    bg: 'radial-gradient(ellipse 80% 60% at 70% 50%, #7dd3fc0a 0%, transparent 70%)',
  },
  {
    num: '06',
    title: 'Kultivated\nKarats',
    category: 'Jewellery / Luxury',
    year: '2024',
    desc: 'A luxe, jewel-toned experience for a fine-jewellery house. Gallery-grade product framing sets an unhurried, premium browsing rhythm.',
    url: 'https://kultivatedkarats.com/',
    image: imgKultivated,
    accent: '#E8341A',
    bg: 'radial-gradient(ellipse 80% 60% at 70% 50%, #1a0a0520 0%, transparent 70%)',
  },
  {
    num: '07',
    title: 'Ksheerabdhi',
    category: 'Finance / Corporate',
    year: '2024',
    desc: 'A clean, trust-first website for a financial firm. Clear service pages and a credibility-led layout make a considered industry feel approachable.',
    url: 'https://www.ksheerabdhi.in/',
    image: imgKsheerabdhi,
    accent: '#E8341A',
    bg: 'radial-gradient(ellipse 80% 60% at 70% 50%, #1a0a0520 0%, transparent 70%)',
  },
]

export default function WorkSection() {
  const sectionRef = useRef(null)
  const trackRef   = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const track   = trackRef.current
    if (!section || !track) return
    let ctx

    const setup = () => {
      ctx = gsap.context(() => {
        /*
         * Mobile (≤768px): horizontal pinned scroll doesn't work on touch /
         * narrow screens, so panels are CSS-restacked into a vertical column
         * (see index.css). Here we just clear any inline height/transform the
         * desktop path may have set, and reveal each panel with a simple fade.
         */
        const isMobile = window.matchMedia('(max-width: 768px)').matches

        if (isMobile) {
          section.style.height = 'auto'
          gsap.set(track, { x: 0, width: '100%' })

          const label = section.querySelector('.wrk__label')
          const badge = section.querySelector('.wrk__badge')
          gsap.set([label, badge], { y: -16, opacity: 0 })
          gsap.to([label, badge], {
            y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', stagger: 0.1,
            scrollTrigger: { trigger: section, start: 'top 85%', once: true },
          })

          track.querySelectorAll('.wrk__panel').forEach((panel) => {
            const content = panel.querySelector('.wrk__content')
            const visual  = panel.querySelector('.wrk__visual')
            gsap.set([content, visual], { y: 40, opacity: 0 })
            gsap.to([visual, content], {
              y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.1,
              scrollTrigger: { trigger: panel, start: 'top 82%', once: true },
            })
          })
          return
        }

        // Set section height to give correct scroll distance
        const updateHeight = () => {
          section.style.height = `calc(${(PROJECTS.length - 1) * 100}vw + 100vh)`
        }
        updateHeight()

        const tween = gsap.to(track, {
          x: () => -(track.scrollWidth - window.innerWidth),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${track.scrollWidth - window.innerWidth}`,
            scrub: 1.2,
            invalidateOnRefresh: true,
            onRefresh: updateHeight,
          },
        })

        // Fade in the header elements once
        const label = section.querySelector('.wrk__label')
        const badge = section.querySelector('.wrk__badge')
        gsap.set([label, badge], { y: -16, opacity: 0 })
        gsap.to([label, badge], {
          y: 0, opacity: 1, duration: 0.7, ease: 'power2.out', stagger: 0.1,
          scrollTrigger: { trigger: section, start: 'top 80%', once: true },
        })

        // Per-panel content reveal as horizontal travel brings it into range
        const panels = track.querySelectorAll('.wrk__panel')
        panels.forEach((panel, i) => {
          const content = panel.querySelector('.wrk__content')
          const visual  = panel.querySelector('.wrk__visual')
          gsap.set(content, { y: 50, opacity: 0 })
          gsap.set(visual,  { scale: 1.08, opacity: 0 })

          const progress = i / (PROJECTS.length - 1)
          ScrollTrigger.create({
            trigger: section,
            start: () => {
              const dist = track.scrollWidth - window.innerWidth
              return `top+=${dist * progress * 0.65} top`
            },
            once: true,
            onEnter: () => {
              gsap.to(content, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' })
              gsap.to(visual,  { scale: 1, opacity: 1, duration: 1.1, ease: 'power3.out', delay: 0.1 })
            },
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
      id="work"
      className="relative bg-[#000]"
      aria-label="Selected Work"
    >
      <div className="sticky top-0 h-screen overflow-hidden max-[768px]:static max-[768px]:h-auto max-[768px]:overflow-visible">

        {/* ── Fixed header ─────────────────────────── */}
        <div className="wrk__label absolute top-[3.2rem] left-[5vw] z-10 max-[768px]:py-[3rem]">
          <span className="font-['Inter'] text-[1.2rem] font-bold tracking-[0.14em] uppercase text-white/35">
            Selected Work
          </span>
        </div>
        <div className="wrk__badge absolute top-[3.2rem] right-[5vw] z-10 flex items-center bg-[#E8341A] rounded-md overflow-hidden">
          <span className="font-['Inter'] text-[1.4rem] font-bold tracking-[0.12em] uppercase text-white whitespace-nowrap py-[1.8rem] pr-[2.8rem] pl-[3.2rem] max-[900px]:text-[1.1rem] max-[900px]:py-[1.2rem] max-[900px]:px-[1.6rem]">
            Our Recent Projects
          </span>
          <span className="font-['Inter'] text-[2.6rem] font-extrabold text-white border-l border-white/35 py-[1.4rem] px-[2.8rem] tracking-[0.04em] max-[900px]:text-[2rem] max-[900px]:py-[1.1rem] max-[900px]:px-[1.8rem]">
            04
          </span>
        </div>

        {/* ── Horizontal track ─────────────────────── */}
        <div
          ref={trackRef}
          className="flex h-full will-change-transform max-[768px]:flex-col max-[768px]:!w-full max-[768px]:h-auto max-[768px]:pt-[7rem]"
          style={{ width: `${PROJECTS.length * 100}vw` }}
        >
          {PROJECTS.map((p) => (
            <div
              key={p.num}
              className="wrk__panel relative flex-shrink-0 w-screen h-full bg-[#080808] flex items-center px-[5vw] max-[768px]:w-full max-[768px]:h-auto max-[768px]:flex-col max-[768px]:items-stretch max-[768px]:py-[5rem] max-[768px]:gap-[3rem] max-[768px]:border-b max-[768px]:border-white/[0.06]"
            >
              {/* Subtle bg glow */}
              <div className="absolute inset-0 pointer-events-none" style={{ background: p.bg }} />

              {/* ── Content left ───────────────────── */}
              <div className="wrk__content relative z-[2] flex flex-col gap-[2.4rem] max-w-[54rem] max-[768px]:max-w-full max-[768px]:gap-[1.8rem]">
                <div className="flex items-center gap-[1.8rem] flex-wrap">
                  <span className="font-['Inter'] text-[1.2rem] font-bold tracking-[0.14em] uppercase text-white/30">
                    {p.num}
                  </span>
                  <span className="font-['Inter'] text-[1.1rem] font-bold tracking-[0.12em] uppercase py-[0.6rem] px-[1.4rem] border border-white/15 text-white/45 rounded-sm">
                    {p.category}
                  </span>
                  <span className="font-['Inter'] text-[1.2rem] font-bold tracking-[0.12em] uppercase text-white/30 ml-auto">
                    {p.year}
                  </span>
                </div>

                <h3
                  className="font-['Inter'] text-[clamp(4.5rem,6.5vw,9rem)] font-black tracking-[-0.04em] uppercase text-white leading-[0.88] whitespace-pre-line"
                  style={{ color: '#fff' }}
                >
                  {p.title}
                </h3>

                <p className="font-['Inter'] text-[1.5rem] font-normal text-white/50 leading-[1.7] max-w-[42rem]">
                  {p.desc}
                </p>

                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-[1.4rem] mt-[0.8rem] group"
                  style={{ cursor: 'none', textDecoration: 'none' }}
                >
                  <div
                    className="w-[5rem] h-[5rem] rounded-full border flex items-center justify-center group-hover:scale-105 transition-all duration-300 shrink-0"
                    style={{ borderColor: `${p.accent}50`, background: `${p.accent}10` }}
                  >
                    <span className="text-[1.6rem] group-hover:translate-x-[2px] transition-transform duration-300" style={{ color: p.accent }}>→</span>
                  </div>
                  <span className="font-['Inter'] text-[1.3rem] font-bold tracking-[0.12em] uppercase text-white/60 group-hover:text-white transition-colors duration-300">
                    View Project
                  </span>
                </a>
              </div>

              {/* ── Visual right — live-site screenshot ─── */}
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${p.title.replace('\n', ' ')} live site`}
                className="wrk__visual group absolute right-[5vw] top-1/2 -translate-y-1/2 w-[38vw] h-[62vh] rounded-sm overflow-hidden block max-[900px]:w-[42vw] max-[900px]:opacity-[0.6] max-[768px]:static max-[768px]:!opacity-100 max-[768px]:translate-y-0 max-[768px]:w-full max-[768px]:h-[52vw] max-[768px]:order-[-1] max-[768px]:pointer-events-auto"
                style={{ border: `1px solid ${p.accent}30`, cursor: 'none' }}
              >
                {/* Grid pattern backdrop (shows while image loads) */}
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `linear-gradient(${p.accent}09 1px, transparent 1px), linear-gradient(90deg, ${p.accent}09 1px, transparent 1px)`,
                    backgroundSize: '4.8rem 4.8rem',
                  }}
                />
                {/* Ghost number behind */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span
                    className="font-['Inter'] font-black leading-none select-none"
                    style={{ fontSize: 'clamp(18rem,28vw,36rem)', letterSpacing: '-0.08em', color: `${p.accent}0d` }}
                  >
                    {p.num}
                  </span>
                </div>

                {/* The screenshot */}
                <img
                  src={p.image}
                  alt={`${p.title.replace('\n', ' ')} website screenshot`}
                  loading="lazy"
                  draggable="false"
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                />

                {/* Hover overlay tint + label */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `linear-gradient(to top, ${p.accent}22, transparent 55%)` }}
                />
                <div className="absolute bottom-[2rem] left-[2rem] flex items-center gap-[1rem] opacity-0 translate-y-[8px] group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 pointer-events-none">
                  <span className="font-['Inter'] text-[1.1rem] font-bold tracking-[0.14em] uppercase text-white">
                    Visit Live Site
                  </span>
                  <span className="text-white text-[1.3rem]">↗</span>
                </div>
              </a>
            </div>
          ))}
        </div>

        {/* ── Progress dots ─────────────────────────── */}
        <div className="absolute bottom-[3.2rem] left-[5vw] flex items-center gap-[0.8rem] max-[768px]:hidden">
          {PROJECTS.map((_, i) => (
            <div key={i} className="w-[2rem] h-[2px] bg-white/20 rounded-full" />
          ))}
        </div>

        {/* ── Scroll hint ───────────────────────────── */}
        <div className="absolute bottom-[2.8rem] right-[5vw] flex items-center gap-[1rem] max-[768px]:hidden">
          <span className="font-['Inter'] text-[1.1rem] font-bold tracking-[0.14em] uppercase text-white/20">
            Scroll
          </span>
          <span className="text-white/20 text-[1.4rem]">→</span>
        </div>
      </div>
    </section>
  )
}
