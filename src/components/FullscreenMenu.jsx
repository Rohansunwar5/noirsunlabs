/**
 * FullscreenMenu — NOIRSUNLABS
 *
 * Premium full-screen split-reveal navigation.
 *
 *   • Three staggered backdrop panels wipe in from the right on open.
 *   • Huge nav links clip-reveal upward with a slight rotation, stagger.
 *   • Hovering a link cross-fades a framed image preview that lerp-follows
 *     the cursor — reusing existing site imagery (hero + project shots).
 *   • Clicking a link closes the menu and smooth-scrolls to its section.
 *
 * Class names use the `nsm__` (NoirSun Menu) namespace, matched 1:1 in
 * index.css. Respects prefers-reduced-motion, Escape-to-close, scroll lock.
 */

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'

// ── Preview imagery (reused from the existing site) ───────────────────────────
import imgHome     from '../../assets/hero-images/1718027632-home-hero-1.jpg'
import imgAbout    from '../../assets/hero-images/1736349810-shed-lotte-dongtan-2712_swoosh-edit-1.jpg'
import imgWork     from '../../assets/projects/urbanvana.png'
import imgServices from '../../assets/hero-images/1739806287-ulu-cliffhouse-img_2145.jpg'
import imgContact  from '../../assets/hero-images/1739810341-10842_29872.jpg'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(CustomEase)
}

// ── Nav items — `target` is a section id (or 'top') ───────────────────────────
const NAV_ITEMS = [
  { label: 'Home',       target: 'top',      image: imgHome,     idx: '01' },
  { label: 'About',      target: 'about',    image: imgAbout,    idx: '02' },
  { label: 'Work',       target: 'work',     image: imgWork,     idx: '03' },
  { label: 'Services',   target: 'services', image: imgServices, idx: '04' },
  { label: 'Contact',    target: 'contact',  image: imgContact,  idx: '05' },
]

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// ─────────────────────────────────────────────────────────────────────────────
export default function FullscreenMenu({ isOpen, onClose }) {
  const rootRef    = useRef(null)
  const previewRef = useRef(null)
  const previewPos = useRef({ x: 0, y: 0, tx: 0, ty: 0 })
  const rafRef     = useRef(null)

  // ── Custom ease (once) ────────────────────────────────────────────────────
  useEffect(() => {
    try {
      if (!gsap.parseEase('nsm-main')) {
        CustomEase.create('nsm-main', '0.65, 0.01, 0.05, 0.99')
      }
    } catch (e) { /* ease already exists */ }
  }, [])

  // ── Open / close timeline ─────────────────────────────────────────────────
  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const ease = gsap.parseEase('nsm-main') ? 'nsm-main' : 'power3.inOut'
    const reduce = prefersReducedMotion()

    const ctx = gsap.context(() => {
      const wrap    = root.querySelector('.nsm__wrap')
      const overlay = root.querySelector('.nsm__overlay')
      const panels  = root.querySelectorAll('.nsm__panel')
      const links   = root.querySelectorAll('.nsm__link')
      const close   = root.querySelector('.nsm__close')
      const fades   = root.querySelectorAll('[data-nsm-fade]')

      const tl = gsap.timeline()

      if (isOpen) {
        document.body.style.overflow = 'hidden'

        if (reduce) {
          tl.set(wrap, { display: 'block' })
            .set([overlay, ...panels, ...links, ...fades, close], { autoAlpha: 1, clearProps: 'transform' })
          return
        }

        tl.set(wrap, { display: 'block' })
          .fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 })
          .fromTo(panels,
            { xPercent: 102 },
            { xPercent: 0, duration: 0.7, stagger: 0.08, ease }, '<')
          .fromTo(close,
            { autoAlpha: 0, y: -12 },
            { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '<+=0.35')
          .fromTo(links,
            { yPercent: 130, rotate: 6, autoAlpha: 0 },
            { yPercent: 0, rotate: 0, autoAlpha: 1, duration: 0.85, stagger: 0.07, ease }, '<+=0.05')
          .fromTo(fades,
            { autoAlpha: 0, y: 20 },
            { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power2.out' }, '<+=0.25')
      } else {
        if (reduce) {
          gsap.set(wrap, { display: 'none' })
          document.body.style.overflow = ''
          return
        }

        tl.to(links, { yPercent: -40, autoAlpha: 0, duration: 0.3, stagger: 0.03, ease: 'power2.in' })
          .to([close, ...fades], { autoAlpha: 0, duration: 0.25 }, '<')
          .to(panels, { xPercent: 102, duration: 0.5, stagger: 0.05, ease }, '<')
          .to(overlay, { autoAlpha: 0, duration: 0.35 }, '<+=0.15')
          .set(wrap, { display: 'none' })
          .add(() => { document.body.style.overflow = '' })
      }
    }, root)

    return () => ctx.revert()
  }, [isOpen])

  // ── Image-preview lerp follow ─────────────────────────────────────────────
  useEffect(() => {
    if (!isOpen || prefersReducedMotion()) return
    const preview = previewRef.current
    if (!preview) return

    const onMove = (e) => {
      previewPos.current.tx = e.clientX
      previewPos.current.ty = e.clientY
    }

    const tick = () => {
      const p = previewPos.current
      p.x += (p.tx - p.x) * 0.12
      p.y += (p.ty - p.y) * 0.12
      preview.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%)`
      rafRef.current = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [isOpen])

  // ── Hover → swap preview image ────────────────────────────────────────────
  const showPreview = (image) => {
    const preview = previewRef.current
    if (!preview || prefersReducedMotion()) return
    const img = preview.querySelector('img')
    if (img) img.src = image
    gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'power3.out', overwrite: 'auto' })
  }
  const hidePreview = () => {
    const preview = previewRef.current
    if (!preview) return
    gsap.to(preview, { autoAlpha: 0, scale: 0.92, duration: 0.3, ease: 'power2.in', overwrite: 'auto' })
  }

  // ── Click → smooth-scroll to section, then close ──────────────────────────
  const handleNav = (e, target) => {
    e.preventDefault()
    onClose()

    const doScroll = () => {
      if (target === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      const el = document.getElementById(target)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    // Wait for the close timeline to release scroll lock before scrolling.
    setTimeout(doScroll, prefersReducedMotion() ? 0 : 650)
  }

  // ── Escape to close ───────────────────────────────────────────────────────
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && isOpen) onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  return (
    <div ref={rootRef}>
      <div className="nsm__wrap" aria-hidden={!isOpen}>

        {/* Click-to-close backdrop */}
        <div className="nsm__overlay" onClick={onClose} />

        {/* Staggered full-screen panels */}
        <div className="nsm__panels" aria-hidden="true">
          <div className="nsm__panel nsm__panel--1" />
          <div className="nsm__panel nsm__panel--2" />
          <div className="nsm__panel nsm__panel--3" />
        </div>

        {/* Floating image preview (lerp-follows cursor) */}
        <div ref={previewRef} className="nsm__preview" aria-hidden="true">
          <img src={imgHome} alt="" draggable="false" />
        </div>

        {/* Content */}
        <nav className="nsm__content" aria-label="Primary navigation">

          {/* Top bar */}
          <div className="nsm__topbar">
            <span className="nsm__brand" data-nsm-fade>
              NOIRSUN<span className="nsm__brand-dot">.</span>
            </span>
            <button
              className="nsm__close"
              onClick={onClose}
              aria-label="Close navigation"
              style={{ cursor: 'none' }}
            >
              <span className="nsm__close-label">Close</span>
              <span className="nsm__close-x" aria-hidden="true">×</span>
            </button>
          </div>

          {/* Nav links */}
          <ul className="nsm__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className="nsm__item">
                <span className="nsm__item-mask">
                  <a
                    href={item.target === 'top' ? '/' : `#${item.target}`}
                    className="nsm__link"
                    onClick={(e) => handleNav(e, item.target)}
                    onMouseEnter={() => showPreview(item.image)}
                    onMouseLeave={hidePreview}
                    style={{ cursor: 'none' }}
                  >
                    <span className="nsm__link-idx">{item.idx}</span>
                    <span className="nsm__link-text">{item.label}</span>
                    <span className="nsm__link-bg" aria-hidden="true" />
                  </a>
                </span>
              </li>
            ))}
          </ul>

          {/* Footer */}
          <div className="nsm__footer">
            <div className="nsm__footer-col" data-nsm-fade>
              <span className="nsm__footer-label">Say hello</span>
              <a
                href="mailto:rohansunwar5@gmail.com"
                className="nsm__footer-link"
                style={{ cursor: 'none' }}
              >
                rohansunwar5@gmail.com
              </a>
            </div>
            <div className="nsm__footer-col" data-nsm-fade>
              <span className="nsm__footer-label">Follow</span>
              <div className="nsm__footer-social">
                {['Twitter', 'Instagram', 'LinkedIn'].map((s) => (
                  <a key={s} href="#" style={{ cursor: 'none' }}>{s}</a>
                ))}
              </div>
            </div>
            <div className="nsm__footer-col" data-nsm-fade>
              <span className="nsm__footer-label">Studio</span>
              <span className="nsm__footer-text">Crafting in the dark<br />since 2019</span>
            </div>
          </div>
        </nav>
      </div>
    </div>
  )
}
