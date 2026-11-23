import { useEffect, useRef, useState } from 'react'

const pad = (n) => String(n).padStart(2, '0')
const src = (name) => `${import.meta.env.BASE_URL}videos/${name}`

// Video + jonli taymkod belgisi. Ekrandan chiqqanda to'xtaydi.
export default function VideoBox({ name, poster, className = '', badgeTop = false, label, children }) {
  const ref = useRef(null)
  const [sec, setSec] = useState(0)

  useEffect(() => {
    const v = ref.current
    const onTime = () => setSec(Math.floor(v.currentTime))
    v.addEventListener('timeupdate', onTime)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.2 })
    io.observe(v)
    return () => { v.removeEventListener('timeupdate', onTime); io.disconnect() }
  }, [])

  return (
    <div className={`relative overflow-hidden border border-line bg-black ${className}`}>
      <video
        ref={ref}
        src={src(`${name}.mp4`)}
        poster={poster ? src(poster) : undefined}
        autoPlay muted loop playsInline preload="metadata"
        aria-label={label}
        className="block h-full w-full object-cover"
      />
      <div className={`absolute left-3 ${badgeTop ? 'top-3' : 'bottom-3'} flex items-center gap-2 whitespace-nowrap rounded-full bg-black/55 px-2.5 py-1.5 text-[13px] font-medium tabular-nums backdrop-blur`}>
        <i className="rec-dot h-2 w-2 rounded-full bg-acc" />
        00:{pad(Math.floor(sec / 60))}:{pad(sec % 60)} · HD · 30 fps
      </div>
      {children}
    </div>
  )
}
