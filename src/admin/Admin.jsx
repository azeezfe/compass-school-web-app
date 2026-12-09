import { useCallback, useEffect, useMemo, useState } from 'react'
import { STATUSES, supabase, supabaseReady } from '../lib/supabase'
import Icon3D from '../components/Icon3D'

const STATUS_STYLE = {
  'yangi': 'bg-acc/15 text-acc border-acc/40',
  'bog‘lanildi': 'bg-sky-400/10 text-sky-300 border-sky-400/30',
  'testga yozildi': 'bg-amber-400/10 text-amber-300 border-amber-400/30',
  'o‘qishga yozildi': 'bg-emerald-400/10 text-emerald-300 border-emerald-400/30',
  'rad etdi': 'bg-white/5 text-mute border-line',
}
const PERIODS = [
  { k: 'all', t: 'Hammasi' },
  { k: 'today', t: 'Bugun' },
  { k: '7', t: '7 kun' },
  { k: '30', t: '30 kun' },
]

const dt = (s) => new Date(s).toLocaleString('uz-UZ', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
const phoneFmt = (p) => p?.replace(/^\+998(\d{2})(\d{3})(\d{2})(\d{2})$/, '+998 $1 $2 $3 $4') ?? ''
const startOfToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d }

function Badge({ s }) {
  return <span className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[12px] font-semibold ${STATUS_STYLE[s] || ''}`}>{s}</span>
}

/* ---------------- Kirish ---------------- */
function Login({ onDone }) {
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  const go = async (e) => {
    e.preventDefault()
    setBusy(true); setErr('')
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: pass })
    setBusy(false)
    if (error) return setErr('Email yoki parol noto‘g‘ri.')
    onDone()
  }

  return (
    <div className="grid min-h-dvh place-items-center p-5">
      <form onSubmit={go} className="panel w-full max-w-[380px] p-7">
        <div className="flex items-center gap-2.5 text-lg font-bold"><Icon3D name="compass" size={40} /> Compass School</div>
        <h1 className="mt-5 text-[24px] font-semibold">Admin panel</h1>
        <p className="mt-1 text-[15px] text-mute">Leadlarni ko‘rish uchun kiring</p>
        <input className="field mt-5" type="email" autoComplete="username" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="field mt-2.5" type="password" autoComplete="current-password" placeholder="Parol" value={pass} onChange={(e) => setPass(e.target.value)} required />
        <button className="btn mt-4 w-full" disabled={busy}>{busy ? 'Kirilmoqda…' : 'Kirish'}</button>
        <p role="alert" className="mt-2 min-h-5 text-sm text-acc2">{err}</p>
      </form>
    </div>
  )
}

/* ---------------- Lead kartasi (o'ng panel) ---------------- */
function LeadDrawer({ lead, onClose, onSaved, onDeleted }) {
  const [status, setStatus] = useState(lead.status)
  const [note, setNote] = useState(lead.admin_note || '')
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  useEffect(() => { setStatus(lead.status); setNote(lead.admin_note || ''); setMsg('') }, [lead])
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])

  const save = async () => {
    setSaving(true); setMsg('')
    const { data, error } = await supabase.from('leads')
      .update({ status, admin_note: note.trim() || null }).eq('id', lead.id).select().single()
    setSaving(false)
    if (error) return setMsg('Saqlanmadi: ' + error.message)
    onSaved(data); setMsg('Saqlandi ✓')
  }
  const del = async () => {
    if (!confirm(`${lead.parent_name} — leadni o‘chirasizmi? Qaytarib bo‘lmaydi.`)) return
    const { error } = await supabase.from('leads').delete().eq('id', lead.id)
    if (error) return setMsg('O‘chirilmadi: ' + error.message)
    onDeleted(lead.id)
  }

  const rows = [
    ['Ota-ona', lead.parent_name],
    ['Shahar', lead.city],
    ['Farzand', [lead.child_name, `${lead.child_age} yosh`, `${lead.grade}-sinf`].filter(Boolean).join(' · ')],
    ['Ingliz tili', lead.english],
    ['Format', lead.format],
    ['Qayerdan bildi', lead.source || '—'],
    ['Izoh', lead.comment || '—'],
    ['Kelgan vaqti', dt(lead.created_at)],
  ]
  const digits = lead.phone.replace(/\D/g, '')

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/60 backdrop-blur-[2px]" onClick={onClose}>
      <aside className="h-full w-full max-w-[440px] overflow-y-auto border-l border-line bg-bg2 p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[13px] text-mute">Lead #{lead.id}</p>
            <h2 className="mt-0.5 text-[22px] font-semibold">{lead.parent_name}</h2>
          </div>
          <button className="btn-ghost min-h-10 px-3.5" onClick={onClose} aria-label="Yopish">✕</button>
        </div>

        <a href={`tel:${lead.phone}`} className="mt-4 block rounded-[14px] border border-line bg-card p-3.5 text-[20px] font-semibold tabular-nums no-underline hover:border-acc">
          {phoneFmt(lead.phone)}
        </a>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          <a className="btn min-h-11" href={`tel:${lead.phone}`}>Qo‘ng‘iroq</a>
          <a className="btn-ghost min-h-11" href={`https://t.me/+${digits}`} target="_blank" rel="noreferrer">Telegram</a>
        </div>

        <dl className="mt-5 divide-y divide-line rounded-[14px] border border-line">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[120px_1fr] gap-3 px-3.5 py-2.5 text-[14px]">
              <dt className="text-mute">{k}</dt><dd className="break-words">{v}</dd>
            </div>
          ))}
        </dl>

        <p className="mb-2 mt-5 text-[14px] text-mute">Holati</p>
        <div className="flex flex-wrap gap-2">
          {STATUSES.map((s) => (
            <button key={s} type="button" onClick={() => setStatus(s)}
              className={`rounded-full border px-3 py-1.5 text-[13px] font-semibold transition ${status === s ? STATUS_STYLE[s] + ' ring-1 ring-current' : 'border-line text-mute hover:text-ink'}`}>
              {s}
            </button>
          ))}
        </div>

        <p className="mb-2 mt-5 text-[14px] text-mute">Admin izohi</p>
        <textarea className="field min-h-[96px] py-3 text-[15px]" maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Masalan: shanba 10:00 ga testga yozildi" />

        <button className="btn mt-3 w-full" onClick={save} disabled={saving}>{saving ? 'Saqlanmoqda…' : 'Saqlash'}</button>
        <p className="mt-2 min-h-5 text-sm text-mute">{msg}</p>
        <button className="mt-4 text-[13px] text-mute underline hover:text-acc2" onClick={del}>Leadni o‘chirish</button>
      </aside>
    </div>
  )
}

/* ---------------- Asosiy panel ---------------- */
function Dashboard({ email, onLogout }) {
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('all')
  const [period, setPeriod] = useState('all')
  const [open, setOpen] = useState(null)
  const [fresh, setFresh] = useState(new Set())

  const load = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase.from('leads').select('*').order('created_at', { ascending: false }).limit(5000)
    setLoading(false)
    if (error) return setError(error.message)
    setError(''); setLeads(data)
  }, [])

  useEffect(() => { load() }, [load])

  // Yangi lead tushganda darhol ko'rsatish
  useEffect(() => {
    const ch = supabase.channel('leads-live')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'leads' }, ({ new: l }) => {
        setLeads((xs) => (xs.some((x) => x.id === l.id) ? xs : [l, ...xs]))
        setFresh((s) => new Set(s).add(l.id))
        if (document.hidden) document.title = '● Yangi lead — Admin'
      })
      .subscribe()
    const vis = () => !document.hidden && (document.title = 'Compass School — Admin')
    document.addEventListener('visibilitychange', vis)
    return () => { supabase.removeChannel(ch); document.removeEventListener('visibilitychange', vis) }
  }, [])

  const inPeriod = useCallback((l) => {
    if (period === 'all') return true
    const from = period === 'today' ? startOfToday() : new Date(Date.now() - Number(period) * 864e5)
    return new Date(l.created_at) >= from
  }, [period])

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase()
    const sd = s.replace(/\D/g, '')
    return leads.filter((l) =>
      inPeriod(l) &&
      (status === 'all' || l.status === status) &&
      (!s || [l.parent_name, l.city, l.child_name].some((v) => v?.toLowerCase().includes(s)) || (sd.length >= 3 && l.phone.includes(sd))),
    )
  }, [leads, q, status, inPeriod])

  const stats = useMemo(() => {
    const t = startOfToday()
    const byS = (s) => leads.filter((l) => l.status === s).length
    return [
      { t: 'Jami leadlar', v: leads.length, icon: 'users' },
      { t: 'Bugun', v: leads.filter((l) => new Date(l.created_at) >= t).length, icon: 'calendar' },
      { t: 'Yangi (ishlanmagan)', v: byS('yangi'), icon: 'send' },
      { t: 'Testga yozildi', v: byS('testga yozildi'), icon: 'doc' },
      { t: 'O‘qishga yozildi', v: byS('o‘qishga yozildi'), icon: 'trophy' },
    ]
  }, [leads])

  const topCities = useMemo(() => {
    const m = {}
    leads.forEach((l) => { const c = l.city.trim(); m[c] = (m[c] || 0) + 1 })
    return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 5)
  }, [leads])

  const exportCsv = () => {
    const head = ['ID', 'Sana', 'Ota-ona', 'Telefon', 'Shahar', 'Farzand ismi', 'Yoshi', 'Sinf', 'Ingliz tili', 'Format', 'Qayerdan', 'Izoh', 'Holati', 'Admin izohi']
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
    const lines = shown.map((l) => [l.id, dt(l.created_at), l.parent_name, phoneFmt(l.phone), l.city, l.child_name, l.child_age, l.grade, l.english, l.format, l.source, l.comment, l.status, l.admin_note].map(esc).join(';'))
    const blob = new Blob(['﻿' + [head.map(esc).join(';'), ...lines].join('\r\n')], { type: 'text/csv;charset=utf-8' })
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `compass-leadlar-${new Date().toISOString().slice(0, 10)}.csv` })
    a.click(); URL.revokeObjectURL(a.href)
  }

  const openLead = (l) => {
    setOpen(l)
    setFresh((s) => { const n = new Set(s); n.delete(l.id); return n })
  }

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 px-[max(3vw,16px)]">
          <div className="flex items-center gap-2.5 font-bold"><Icon3D name="compass" size={34} /> Compass School <span className="rounded-full border border-line px-2 py-0.5 text-[12px] font-semibold text-mute">Admin</span></div>
          <div className="flex items-center gap-3 text-[14px] text-mute">
            <span className="hidden sm:inline">{email}</span>
            <button className="btn-ghost min-h-9 px-4 text-[14px]" onClick={onLogout}>Chiqish</button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-[max(3vw,16px)] py-6">
        <section className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {stats.map((s) => (
            <div key={s.t} className="panel flex items-center gap-3 p-4">
              <Icon3D name={s.icon} theme="slate" size={40} />
              <div><div className="text-[26px] font-bold leading-none tabular-nums">{s.v}</div><div className="mt-1 text-[13px] text-mute">{s.t}</div></div>
            </div>
          ))}
        </section>

        {topCities.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px] text-mute">
            Eng ko‘p shaharlar:
            {topCities.map(([c, n]) => (
              <button key={c} onClick={() => setQ(c)} className="rounded-full border border-line px-2.5 py-1 hover:border-ink hover:text-ink">{c} · {n}</button>
            ))}
          </div>
        )}

        <section className="mt-5 flex flex-wrap items-center gap-2.5">
          <input className="field max-w-[340px] flex-[1_1_240px]" placeholder="Qidirish: ism, telefon, shahar" value={q} onChange={(e) => setQ(e.target.value)} />
          <select className="field w-auto min-w-[170px]" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">Barcha holatlar</option>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <div className="flex rounded-full border border-line p-1">
            {PERIODS.map((p) => (
              <button key={p.k} onClick={() => setPeriod(p.k)} className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold ${period === p.k ? 'bg-card text-ink' : 'text-mute hover:text-ink'}`}>{p.t}</button>
            ))}
          </div>
          <div className="ml-auto flex gap-2">
            <button className="btn-ghost min-h-11 px-4 text-[14px]" onClick={load}>Yangilash</button>
            <button className="btn min-h-11 px-4 text-[14px]" onClick={exportCsv} disabled={!shown.length}>Excel’ga yuklash</button>
          </div>
        </section>

        {error && <p className="mt-4 rounded-[14px] border border-acc/40 bg-acc/10 p-3 text-[14px]">Xatolik: {error}</p>}

        <p className="mb-2 mt-5 text-[13px] text-mute">{loading ? 'Yuklanmoqda…' : `${shown.length} ta lead ko‘rsatilmoqda`}</p>

        {/* Kompyuter: jadval */}
        <div className="panel hidden overflow-x-auto md:block">
          <table className="w-full text-left text-[14px]">
            <thead className="border-b border-line text-[12px] uppercase tracking-wide text-mute">
              <tr>{['Sana', 'Ota-ona', 'Telefon', 'Shahar', 'Farzand', 'Ingliz', 'Format', 'Holati'].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {shown.map((l) => (
                <tr key={l.id} onClick={() => openLead(l)} className={`cursor-pointer border-b border-line/60 transition last:border-0 hover:bg-card ${fresh.has(l.id) ? 'bg-acc/5' : ''}`}>
                  <td className="whitespace-nowrap px-4 py-3 text-mute tabular-nums">{fresh.has(l.id) && <span className="rec-dot mr-1.5 inline-block h-2 w-2 rounded-full bg-acc" />}{dt(l.created_at)}</td>
                  <td className="px-4 py-3 font-semibold">{l.parent_name}</td>
                  <td className="whitespace-nowrap px-4 py-3 tabular-nums"><a href={`tel:${l.phone}`} onClick={(e) => e.stopPropagation()} className="no-underline hover:text-acc">{phoneFmt(l.phone)}</a></td>
                  <td className="px-4 py-3">{l.city}</td>
                  <td className="whitespace-nowrap px-4 py-3">{l.child_age} yosh · {l.grade}-sinf</td>
                  <td className="px-4 py-3 text-mute">{l.english}</td>
                  <td className="px-4 py-3 text-mute">{l.format}</td>
                  <td className="px-4 py-3"><Badge s={l.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && !shown.length && <p className="p-8 text-center text-mute">Hozircha lead yo‘q</p>}
        </div>

        {/* Telefon: kartalar */}
        <div className="grid gap-2.5 md:hidden">
          {shown.map((l) => (
            <button key={l.id} onClick={() => openLead(l)} className={`panel p-4 text-left ${fresh.has(l.id) ? 'border-acc/50' : ''}`}>
              <div className="flex items-start justify-between gap-2"><b className="text-[16px]">{l.parent_name}</b><Badge s={l.status} /></div>
              <div className="mt-1 tabular-nums">{phoneFmt(l.phone)}</div>
              <div className="mt-1.5 text-[13px] text-mute">{l.city} · {l.child_age} yosh · {l.grade}-sinf · {dt(l.created_at)}</div>
            </button>
          ))}
          {!loading && !shown.length && <p className="p-8 text-center text-mute">Hozircha lead yo‘q</p>}
        </div>
      </main>

      {open && (
        <LeadDrawer
          lead={open}
          onClose={() => setOpen(null)}
          onSaved={(u) => { setLeads((xs) => xs.map((x) => (x.id === u.id ? u : x))); setOpen(u) }}
          onDeleted={(id) => { setLeads((xs) => xs.filter((x) => x.id !== id)); setOpen(null) }}
        />
      )}
    </div>
  )
}

/* ---------------- Kirish nazorati ---------------- */
export default function Admin() {
  const [state, setState] = useState('loading') // loading | out | denied | in
  const [email, setEmail] = useState('')

  const check = useCallback(async () => {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) return setState('out')
    setEmail(session.user.email)
    const { data: ok } = await supabase.rpc('is_admin')
    setState(ok ? 'in' : 'denied')
  }, [])

  useEffect(() => {
    if (!supabaseReady) return
    check()
    const { data: sub } = supabase.auth.onAuthStateChange((e) => e === 'SIGNED_OUT' && setState('out'))
    return () => sub.subscription.unsubscribe()
  }, [check])

  const logout = () => supabase.auth.signOut()

  if (!supabaseReady) {
    return (
      <div className="grid min-h-dvh place-items-center p-5">
        <div className="panel max-w-[460px] p-7">
          <h1 className="text-[22px] font-semibold">Supabase ulanmagan</h1>
          <p className="mt-2 text-mute">Loyiha papkasida <code className="text-ink">.env</code> fayl yarating va <code className="text-ink">VITE_SUPABASE_URL</code> hamda <code className="text-ink">VITE_SUPABASE_ANON_KEY</code> ni yozing. Batafsil — README.</p>
        </div>
      </div>
    )
  }
  if (state === 'loading') return <div className="grid min-h-dvh place-items-center text-mute">Yuklanmoqda…</div>
  if (state === 'out') return <Login onDone={check} />
  if (state === 'denied') {
    return (
      <div className="grid min-h-dvh place-items-center p-5">
        <div className="panel max-w-[420px] p-7 text-center">
          <h1 className="text-[22px] font-semibold">Ruxsat yo‘q</h1>
          <p className="mt-2 text-mute">{email} admin ro‘yxatida emas. Bosh admin sizni Supabase’dagi <code className="text-ink">admins</code> jadvaliga qo‘shishi kerak.</p>
          <button className="btn-ghost mt-4 w-full" onClick={logout}>Chiqish</button>
        </div>
      </div>
    )
  }
  return <Dashboard email={email} onLogout={logout} />
}
