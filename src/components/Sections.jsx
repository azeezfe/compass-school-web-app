import { useState } from 'react'
import { AUDIENCE, CURRICULUM, FACTS, FAQ, OUTCOMES, SUBJECTS, TEACHERS, WHY } from '../data'
import Icon3D from './Icon3D'
import LeadForm from './LeadForm'
import VideoBox from './VideoBox'

const num = (i) => String(i + 1).padStart(2, '0')

function Two({ left, children, id }) {
  return (
    <section id={id} className="section">
      <div className="wrap grid grid-cols-1 items-start gap-[clamp(28px,5vw,72px)] md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
        <div className="md:sticky md:top-24">{left}</div>
        <div>{children}</div>
      </div>
    </section>
  )
}

// Raqam + 3D ikonka bilan ro'yxat
function IconList({ items }) {
  return (
    <ul className="m-0 list-none p-0">
      {items.map((it, i) => (
        <li key={it.t} data-tilt className="grid grid-cols-[64px_minmax(0,1fr)] items-start gap-4 border-b border-line py-5 first:pt-0 sm:grid-cols-[76px_minmax(0,1fr)]">
          <div className="relative">
            <Icon3D name={it.icon} size={58} theme={i % 3 === 1 ? 'sand' : 'ember'} />
            <span className="absolute -right-1 -top-1.5 rounded-full border border-line bg-bg px-1.5 text-[11px] font-semibold text-acc">{num(i)}</span>
          </div>
          <div className="pt-1.5">
            <b className="mb-1 block text-[19px] font-semibold">{it.t}</b>
            <span className="text-mute">{it.d}</span>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function Formats() {
  return (
    <section id="fanlar" className="section">
      <div className="wrap">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div><span className="label">Fanlar</span><h2 className="h2">Imtihonning qaysi qismlariga <em className="em">tayyorlanasiz?</em></h2></div>
          <p className="max-w-[420px] text-mute">Prezident maktablariga kirish imtihoni ikki bosqichda o‘tadi va asosan shu uch yo‘nalishni tekshiradi.</p>
        </div>
        <div className="-mx-[max(5vw,18px)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[max(5vw,18px)] pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {SUBJECTS.map((s, i) => (
            <figure key={s.title} data-tilt className="panel m-0 w-[72vw] max-w-[300px] flex-none snap-start overflow-hidden md:w-auto md:max-w-none">
              <VideoBox name={s.video} poster={`poster_m${i + 1}.jpg`} badgeTop label={s.title} className="aspect-[4/5] border-0 border-b [&_video]:object-[center_39%]" />
              <figcaption className="flex items-center justify-between gap-3 p-4">
                <div>
                  <em className="em block text-[26px] leading-none">{s.title}</em>
                  <span className="mt-1.5 block text-sm text-mute">{s.text}</span>
                </div>
                <Icon3D name={s.icon} size={52} theme={['ember', 'sand', 'slate'][i]} />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Audience() {
  return (
    <Two left={<h2 className="h2">Bu kurs sizga mos, <em className="em">agar…</em></h2>}>
      <IconList items={AUDIENCE} />
      <p className="mt-7 text-[19px] font-semibold">Oldindan kuchli tayyorgarlik shart emas — boshlang‘ich darajani bepul testda aniqlaymiz.</p>
    </Two>
  )
}

export function Why() {
  return (
    <section className="section">
      <div className="wrap">
        <span className="label">Nega erta boshlash kerak</span>
        <h2 className="h2">Har bir o‘ringa <em className="em">~20 nafar</em> da’vogar</h2>
        <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
          {WHY.map((w, i) => (
            <div key={w.t} data-tilt className="panel group p-6 transition hover:-translate-y-1 hover:border-acc/40">
              <div className="mb-6 flex items-start justify-between">
                <Icon3D name={w.icon} size={72} theme={['ember', 'slate', 'sand'][i]} />
                <span className="text-[15px] font-semibold text-acc">{num(i)}</span>
              </div>
              <h3 className="mb-2.5 text-[22px] font-semibold">{w.t}</h3>
              <p className="text-mute">{w.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Curriculum() {
  return (
    <Two id="dastur" left={<><span className="label">Kursda</span><h2 className="h2">Nimalarni <em className="em">o‘rganasiz?</em></h2></>}>
      <IconList items={CURRICULUM} />
      <a className="btn mt-7" href="#form-top">To‘liq dasturni Telegram’da olish</a>
    </Two>
  )
}

export function Format() {
  return (
    <Two id="format" left={<><span className="label">Format</span><h2 className="h2">Kurs qanday <em className="em">o‘tadi?</em></h2></>}>
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {FACTS.map((f, i) => (
          <div key={f.big} data-tilt className="panel flex flex-col gap-3 p-4 sm:p-6">
            <Icon3D name={f.icon} size={52} theme={i % 2 ? 'sand' : 'ember'} />
            <div>
              <b className="block text-[clamp(24px,3vw,32px)] font-bold tracking-tight">{f.big}</b>
              <span className="text-[15px] text-mute">{f.small}</span>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[15px] text-mute">Guruh to‘lgach mashg‘ulotlar boshlanadi. Hozir ro‘yxatdan o‘tganlar navbatdagi guruhga birinchi bo‘lib yoziladi.</p>
    </Two>
  )
}

export function Teachers() {
  return (
    <section className="section">
      <div className="wrap">
        <span className="label">Ustozlar</span>
        <h2 className="h2">Har bir fanni <em className="em">o‘z mutaxassisi</em> o‘qitadi</h2>
        <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
          {TEACHERS.map((t) => (
            <div key={t.t} data-tilt className="panel flex items-center gap-4 p-5 md:flex-col md:items-start md:p-6">
              <Icon3D name={t.icon} size={72} theme={t.theme} />
              <div>
                <h3 className="text-[22px] font-semibold">{t.t}</h3>
                <span className="text-mute">{t.d}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[15px] text-mute">Ustozlar ismi, rasmi va tajribasi markaz ma’lumotlari bilan to‘ldiriladi.</p>
      </div>
    </section>
  )
}

export function Outcomes() {
  return (
    <Two left={<><span className="label">Natija</span><h2 className="h2">Kurs tugagach farzandingizda <em className="em">nima bo‘ladi?</em></h2></>}>
      <IconList items={OUTCOMES} />
      <p className="mt-4 text-[15px] text-mute">Natija darslarga qatnashish, uy vazifalari va mock imtihonlarda ishtirok etishga bog‘liq. Qabul kafolatlanmaydi — uni imtihon natijasi hal qiladi.</p>
    </Two>
  )
}

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <Two id="savollar" left={<h2 className="h2">Ko‘p beriladigan <em className="em">savollar</em></h2>}>
      {FAQ.map((f, i) => {
        const on = open === i
        return (
          <div key={f.q} className="border-b border-line">
            <button type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}
              className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-[19px] font-semibold">
              {f.q}
              <span className={`text-[26px] leading-none text-acc transition ${on ? 'rotate-45' : ''}`}>+</span>
            </button>
            <div className={`grid transition-all duration-300 ${on ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]'}`}>
              <p className="overflow-hidden text-mute">{f.a}</p>
            </div>
          </div>
        )
      })}
    </Two>
  )
}

export function Final() {
  return (
    <section className="section bg-[radial-gradient(120%_80%_at_80%_0%,rgba(255,106,61,.14),transparent_60%)]">
      <div className="wrap grid grid-cols-1 items-start gap-[clamp(28px,5vw,72px)] md:grid-cols-2">
        <div data-tilt>
          <Icon3D name="compass" size={96} />
          <p className="mb-3 mt-6 text-[15px] font-semibold text-acc">Birinchi qadam</p>
          <h2 className="h2">Bepul testdan <em className="em">qabulgacha</em></h2>
          <p className="mt-4 text-[17px] text-mute">Raqamingizni qoldiring — bepul kirish testi vaqti, to‘liq dastur va narxni Telegram’da yuboramiz.</p>
        </div>
        <LeadForm id="form-bottom" />
      </div>
    </section>
  )
}
