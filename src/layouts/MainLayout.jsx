import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import BackToTop from '../components/BackToTop.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useSite } from '../lib/SiteContext.jsx'
import { isSupabaseConfigured } from '../services/content.js'

export default function MainLayout() {
  const { t } = useLang()
  const { settings } = useSite()
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <a className="skip" href="#content">{t.skip}</a>
      {(settings.is_demo_data || !isSupabaseConfigured) && (
        <div className="demo-banner" role="note">
          <strong>{t.demoBanner}</strong>
          {!isSupabaseConfigured && <span>{t.demoLocal}</span>}
        </div>
      )}
      <Navbar />
      <main id="content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
