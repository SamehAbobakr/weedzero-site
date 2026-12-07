import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'
import LangToggle from './LangToggle.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { ROUTES } from '../data/routes.js'

export default function Navbar() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container navbar__inner">
        <Logo />
        <nav id="main-nav" className="navbar__links" aria-label={t.mainNav}>
          {ROUTES.map((r) => (
            <NavLink key={r.path} to={r.path} end={r.path === '/'}>
              {t.nav[r.key]}
            </NavLink>
          ))}
        </nav>
        <div className="navbar__actions">
          <LangToggle />
          <button type="button" className="icon-btn navbar__burger" aria-expanded={open} aria-controls="main-nav" aria-label={open ? t.closeMenu : t.menu} onClick={() => setOpen((v) => !v)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
