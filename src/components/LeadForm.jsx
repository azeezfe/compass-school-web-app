import { useId, useState } from 'react'
import { CONTACT } from '../data'
import Icon3D from './Icon3D'

const fmt = (v) => {
  const d = v.replace(/\D/g, '').slice(0, 9)
  return [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean).join(' ')
}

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

export default function LeadForm({ id }) {
  const uid = useId()
  const [step, setStep] = useState(1)
  const [loc, setLoc] = useState('Toshkent shahrida')
  const [grade, setGrade] = useState('4')
  const [tel, setTel] = useState('')
  const [agree, setAgree] = useState(true)
  const [err, setErr] = useState('')
  const [copied, setCopied] = useState('')

  const msg = `Assalomu alaykum! Prezident maktabiga tayyorlov kursi dasturi va narxini yuboring.\nHudud: ${loc}\nFarzandim: ${grade}-sinf\nTel: +998 ${tel}`
  const tgLink = `https://t.me/${CONTACT.telegram}?text=${encodeURIComponent(msg)}`

  const submit = () => {
    if (tel.replace(/\D/g, '').length !== 9) return setErr('Raqamni to‘liq kiriting: 9 ta raqam.')
    if (!agree) return setErr('Davom etish uchun rozilik belgisini qo‘ying.')
    setErr(''); setStep(2)
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(msg); setCopied('Nusxalandi ✓') } catch { setCopied('Qo‘lda nusxalang') }
  }

  return (
    <div id={id} className="panel w-full p-[clamp(18px,3vw,28px)]">
      {step === 1 && (
        <form onSubmit={(e) => { e.preventDefault(); submit() }} noValidate>
          <h3 className="text-[22px] font-semibold leading-tight">Bepul kirish testiga yoziling</h3>
          <p className="mt-1 text-[15px] text-mute">Dastur va narxni Telegram’da yuboramiz</p>

          <p className="mb-2.5 mt-5 text-[15px] text-mute">Qayerdasiz?</p>
          <Seg name={`loc${uid}`} options={['Toshkent shahrida', 'Viloyatda']} value={loc} onChange={setLoc} cols={2} />

          <p className="mb-2.5 mt-5 text-[15px] text-mute">Farzandingiz nechanchi sinfda?</p>
          <Seg name={`gr${uid}`} options={['3', '4', '5', '6']} value={grade} onChange={setGrade} cols={4} />

          <p className="mb-2.5 mt-5 text-[15px] text-mute">Telefon raqamingiz</p>
          <label className="flex min-h-[52px] items-center rounded-[14px] border border-line bg-card px-3.5 focus-within:border-acc">
            <b className="mr-2 font-semibold">+998</b>
            <input
              type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="90 123 45 67"
              value={tel} onChange={(e) => setTel(fmt(e.target.value))} aria-label="Telefon raqami"
              className="min-h-[50px] flex-1 bg-transparent text-[17px] font-medium tabular-nums outline-none placeholder:text-mute/60"
            />
          </label>

          <label className="my-4 flex items-start gap-2.5 text-[13px] text-mute">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-px h-[18px] w-[18px] flex-none accent-acc" />
            <span>Shaxsiy ma’lumotlarim maxfiylik siyosatiga muvofiq qayta ishlanishiga roziman</span>
          </label>

          <button type="submit" className="btn w-full">Dastur va narxni olish</button>
          <p role="alert" className="mt-2 min-h-5 text-sm text-acc2">{err}</p>
        </form>
      )}

      {step === 2 && (
        <div data-tilt>
          <div className="flex items-center gap-3">
            <Icon3D name="send" size={52} />
            <h3 className="text-[22px] font-semibold">Oxirgi qadam</h3>
          </div>
          <p className="mt-3 text-[15px] text-mute">Telegram’da tayyor xabar ochiladi — faqat <b className="text-ink">“Yuborish”</b>ni bosing.</p>
          <div className="my-4 whitespace-pre-line rounded-[14px] border border-dashed border-line bg-card p-3.5 text-[15px]">{msg}</div>
          <div className="flex flex-wrap gap-2">
            <a className="btn flex-[1_1_180px]" href={tgLink} target="_blank" rel="noreferrer">Telegram’ni ochish</a>
            <button type="button" className="btn-ghost flex-[1_1_180px]" onClick={copy}>{copied || 'Xabarni nusxalash'}</button>
          </div>
          <p className="mt-3 text-[13px] text-mute">Ochilmadimi? Telegram’da <b className="text-ink">@{CONTACT.telegram}</b> ni qidiring va xabarni yuboring.</p>
          <button type="button" className="btn-ghost mt-3.5 w-full" onClick={() => setStep(3)}>Yubordim</button>
        </div>
      )}

      {step === 3 && (
        <div data-tilt className="text-center">
          <Icon3D name="trophy" size={84} className="mx-auto" />
          <h3 className="mt-3 text-[26px] font-semibold">Rahmat!</h3>
          <p className="mt-2 text-mute">Menejer tez orada bog‘lanadi va bepul test vaqtini kelishib oladi. Onlayn guruh ochilsa, sizga birinchi bo‘lib xabar beramiz.</p>
          <a className="btn-ghost mt-4 w-full" href={`https://instagram.com/${CONTACT.instagram}`} target="_blank" rel="noreferrer">Instagram’da kuzatish</a>
        </div>
      )}
    </div>
  )
}
