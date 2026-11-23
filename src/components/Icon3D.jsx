import { useEffect, useId, useRef } from 'react'

/*
  3D ikonka: yaltiroq yuz, pastga chiqib turgan qalinlik (extrusion),
  ichki yorug'lik qirrasi, yuqori "gloss", chuqurlikka ega belgi va soya.
  Ota karta ustida sichqoncha yurganda ikonka unga qarab egiladi.
*/

const THEMES = {
  ember: { f1: '#FFB08A', f2: '#FF6A3D', f3: '#D9441A', side: '#8F2A0F', glyph: '#FFFFFF', depth: '#9A3212', glow: 'rgba(255,106,61,.45)' },
  sand:  { f1: '#FFF6E8', f2: '#F2D6B2', f3: '#D3A877', side: '#7E5B37', glyph: '#3B2416', depth: '#FFFFFF', glow: 'rgba(242,214,178,.25)' },
  slate: { f1: '#6B7385', f2: '#3E4452', f3: '#272B34', side: '#121419', glyph: '#F4F1EA', depth: '#0A0B0E', glow: 'rgba(120,130,150,.25)' },
}

const G = {
  compass: <><circle cx="12" cy="12" r="8.5" /><path d="M12 5.8 14.6 12 12 18.2 9.4 12Z" /><circle cx="12" cy="12" r=".6" /></>,
  sigma: <path d="M17 5.5H7l6 6.5-6 6.5h10" />,
  book: <><path d="M3 6.5C5.5 5 8.5 5 12 7c3.5-2 6.5-2 9-.5V18c-2.5-1.5-5.5-1.5-9 .5-3.5-2-6.5-2-9-.5Z" /><path d="M12 7v11.5" /></>,
  bulb: <><path d="M9.5 17.5h5M10.5 20.5h3" /><path d="M12 3.5a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2.2h5.2c0-1 .4-1.7 1-2.2A6 6 0 0 0 12 3.5Z" /></>,
  pin: <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  calendar: <><rect x="4" y="5.5" width="16" height="15" rx="3" /><path d="M4 10.5h16M8.5 3v4M15.5 3v4" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  users: <><circle cx="9" cy="8.5" r="3.2" /><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" /><circle cx="16.8" cy="9" r="2.5" /><path d="M16.5 14c2.3 0 3.9 1.5 4.4 4.5" /></>,
  target: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.8" /><circle cx="12" cy="12" r="1.2" /></>,
  trophy: <><path d="M8 4h8v5a4 4 0 0 1-8 0Z" /><path d="M8 6H5.2a3 3 0 0 0 3 4M16 6h2.8a3 3 0 0 1-3 4M12 13v4M8.5 20.5h7M10 17h4" /></>,
  chart: <><path d="M4 20h16" /><path d="M7 16.5v-4M12 16.5V8M17 16.5V5" /></>,
  shield: <><path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6Z" /><path d="m9 12 2.2 2.2L15.5 10" /></>,
  send: <path d="M21 4 3 11.2l6.6 2.4L18 7.5l-6.3 7.6L17 20.5Z" />,
  phone: <path d="M6.5 3.5h3L11 8l-2 1.5a12 12 0 0 0 5.5 5.5L16 13l4.5 1.5v3a2 2 0 0 1-2.2 2C10.5 19 5 13.5 4.5 5.7a2 2 0 0 1 2-2.2Z" />,
  camera: <><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.8" /><circle cx="16.8" cy="7.2" r=".4" /></>,
  doc: <><path d="M7 3.5h7l4 4v13H7Z" /><path d="M14 3.5v4h4M10 12.5h5M10 16.5h5" /></>,
  puzzle: <path d="M5 8h3.5a2.2 2.2 0 1 1 4 0H16v3.5a2.2 2.2 0 1 1 0 4V19H12.5a2.2 2.2 0 1 0-4 0H5v-3.5a2.2 2.2 0 1 0 0-4Z" />,
  globe: <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5Z" /></>,
}

export default function Icon3D({ name = 'compass', theme = 'ember', size = 64, className = '' }) {
  const id = useId().replace(/:/g, '')
  const t = THEMES[theme] || THEMES.ember
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const host = el.closest('[data-tilt]') || el
    const tilt = el.querySelector('.tilt')
    const move = (e) => {
      const r = host.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      tilt.style.transform = `rotateX(${(-y * 22).toFixed(1)}deg) rotateY(${(x * 26).toFixed(1)}deg) translateZ(6px)`
    }
    const leave = () => { tilt.style.transform = '' }
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    return () => { host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave) }
  }, [])

  return (
    <span ref={ref} className={`icon3d inline-block shrink-0 ${className}`} style={{ width: size, height: size * 1.1 }} aria-hidden="true">
      <span className="tilt block h-full w-full" style={{ filter: `drop-shadow(0 10px 18px ${t.glow})` }}>
        <svg viewBox="0 0 80 88" width="100%" height="100%">
          <defs>
            <linearGradient id={`f${id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={t.f1} />
              <stop offset=".45" stopColor={t.f2} />
              <stop offset="1" stopColor={t.f3} />
            </linearGradient>
            <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor={t.side} />
              <stop offset=".5" stopColor={t.f3} />
              <stop offset="1" stopColor={t.side} />
            </linearGradient>
            <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity=".55" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <radialGradient id={`r${id}`} cx=".3" cy=".2" r=".9">
              <stop offset="0" stopColor="#fff" stopOpacity=".35" />
              <stop offset=".5" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <filter id={`b${id}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" /></filter>
          </defs>
          {/* soya */}
          <ellipse cx="40" cy="81" rx="27" ry="4.5" fill="#000" opacity=".55" filter={`url(#b${id})`} />
          {/* qalinlik */}
          <rect x="8" y="14" width="64" height="64" rx="19" fill={`url(#s${id})`} />
          {/* yuz */}
          <rect x="8" y="6" width="64" height="64" rx="19" fill={`url(#f${id})`} />
          <rect x="8" y="6" width="64" height="64" rx="19" fill={`url(#r${id})`} />
          <rect x="8.75" y="6.75" width="62.5" height="62.5" rx="18.3" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />
          {/* gloss */}
          <path d="M14 22c0-8 5-11 13-11h26c8 0 13 3 13 11-14 5-38 5-52 0Z" fill={`url(#g${id})`} />
          {/* belgi: chuqurlik + yuz */}
          <g transform="translate(16 14) scale(2)" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <g stroke={t.depth} strokeWidth="2.4" opacity=".55" transform="translate(0 1.1)">{G[name]}</g>
            <g stroke={t.glyph} strokeWidth="2.2">{G[name]}</g>
          </g>
        </svg>
      </span>
    </span>
  )
}
