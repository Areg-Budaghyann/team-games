import { ArrowUpRight, CheckCircle2, Mail, Phone, Send, TriangleAlert } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState, type ComponentType, type FormEvent, type ReactNode } from 'react'
import { SITE } from '../config/site'
import { useBooking } from '../context/booking'
import { GAMES } from '../data/games'
import { useI18n } from '../i18n/context'
import { cn, fmt } from '../lib/format'
import { TelegramIcon, WhatsAppIcon } from './ui/BrandIcons'
import { btn } from './ui/button'
import { Reveal } from './ui/Reveal'

type Status = { kind: 'ok' | 'err' | 'info'; text: string } | null
type FieldName = 'name' | 'company' | 'contact' | 'date' | 'people' | 'message'

const REQUIRED: FieldName[] = ['name', 'contact']

function Field({ label, htmlFor, required, children, full }: { label: string; htmlFor: string; required?: boolean; children: ReactNode; full?: boolean }) {
  return (
    <div className={cn('flex flex-col gap-2', full && 'sm:col-span-2')}>
      <label htmlFor={htmlFor} className="text-sm font-semibold text-text">
        {label}
        {required && <span className="text-brand" aria-hidden="true"> *</span>}
      </label>
      {children}
    </div>
  )
}

function Channel({ href, Icon, label, external }: { href: string; Icon: ComponentType<{ className?: string; size?: number }>; label: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener' } : {})}
      className="group glass flex items-center gap-4 rounded-2xl p-4 transition hover:bg-white/12"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-white">
        <Icon className="size-5" size={20} />
      </span>
      <span className="min-w-0 flex-1 truncate font-medium text-white">{label}</span>
      <ArrowUpRight className="size-5 text-white/40 transition group-hover:rotate-45 group-hover:text-white" aria-hidden="true" />
    </a>
  )
}

/** Секция «Оставьте заявку» — общая для главной и страниц игр */
export function ContactSection() {
  const { L, lang, game: gameText } = useI18n()
  const { game, setGame } = useBooking()
  const c = SITE.contacts
  const [values, setValues] = useState<Record<FieldName, string>>({ name: '', company: '', contact: '', date: '', people: '', message: '' })
  const [invalid, setInvalid] = useState<Set<FieldName>>(new Set())
  const [status, setStatus] = useState<Status>(null)
  const [sending, setSending] = useState(false)

  const set = (k: FieldName) => (e: { target: { value: string } }) => {
    const v = e.target.value
    setValues((s) => ({ ...s, [k]: v }))
    if (v.trim() && invalid.has(k)) setInvalid((s) => { const n = new Set(s); n.delete(k); return n })
  }

  const input = (name: FieldName, type: string, extra?: Record<string, string>) => {
    const ph = (L.contact.placeholders as Partial<Record<FieldName, string>>)[name]
    return (
      <input
        id={`f-${name}`}
        name={name}
        type={type}
        value={values[name]}
        onChange={set(name)}
        placeholder={ph}
        required={REQUIRED.includes(name)}
        aria-invalid={invalid.has(name) || undefined}
        className="input"
        {...extra}
      />
    )
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const bad = REQUIRED.filter((k) => !values[k].trim())
    setInvalid(new Set(bad))
    if (bad.length) {
      setStatus({ kind: 'err', text: L.contact.required })
      form.querySelector<HTMLElement>(`#f-${bad[0]}`)?.focus()
      return
    }

    const gameLabel = game === 'bundle' ? L.contact.gameBundle : game ? gameText(game).name : L.contact.gameAny
    const data = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()]))

    if (SITE.form.endpoint) {
      setSending(true)
      setStatus({ kind: 'info', text: L.contact.sending })
      try {
        const res = await fetch(SITE.form.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...data, game, gameLabel, lang, page: location.href }),
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        setValues({ name: '', company: '', contact: '', date: '', people: '', message: '' })
        setStatus({ kind: 'ok', text: L.contact.success })
      } catch {
        setStatus({ kind: 'err', text: fmt(L.contact.error, { email: c.email }) })
      } finally {
        setSending(false)
      }
      return
    }

    // Без сервера: открываем почтовую программу с готовым письмом
    const f = L.contact.fields
    const lines = [
      [f.name, data.name], [f.company, data.company], [f.contact, data.contact], [f.date, data.date],
      [f.people, data.people], [f.game, gameLabel], [f.message, data.message],
    ].filter(([, v]) => v)
    const subject = fmt(L.contact.mailSubject, { name: data.name })
    const body = lines.map(([k, v]) => `${k}: ${v}`).join('\n')
    window.location.href = `mailto:${c.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus({ kind: 'ok', text: fmt(L.contact.mailto, { email: c.email }) })
  }

  const channels = [
    c.phone && <Channel key="phone" href={`tel:${c.phone.replace(/[^\d+]/g, '')}`} Icon={Phone} label={c.phone} />,
    c.email && <Channel key="mail" href={`mailto:${c.email}`} Icon={Mail} label={c.email} />,
    c.telegram && <Channel key="tg" href={c.telegram} Icon={TelegramIcon} label="Telegram" external />,
    c.whatsapp && <Channel key="wa" href={c.whatsapp} Icon={WhatsAppIcon} label="WhatsApp" external />,
  ].filter(Boolean)

  const StatusIcon = status?.kind === 'ok' ? CheckCircle2 : status?.kind === 'err' ? TriangleAlert : null

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-ink py-24 text-white md:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 -left-40 size-[34rem] rounded-full bg-[var(--accent)] opacity-30 blur-[130px]" />
        <div className="absolute -right-40 bottom-0 size-[30rem] rounded-full bg-[#7C5CFF] opacity-30 blur-[130px]" />
        <div className="grid-dark absolute inset-0" />
        <div className="noise absolute inset-0" />
      </div>

      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow eyebrow--light">{L.contact.eyebrow}</p>
          <h2 id="contact-title" className="mt-4 font-display text-[clamp(2.2rem,1.4rem+3vw,4rem)] leading-[1.05] font-bold tracking-tight">
            {L.contact.title}
          </h2>
          <p className="mt-5 max-w-md text-lg text-white/65">{L.contact.text}</p>
          <p className="mt-10 mb-4 text-sm font-semibold tracking-[0.14em] text-white/45 uppercase">{L.contact.channels}</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">{channels}</div>
        </Reveal>

        <Reveal delay={0.1}>
          <form noValidate onSubmit={onSubmit} className="grid gap-5 rounded-4xl bg-white p-6 text-text shadow-[0_40px_100px_-30px_rgb(0_0_0/0.7)] sm:grid-cols-2 md:p-10">
            <Field label={L.contact.fields.name} htmlFor="f-name" required>{input('name', 'text', { autoComplete: 'name' })}</Field>
            <Field label={L.contact.fields.company} htmlFor="f-company">{input('company', 'text', { autoComplete: 'organization' })}</Field>
            <Field label={L.contact.fields.contact} htmlFor="f-contact" required>{input('contact', 'text', { autoComplete: 'email' })}</Field>
            <Field label={L.contact.fields.date} htmlFor="f-date">{input('date', 'date')}</Field>
            <Field label={L.contact.fields.people} htmlFor="f-people">{input('people', 'number', { min: '1', inputMode: 'numeric' })}</Field>
            <Field label={L.contact.fields.game} htmlFor="f-game">
              <select id="f-game" name="game" value={game} onChange={(e) => setGame(e.target.value)} className="input">
                <option value="">{L.contact.gameAny}</option>
                {GAMES.map((g) => <option key={g.id} value={g.id}>{gameText(g.id).name}</option>)}
                <option value="bundle">{L.contact.gameBundle}</option>
              </select>
            </Field>
            <Field label={L.contact.fields.message} htmlFor="f-message" full>
              <textarea id="f-message" name="message" rows={4} value={values.message} onChange={set('message')} placeholder={L.contact.placeholders.message} className="input" />
            </Field>

            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
              <button type="submit" disabled={sending} className={btn('primary', 'lg', 'shrink-0')}>
                {L.contact.submit}
                <Send className="size-5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </button>
              <p className="text-sm text-muted">{L.contact.privacy}</p>
            </div>

            <div role="status" aria-live="polite" className="sm:col-span-2 empty:hidden">
              <AnimatePresence mode="wait">
                {status && (
                  <motion.p
                    key={status.text}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={cn(
                      'flex items-start gap-3 rounded-2xl p-4 text-sm font-medium',
                      status.kind === 'ok' && 'bg-[#D3F4E7] text-ok',
                      status.kind === 'err' && 'bg-[#FDE4E4] text-danger',
                      status.kind === 'info' && 'bg-paper text-muted',
                    )}
                  >
                    {StatusIcon && <StatusIcon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />}
                    {status.text}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
