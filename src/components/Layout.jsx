import { useEffect, useState } from 'react'
import { CONTACT } from '../data'
import Icon3D from './Icon3D'

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 text-lg font-bold no-underline" data-tilt>
          <Icon3D name="compass" size={38} />
          Compass School
        </a>
        <nav className="hidden items-center gap-7 text-[15px] text-mute lg:flex">
          <a href="#fanlar" className="hover:text-ink">Fanlar</a>
          <a href="#dastur" className="hover:text-ink">Dastur</a>
          <a href="#format" className="hover:text-ink">Format</a>
          <a href="#savollar" className="hover:text-ink">Savollar</a>
        </nav>
        <div className="flex items-center gap-2">
          <a className="btn-ghost min-h-10 px-4 text-[15px]" href={CONTACT.phoneHref}>Qo‘ng‘iroq</a>
          <a className="btn hidden min-h-10 px-4 text-[15px] md:inline-flex" href="#form-top">Bepul test</a>
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  const items = [
    { icon: 'phone', label: CONTACT.phone, href: CONTACT.phoneHref },
    { icon: 'send', label: `@${CONTACT.telegram}`, href: `https://t.me/${CONTACT.telegram}` },
    { icon: 'camera', label: `@${CONTACT.instagram}`, href: `https://instagram.com/${CONTACT.instagram}` },
  ]
  return (
    <footer className="border-t border-line pb-28 pt-10 text-[15px] text-mute md:pb-12">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
        <span>© 2026 Compass School · {CONTACT.city}</span>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {items.map((i) => (
            <a key={i.icon} href={i.href} target={i.icon === 'phone' ? undefined : '_blank'} rel="noreferrer" data-tilt className="flex items-center gap-2 no-underline hover:text-ink">
              <Icon3D name={i.icon} theme="slate" size={30} /> {i.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export function StickyCta() {
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    const vis = new Set()
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)))
      setHidden(vis.size > 0)
    })
    document.querySelectorAll('#form-top, #form-bottom').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <div className={`fixed inset-x-3 bottom-3 z-30 transition duration-200 md:hidden ${hidden ? 'pointer-events-none translate-y-5 opacity-0' : ''}`}>
      <a href="#form-top" className="btn w-full shadow-[0_10px_30px_rgba(0,0,0,.5)]">Dastur va narxni olish</a>
    </div>
  )
}
