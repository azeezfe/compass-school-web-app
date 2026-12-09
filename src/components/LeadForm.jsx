import { useId, useState } from 'react'
import { CONTACT } from '../data'
import { supabase, supabaseReady } from '../lib/supabase'
import Icon3D from './Icon3D'

const fmt = (v) => {
  const d = v.replace(/\D/g, '').slice(0, 9)
  return [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean).join(' ')
}

const CITIES = [
  'Toshkent', 'Olmaliq', 'Angren', 'Chirchiq', 'Ohangaron', 'Bekobod', 'Samarqand', 'Buxoro', 'Andijon',
  'Farg‘ona', 'Namangan', 'Qarshi', 'Termiz', 'Jizzax', 'Guliston', 'Navoiy', 'Urganch', 'Nukus', 'Qo‘qon', 'Marg‘ilon',
]
const AGES = ['8', '9', '10', '11', '12', '13']
const GRADES = ['3', '4', '5', '6', '7']
const ENGLISH = ['Boshlang‘ich', 'O‘rta', 'Yaxshi', 'Bilmayman']
const FORMATS = ['Offlayn', 'Onlayn', 'Farqi yo‘q']
const SOURCES = ['Instagram', 'Telegram', 'Tanishlardan', 'Maktabdan', 'Boshqa']

function Seg({ name, options, value, onChange, cols }) {
  return (
    <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>
      {options.map((o) => (
        <label key={o} className="relative">
          <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="peer absolute inset-0 opacity-0" />
          <span className="flex min-h-12 cursor-pointer items-center justify-center rounded-[14px] border border-line bg-card px-1.5 text-center text-[15px] font-medium transition peer-checked:border-acc peer-checked:bg-acc/10 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-acc">
            {o}
          </span>
        </label>
      ))}
    </div>
  )
}

const Q = ({ children, opt }) => (
  <p className="mb-2.5 mt-5 text-[15px] text-mute">
    {children} {opt && <span className="text-mute/60">(ixtiyoriy)</span>}
  </p>
)
const inputCls = 'min-h-[52px] w-full rounded-[14px] border border-line bg-card px-3.5 text-[17px] font-medium outline-none transition placeholder:text-mute/60 focus:border-acc'

export default function LeadForm({ id }) {
  const uid = useId()
  const [step, setStep] = useState(1)
  const [f, setF] = useState({
    age: '10', grade: '4', child_name: '', english: 'O‘rta',
    parent_name: '', city: '', format: 'Offlayn', source: '', tel: '', comment: '', hp: '',
  })
  const [agree, setAgree] = useState(true)
  const [err, setErr] = useState('')
  const [sending, setSending] = useState(false)
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: typeof v === 'string' ? v : v.target.value }))

  const msg = `Assalomu alaykum! Saytda ariza qoldirdim.\nIsm: ${f.parent_name}\nShahar: ${f.city}\nFarzandim: ${f.age} yosh, ${f.grade}-sinf\nTel: +998 ${f.tel}`
  const tgLink = `https://t.me/${CONTACT.telegram}?text=${encodeURIComponent(msg)}`

  const next = () => { setErr(''); setStep(2) }

  const submit = async () => {
    if (f.parent_name.trim().length < 2) return setErr('Ismingizni kiriting.')
    if (f.city.trim().length < 2) return setErr('Qaysi shahardan ekaningizni yozing.')
    if (f.tel.replace(/\D/g, '').length !== 9) return setErr('Raqamni to‘liq kiriting: 9 ta raqam.')
    if (!agree) return setErr('Davom etish uchun rozilik belgisini qo‘ying.')
    if (f.hp) return setStep(3) // bot
    if (!supabaseReady) return setErr('Forma hali ulanmagan. Iltimos, Telegram orqali yozing: @' + CONTACT.telegram)

    setErr(''); setSending(true)
    const { error } = await supabase.from('leads').insert({
      parent_name: f.parent_name.trim(),
      city: f.city.trim(),
      child_name: f.child_name.trim() || null,
      child_age: Number(f.age),
      grade: f.grade,
      english: f.english,
      format: f.format,
      source: f.source || null,
      phone: '+998' + f.tel.replace(/\D/g, ''),
      comment: f.comment.trim() || null,
    })
    setSending(false)
    if (error) return setErr('Yuborib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring.')
    setStep(3)
  }

  return (
    <div id={id} className="panel w-full p-[clamp(18px,3vw,28px)]">
      {step < 3 && (
        <div className="mb-4 flex items-center gap-2 text-[13px] text-mute">
          <span className={`h-1.5 flex-1 rounded-full ${step >= 1 ? 'bg-acc' : 'bg-line'}`} />
          <span className={`h-1.5 flex-1 rounded-full ${step >= 2 ? 'bg-acc' : 'bg-line'}`} />
          <span className="ml-1 tabular-nums">{step}/2</span>
        </div>
      )}

      {step === 1 && (
        <form onSubmit={(e) => { e.preventDefault(); next() }} noValidate>
          <h3 className="text-[22px] font-semibold leading-tight">Bepul kirish testiga yoziling</h3>
          <p className="mt-1 text-[15px] text-mute">Avval farzandingiz haqida</p>

          <Q>Farzandingiz necha yoshda?</Q>
          <Seg name={`age${uid}`} options={AGES} value={f.age} onChange={set('age')} cols={6} />

          <Q>Nechanchi sinfda o‘qiydi?</Q>
          <Seg name={`gr${uid}`} options={GRADES} value={f.grade} onChange={set('grade')} cols={5} />

          <Q>Ingliz tili darajasi</Q>
          <Seg name={`en${uid}`} options={ENGLISH} value={f.english} onChange={set('english')} cols={2} />

          <Q opt>Farzandingiz ismi</Q>
          <input className={inputCls} value={f.child_name} onChange={set('child_name')} maxLength={80} placeholder="Masalan, Sardor" aria-label="Farzand ismi" />

          <button type="submit" className="btn mt-5 w-full">Davom etish</button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={(e) => { e.preventDefault(); submit() }} noValidate>
          <h3 className="text-[22px] font-semibold leading-tight">Siz bilan qanday bog‘lanamiz?</h3>
          <p className="mt-1 text-[15px] text-mute">Menejer test vaqti va narxni aytadi</p>

          <Q>Ismingiz</Q>
          <input className={inputCls} value={f.parent_name} onChange={set('parent_name')} maxLength={80} autoComplete="name" placeholder="Ism Familiya" aria-label="Ismingiz" />

          <Q>Qaysi shahardansiz?</Q>
          <input className={inputCls} value={f.city} onChange={set('city')} maxLength={60} list={`cities${uid}`} autoComplete="address-level2" placeholder="Shahar yoki tuman nomini yozing" aria-label="Shahar" />
          <datalist id={`cities${uid}`}>{CITIES.map((c) => <option key={c} value={c} />)}</datalist>

          <Q>Qaysi format qulay?</Q>
          <Seg name={`fm${uid}`} options={FORMATS} value={f.format} onChange={set('format')} cols={3} />

          <Q>Telefon raqamingiz</Q>
          <label className="flex min-h-[52px] items-center rounded-[14px] border border-line bg-card px-3.5 focus-within:border-acc">
            <b className="mr-2 font-semibold">+998</b>
            <input
              type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="90 123 45 67"
              value={f.tel} onChange={(e) => set('tel')(fmt(e.target.value))} aria-label="Telefon raqami"
              className="min-h-[50px] flex-1 bg-transparent text-[17px] font-medium tabular-nums outline-none placeholder:text-mute/60"
            />
          </label>

          <Q opt>Biz haqimizda qayerdan eshitdingiz?</Q>
          <select className={`${inputCls} appearance-none`} value={f.source} onChange={set('source')} aria-label="Qayerdan eshitdingiz">
            <option value="">Tanlang</option>
            {SOURCES.map((s) => <option key={s}>{s}</option>)}
          </select>

          <Q opt>Savol yoki izoh</Q>
          <textarea className={`${inputCls} min-h-[84px] py-3 text-[15px]`} value={f.comment} onChange={set('comment')} maxLength={500} placeholder="Masalan, qaysi vaqtda qo‘ng‘iroq qilish qulay" aria-label="Izoh" />

          {/* bot tuzog'i — odamlarga ko'rinmaydi */}
          <input tabIndex={-1} autoComplete="off" value={f.hp} onChange={set('hp')} className="hidden" aria-hidden="true" />

          <label className="my-4 flex items-start gap-2.5 text-[13px] text-mute">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-px h-[18px] w-[18px] flex-none accent-acc" />
            <span>Shaxsiy ma’lumotlarim maxfiylik siyosatiga muvofiq qayta ishlanishiga roziman</span>
          </label>

          <div className="flex gap-2">
            <button type="button" className="btn-ghost px-5" onClick={() => { setErr(''); setStep(1) }}>Orqaga</button>
            <button type="submit" className="btn flex-1" disabled={sending}>{sending ? 'Yuborilmoqda…' : 'Arizani yuborish'}</button>
          </div>
          <p role="alert" className="mt-2 min-h-5 text-sm text-acc2">{err}</p>
        </form>
      )}

      {step === 3 && (
        <div data-tilt className="text-center">
          <Icon3D name="trophy" size={84} className="mx-auto" />
          <h3 className="mt-3 text-[26px] font-semibold">Arizangiz qabul qilindi!</h3>
          <p className="mt-2 text-mute">Menejer tez orada <b className="text-ink">+998 {f.tel}</b> raqamiga qo‘ng‘iroq qilib, bepul test vaqtini kelishib oladi.</p>
          <a className="btn mt-5 w-full" href={tgLink} target="_blank" rel="noreferrer">Telegram’da tezroq yozish</a>
          <a className="btn-ghost mt-2.5 w-full" href={`https://instagram.com/${CONTACT.instagram}`} target="_blank" rel="noreferrer">Instagram’da kuzatish</a>
        </div>
      )}
    </div>
  )
}
