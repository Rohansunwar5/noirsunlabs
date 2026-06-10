import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PARAGRAPHS = [
  'In a culture obsessed with aesthetic, we chose substance and IRL learning.',
  "We weren't quiet… We were just busy. Producing. Scaling.",
  'Proving that good ideas move faster than posts.',
]

export default function CardReveal() {
  const sectionRef = useRef(null)
  const cardRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const card = cardRef.current
    if (!section || !card) return

    let ctx

    const setup = () => {
      ctx = gsap.context(() => {
        /*
         * Card starts at y:-20vh (above natural position), rotated -11°.
         * Sticky CSS keeps card at top:20vh once GSAP finishes.
         * Animation window: section top enters viewport bottom → section top
         * reaches 20% from top. Short window = card visibly drops quickly.
         */
        gsap.set(card, {
          y: '-20vh',
          rotate: -11,
          scale: 0.92,
          transformOrigin: 'center center',
        })

        gsap.to(card, {
          y: 0,
          rotate: 0,
          scale: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',  // section enters viewport
            end: 'top 20%',     // card lands at sticky rest (top:20vh)
            scrub: 1.2,
          },
        })
      })
    }

    document.fonts.ready.then(() => requestAnimationFrame(setup))
    return () => ctx?.revert()
  }, [])

  return (
    <section ref={sectionRef} className="card-reveal" aria-label="Our philosophy">
      <div ref={cardRef} className="card-reveal__card">
        <div className="card-reveal__inner">
          <span className="card-reveal__eyebrow">Why We Did It</span>
          {PARAGRAPHS.map((p, i) => (
            <p key={i} className="card-reveal__para">{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
