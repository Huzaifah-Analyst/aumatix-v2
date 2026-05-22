import { useRef, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, X } from 'lucide-react'

// ── Style shorthand constants ─────────────────────────────────────────────────
const MO: React.CSSProperties = { fontFamily: '"DM Mono", monospace' }
const SA: React.CSSProperties = { fontFamily: '"Sora", sans-serif' }

// ── O Sphere (animated gradient ball replaces letter "o") ─────────────────────
function OSphere({ contact = false }: { contact?: boolean }) {
  const size = contact ? '0.78em' : '0.85em'
  return (
    <span
      className={contact ? undefined : 'anim-bounce'}
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        borderRadius: '50%',
        background: contact
          ? 'var(--paper)'
          : 'radial-gradient(circle at 30% 30%, #ffd1aa, var(--peach) 40%, var(--peach-deep) 90%)',
        verticalAlign: '-0.06em',
        margin: '0 0.02em',
        boxShadow: contact
          ? 'inset -10px -14px 30px #ec6a3a55'
          : '0 18px 40px #ec6a3a44, inset -8px -10px 22px #b34a1c33',
      }}
    />
  )
}

// ── Scroll reveal wrapper ─────────────────────────────────────────────────────
function Reveal({
  children,
  delay = 0,
  style,
  className,
}: {
  children: React.ReactNode
  delay?: number
  style?: React.CSSProperties
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1], delay }}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ── Section header ─────────────────────────────────────────────────────────────
function SecHead({
  num,
  title,
  right,
  bg = 'var(--paper-2)',
}: {
  num: string
  title: React.ReactNode
  right: string
  bg?: string
}) {
  return (
    <div
      className="sec-head"
      style={{
        display: 'grid',
        gridTemplateColumns: 'auto 1fr auto',
        gap: '24px',
        alignItems: 'end',
        marginBottom: '48px',
      }}
    >
      <span
        style={{
          ...MO,
          fontSize: '12px',
          textTransform: 'uppercase',
          letterSpacing: '.16em',
          color: 'var(--peach-deep)',
          background: bg,
          padding: '8px 14px',
          borderRadius: '999px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          alignSelf: 'end',
        }}
      >
        <span
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: 'var(--peach-deep)',
            display: 'inline-block',
          }}
        />
        {num}
      </span>
      <h2
        style={{
          ...SA,
          fontWeight: 700,
          fontSize: 'clamp(40px, 6vw, 96px)',
          lineHeight: 0.93,
          letterSpacing: '-0.045em',
          margin: 0,
        }}
      >
        {title}
      </h2>
      <span
        className="sec-right"
        style={{
          ...MO,
          fontSize: '12px',
          textTransform: 'uppercase',
          letterSpacing: '.14em',
          color: 'var(--ink-soft)',
          maxWidth: '240px',
          textAlign: 'right',
          alignSelf: 'end',
        }}
      >
        {right}
      </span>
    </div>
  )
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const orb1 = useRef<HTMLDivElement>(null)
  const orb2 = useRef<HTMLDivElement>(null)
  const orb3 = useRef<HTMLDivElement>(null)

  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [formError, setFormError] = useState('')

  // Parallax orbs follow the cursor
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth - 0.5
      const y = e.clientY / window.innerHeight - 0.5
      ;[orb1, orb2, orb3].forEach((ref, i) => {
        if (ref.current) {
          const k = (i + 1) * 14
          ref.current.style.translate = `${x * k}px ${y * k}px`
        }
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    setFormError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error()
      setSent(true)
      setForm({ name: '', email: '', service: '', message: '' })
    } catch {
      setFormError('Something went wrong. Email us at aumatixsolutions@gmail.com')
    } finally {
      setSending(false)
    }
  }

  const openModal = () => { setModalOpen(true); setSent(false); setFormError('') }
  const closeModal = () => setModalOpen(false)

  return (
    <>
      {/* ── NAV ── */}
      <nav
        style={{
          position: 'fixed',
          left: '50%',
          top: '18px',
          transform: 'translateX(-50%)',
          zIndex: 60,
          background: 'rgba(245,236,220,0.82)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border: '1px solid var(--rule)',
          borderRadius: '999px',
          padding: '8px 8px 8px 22px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: '0 6px 24px rgba(35,26,20,0.06)',
        }}
      >
        <span
          style={{
            ...SA,
            fontWeight: 700,
            fontSize: '18px',
            letterSpacing: '-0.04em',
            marginRight: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--peach), var(--peach-deep))',
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
          aumatix
        </span>
        <div className="nav-links" style={{ display: 'flex', gap: '4px' }}>
          {[['Services', '#services'], ['Work', '#work'], ['Process', '#process'], ['Voices', '#voices']].map(
            ([label, href]) => (
              <a key={label} href={href} className="nav-a">
                {label}
              </a>
            )
          )}
        </div>
        <a
          href="#contact"
          style={{
            background: 'var(--ink)',
            color: 'var(--paper)',
            padding: '10px 18px',
            borderRadius: '999px',
            ...MO,
            fontSize: '12px',
            textDecoration: 'none',
            transition: 'background .2s',
            marginLeft: '4px',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = 'var(--brown)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'var(--ink)')}
        >
          Let's talk →
        </a>
      </nav>

      {/* ── HERO ── */}
      <section
        style={{
          minHeight: '100vh',
          position: 'relative',
          padding: '140px 40px 60px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Floating orbs */}
        <div
          ref={orb1}
          className="anim-orb1"
          style={{
            position: 'absolute',
            width: '480px',
            height: '480px',
            borderRadius: '50%',
            right: '-120px',
            top: '8vh',
            zIndex: 1,
            pointerEvents: 'none',
            willChange: 'transform',
            background:
              'radial-gradient(circle at 30% 30%, #ffd1aa, var(--peach) 45%, var(--peach-deep) 90%)',
            boxShadow: '0 40px 100px #ec6a3a33, inset -30px -40px 80px #a83b1c33',
          }}
        />
        <div
          ref={orb2}
          className="anim-orb2"
          style={{
            position: 'absolute',
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            left: '54vw',
            top: '62vh',
            zIndex: 1,
            pointerEvents: 'none',
            willChange: 'transform',
            background:
              'radial-gradient(circle at 30% 30%, #d4ebff, var(--sky) 55%, #6798c4 95%)',
            boxShadow: '0 22px 60px #6798c440, inset -10px -16px 40px #4775a166',
          }}
        />
        <div
          ref={orb3}
          className="anim-orb3"
          style={{
            position: 'absolute',
            width: '130px',
            height: '130px',
            borderRadius: '50%',
            left: '9vw',
            top: '74vh',
            zIndex: 1,
            pointerEvents: 'none',
            willChange: 'transform',
            background:
              'radial-gradient(circle at 30% 30%, #e8efcf, var(--sage) 55%, #8aa07a 95%)',
            boxShadow: '0 18px 40px #8aa07a55, inset -8px -10px 30px #6c8160aa',
          }}
        />

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          style={{
            ...MO,
            fontSize: '12px',
            textTransform: 'uppercase',
            letterSpacing: '.16em',
            display: 'flex',
            gap: '14px',
            alignItems: 'center',
            color: 'var(--ink-soft)',
            marginBottom: '36px',
            position: 'relative',
            zIndex: 3,
          }}
        >
          <span
            style={{
              background: 'var(--peach)',
              color: 'var(--brown)',
              padding: '5px 12px',
              borderRadius: '999px',
              letterSpacing: '.1em',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span
              className="anim-pulse"
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: 'var(--brown)',
                display: 'inline-block',
              }}
            />
            Open for projects · 5★ rated
          </span>
          Aumatix Solutions · Web · AI · Automation
        </motion.div>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay: 0.1 }}
          style={{
            ...SA,
            fontWeight: 700,
            fontSize: 'clamp(64px, 11.5vw, 196px)',
            lineHeight: 0.9,
            letterSpacing: '-0.045em',
            margin: 0,
            position: 'relative',
            zIndex: 3,
          }}
        >
          We build smarter
          <br />
          digital pr<OSphere />ducts.
        </motion.h1>

        {/* Lower row */}
        <div
          className="hero-lower"
          style={{
            marginTop: '48px',
            display: 'grid',
            gridTemplateColumns: '1.2fr .8fr',
            gap: '48px',
            alignItems: 'end',
            position: 'relative',
            zIndex: 3,
          }}
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            style={{
              fontSize: '19px',
              lineHeight: 1.5,
              maxWidth: '42ch',
              margin: 0,
              color: 'var(--ink-soft)',
            }}
          >
            <strong style={{ color: 'var(--ink)', fontWeight: 500 }}>Aumatix</strong> builds
            premium websites, intelligent AI agents, custom automation systems, and lead
            generation tools for businesses ready to grow. Based in Karachi — working globally.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            <div
              className="hero-meta-row"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                alignItems: 'center',
                justifyContent: 'flex-end',
              }}
            >
              {[
                { dot: '#54a96a', label: '10+ projects delivered' },
                { dot: 'var(--peach-deep)', label: 'Reply ≤ 24h' },
              ].map(chip => (
                <span
                  key={chip.label}
                  style={{
                    background: 'var(--paper-2)',
                    border: '1px solid var(--rule)',
                    padding: '10px 16px',
                    borderRadius: '999px',
                    ...MO,
                    fontSize: '12px',
                    letterSpacing: '.06em',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: chip.dot,
                      display: 'inline-block',
                    }}
                  />
                  {chip.label}
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
              <button onClick={openModal} className="btn-pill btn-ink">
                Start a project
              </button>
              <a href="#work" className="btn-pill btn-outline">
                See work
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div
        style={{
          borderTop: '1px solid var(--rule)',
          borderBottom: '1px solid var(--rule)',
          padding: '28px 0',
          background: 'var(--paper)',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <div
          className="anim-marquee"
          style={{
            display: 'flex',
            gap: '60px',
            whiteSpace: 'nowrap',
            ...SA,
            fontWeight: 700,
            fontSize: '64px',
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: 'var(--brown)',
          }}
        >
          {Array(3)
            .fill(['Built with care', 'Web', 'AI agents', 'Automation', 'Karachi'])
            .flat()
            .map((t, i) => (
              <span
                key={i}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '14px' }}
              >
                {t}
                <span
                  style={{
                    display: 'inline-block',
                    width: '.7em',
                    height: '.7em',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle at 30% 30%, #ffd1aa, var(--peach))',
                    verticalAlign: '-.05em',
                    margin: '0 .1em',
                  }}
                />
              </span>
            ))}
        </div>
      </div>

      {/* ── SERVICES ── */}
      <section id="services" style={{ padding: '120px 40px 80px' }}>
        <SecHead
          num="01 / Services"
          title={
            <>
              Three things,
              <br />
              done <span style={{ color: 'var(--peach-deep)' }}>slowly</span>.
            </>
          }
          right="Hover a card. It will lift its head."
        />
        <div
          className="services-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}
        >
          {[
            {
              label: 'A — Web Design',
              time: '2–6 wks',
              h3: (
                <>
                  Websites that
                  <br />
                  actually <span style={{ color: 'var(--peach-deep)' }}>convert</span>.
                </>
              ),
              desc: 'Premium marketing sites, landing pages and product surfaces built with React & Next.js. Designed to impress, optimised to convert.',
              items: [
                ['Stack', 'React / Next.js'],
                ['Includes', 'CMS + SEO'],
                ['Pricing', 'On request'],
              ],
              shapeGrad:
                'radial-gradient(circle at 30% 30%, #ffd1aa, #ff9d6c 50%, #ec6a3a 95%)',
              shapeShadow: 'inset -15px -20px 50px #b34a1c44',
            },
            {
              label: 'B — AI Agents',
              time: 'Always-on',
              h3: (
                <>
                  Agents that work
                  <br />
                  <span style={{ color: 'var(--peach-deep)' }}>24 / 7</span>.
                </>
              ),
              desc: 'Intelligent chatbots and voice agents that handle bookings, support queries, and sales conversations — fully automated, no human needed.',
              items: [
                ['Channels', 'Web / WhatsApp'],
                ['Setup', '1–2 wks'],
                ['Pricing', 'On request'],
              ],
              shapeGrad:
                'radial-gradient(circle at 30% 30%, #d4ebff, #a8c8e8 55%, #6798c4 95%)',
              shapeShadow: 'inset -10px -16px 40px #4775a166',
            },
            {
              label: 'C — Automation & Leads',
              time: '1–3 wks',
              h3: (
                <>
                  Systems that
                  <br />
                  work <span style={{ color: 'var(--peach-deep)' }}>for you</span>.
                </>
              ),
              desc: 'Python scripts, n8n workflows, Telegram bots and lead generation tools that export verified contacts — names, emails, phones — directly to CSV.',
              items: [
                ['Tools', 'Python / n8n'],
                ['Output', 'CSV / Google Sheets'],
                ['Pricing', 'On request'],
              ],
              shapeGrad:
                'radial-gradient(circle at 30% 30%, #e8efcf, #b8c79a 55%, #8aa07a 95%)',
              shapeShadow: 'inset -10px -14px 36px #6c8160aa',
            },
          ].map((svc, i) => (
            <Reveal key={svc.label} delay={i * 0.1}>
              <article
                className="pillow-card"
                style={{
                  background: 'var(--paper-2)',
                  borderRadius: '36px',
                  padding: '36px 30px',
                  position: 'relative',
                  overflow: 'hidden',
                  minHeight: '440px',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: '0 1px 0 #fffefb inset, 0 18px 40px rgba(35,26,20,0.03)',
                }}
              >
                <div
                  style={{
                    ...MO,
                    fontSize: '12px',
                    textTransform: 'uppercase',
                    letterSpacing: '.14em',
                    color: 'var(--ink-soft)',
                    marginBottom: '16px',
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>{svc.label}</span>
                  <span>{svc.time}</span>
                </div>
                <h3
                  style={{
                    ...SA,
                    fontWeight: 700,
                    fontSize: '42px',
                    lineHeight: 0.97,
                    letterSpacing: '-0.04em',
                    margin: '0 0 12px',
                  }}
                >
                  {svc.h3}
                </h3>
                <p
                  style={{
                    fontSize: '15px',
                    lineHeight: 1.55,
                    color: 'var(--ink-soft)',
                    margin: '0 0 18px',
                    maxWidth: '34ch',
                  }}
                >
                  {svc.desc}
                </p>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  {svc.items.map(([k, v]) => (
                    <li
                      key={k}
                      style={{
                        ...MO,
                        fontSize: '12px',
                        letterSpacing: '.06em',
                        color: 'var(--ink-soft)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '8px 0',
                        borderTop: '1px solid var(--rule)',
                      }}
                    >
                      <span>{k}</span>
                      <b style={{ color: 'var(--ink)', fontWeight: 500 }}>{v}</b>
                    </li>
                  ))}
                </ul>
                <div className="pillow-arrow-btn">↗</div>
                <div
                  style={{
                    position: 'absolute',
                    right: '-30px',
                    bottom: '-40px',
                    width: '200px',
                    height: '200px',
                    borderRadius: '50%',
                    background: svc.shapeGrad,
                    boxShadow: svc.shapeShadow,
                    opacity: 0.95,
                  }}
                />
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── WORK ── */}
      <section
        id="work"
        style={{ padding: '120px 40px 80px', background: 'var(--paper-2)' }}
      >
        <SecHead
          num="02 / Selected work"
          title={
            <>
              Recent <span style={{ color: 'var(--peach-deep)' }}>things</span>
              <br />
              we made.
            </>
          }
          right="Six of forty-one. Long-form case studies on request."
          bg="var(--paper)"
        />
        <div
          className="work-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}
        >
          {[
            {
              title: 'SaaS Landing Page',
              yr: '2025 · Featured',
              lbl: 'Web Design · Featured',
              feature: true,
              grad: 'linear-gradient(135deg, #ffd1aa, #ff9d6c 50%, #ec6a3a)',
              tags: ['React', 'Next.js', 'CMS'],
              desc: 'Full redesign of a SaaS marketing site with conversion-focused layout, custom CMS integration, and 5-star Fiverr delivery. Load time dropped from 4.8s to 1.2s.',
            },
            {
              title: 'WhatsApp Support Agent',
              yr: '2025',
              lbl: 'AI Agent · 2025',
              feature: false,
              grad: 'linear-gradient(135deg, #d4ebff, #a8c8e8 50%, #6798c4)',
              tags: ['AI Agent', 'WhatsApp'],
              desc: 'Automated support agent that handles FAQs, order tracking and escalations — 80% of queries resolved without human input.',
            },
            {
              title: 'B2B Lead Scraper',
              yr: '2025',
              lbl: 'Automation · 2025',
              feature: false,
              grad: 'linear-gradient(135deg, #e8efcf, #b8c79a 50%, #8aa07a)',
              tags: ['Python', 'Lead Gen'],
              desc: 'Verified lead export tool scraping names, emails and phone numbers into CSV — used by a UK-based agency for outreach campaigns.',
            },
            {
              title: 'Restaurant Booking Bot',
              yr: '2024',
              lbl: 'Automation · 2024',
              feature: false,
              grad: 'linear-gradient(135deg, #f4d4cb, #c98a78 50%, #874c3d)',
              tags: ['Telegram Bot', 'n8n'],
              desc: 'Telegram bot handling table reservations, reminders and cancellations for a restaurant — zero manual work for the owner.',
            },
            {
              title: 'Portfolio & Brand Site',
              yr: '2024',
              lbl: 'Web Design · 2024',
              feature: false,
              grad: 'linear-gradient(135deg, #fff3d1, #f4c574 50%, #c89236)',
              tags: ['Web', 'Brand'],
              desc: 'Clean portfolio site for a freelance photographer with gallery CMS, contact form and SEO — delivered in 5 days.',
            },
          ].map((c, i) => (
            <Reveal
              key={c.title}
              delay={i * 0.08}
              style={c.feature ? { gridColumn: 'span 2' } : undefined}
              className={c.feature ? 'work-feature' : undefined}
            >
              <article
                className="work-card"
                style={{
                  background: 'var(--paper)',
                  borderRadius: '32px',
                  padding: '24px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    aspectRatio: '16/9',
                    borderRadius: '22px',
                    position: 'relative',
                    overflow: 'hidden',
                    background: c.grad,
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      width: '55%',
                      height: '80%',
                      borderRadius: '50%',
                      left: '8%',
                      top: '10%',
                      background:
                        'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.6), transparent 50%)',
                      mixBlendMode: 'overlay',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      left: '20px',
                      bottom: '20px',
                      background: 'rgba(245,236,220,0.87)',
                      backdropFilter: 'blur(12px)',
                      padding: '8px 14px',
                      borderRadius: '999px',
                      ...MO,
                      fontSize: '11px',
                      textTransform: 'uppercase',
                      letterSpacing: '.12em',
                    }}
                  >
                    {c.lbl}
                  </span>
                </div>
                <div
                  style={{
                    padding: '18px 8px 4px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    gap: '18px',
                  }}
                >
                  <h3
                    style={{
                      ...SA,
                      fontWeight: 700,
                      fontSize: '36px',
                      lineHeight: 1,
                      letterSpacing: '-0.035em',
                      margin: 0,
                    }}
                  >
                    {c.title}
                  </h3>
                  <span
                    style={{
                      ...MO,
                      fontSize: '12px',
                      letterSpacing: '.1em',
                      color: 'var(--ink-soft)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {c.yr}
                  </span>
                </div>
                <p
                  style={{
                    fontSize: '14.5px',
                    lineHeight: 1.55,
                    color: 'var(--ink-soft)',
                    margin: '8px 0 12px',
                    padding: '0 8px',
                    maxWidth: '48ch',
                  }}
                >
                  {c.desc}
                </p>
                <div style={{ display: 'flex', gap: '6px', padding: '0 8px', flexWrap: 'wrap' }}>
                  {c.tags.map(t => (
                    <span
                      key={t}
                      style={{
                        ...MO,
                        fontSize: '11px',
                        letterSpacing: '.08em',
                        textTransform: 'uppercase',
                        background: 'var(--paper-2)',
                        padding: '5px 10px',
                        borderRadius: '999px',
                        color: 'var(--ink-soft)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section id="process" style={{ padding: '120px 40px 80px' }}>
        <SecHead
          num="03 / Process"
          title={
            <>
              Four moves,
              <br />
              in <span style={{ color: 'var(--peach-deep)' }}>order</span>.
            </>
          }
          right="Six to twelve weeks, end to end."
        />
        <div
          className="process-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}
        >
          {[
            {
              n: '01',
              day: 'Week 1',
              title: 'Listen first.',
              desc: 'We meet your team, your tools and your blockers. You leave with a one-pager, not a deck.',
              bg: 'linear-gradient(180deg, #fff3d1, var(--paper-2))',
            },
            {
              n: '02',
              day: 'Wk 2–3',
              title: 'Pick a route.',
              desc: 'Two visual directions, then commit. We cut early so we can build long.',
              bg: 'linear-gradient(180deg, #ffe3c8, var(--paper-2))',
            },
            {
              n: '03',
              day: 'Wk 3–7',
              title: 'Build out loud.',
              desc: 'Design and code move in the same file. You see a working URL by week four.',
              bg: 'linear-gradient(180deg, #ffd1aa, var(--paper-2))',
            },
            {
              n: '04',
              day: 'Wk 7+',
              title: 'Tend the thing.',
              desc: '30-day care window after launch. Optional retainers for the long haul.',
              bg: 'linear-gradient(180deg, #ffb887, var(--paper-2))',
            },
          ].map((step, i) => (
            <Reveal key={step.n} delay={i * 0.1}>
              <div
                className="t-step"
                style={{
                  background: step.bg,
                  borderRadius: '28px',
                  padding: '28px',
                  minHeight: '260px',
                }}
              >
                <div
                  style={{
                    width: '58px',
                    height: '58px',
                    borderRadius: '50%',
                    background: 'var(--ink)',
                    color: 'var(--paper)',
                    display: 'grid',
                    placeItems: 'center',
                    ...SA,
                    fontWeight: 700,
                    fontSize: '24px',
                    letterSpacing: '-0.02em',
                    marginBottom: '18px',
                  }}
                >
                  {step.n}
                </div>
                <span
                  style={{
                    ...MO,
                    fontSize: '11px',
                    textTransform: 'uppercase',
                    letterSpacing: '.14em',
                    background: 'var(--paper)',
                    padding: '5px 10px',
                    borderRadius: '999px',
                    color: 'var(--ink-soft)',
                    display: 'inline-block',
                  }}
                >
                  {step.day}
                </span>
                <h4
                  style={{
                    ...SA,
                    fontWeight: 700,
                    fontSize: '24px',
                    lineHeight: 1.1,
                    letterSpacing: '-0.025em',
                    margin: '14px 0 8px',
                  }}
                >
                  {step.title}
                </h4>
                <p style={{ fontSize: '14px', lineHeight: 1.55, color: 'var(--ink-soft)', margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── VOICES ── */}
      <section
        id="voices"
        style={{ padding: '120px 40px 80px', background: 'var(--paper-2)' }}
      >
        <SecHead
          num="04 / Voices"
          title={
            <>
              People we've
              <br />
              built <span style={{ color: 'var(--peach-deep)' }}>with</span>.
            </>
          }
          right="A few recent ones. Full list on request."
          bg="var(--paper)"
        />
        {/* Dual scrolling marquee — works on all screen sizes */}
        {(() => {
          const clients = [
            ['SaaS Startup', 'Web Design'],
            ['E-commerce Brand', 'Web + AI'],
            ['UK Agency', 'Lead Gen'],
            ['Restaurant Owner', 'Automation'],
            ['Freelance Photographer', 'Web Design'],
            ['Real Estate Agency', 'AI Agent'],
            ['Coaching Business', 'Web + CMS'],
            ['Local Retail Store', 'Telegram Bot'],
            ['Digital Marketing Co.', 'Automation'],
            ['Tech Consultancy', 'Web Design'],
            ['Healthcare Clinic', 'AI Agent'],
          ]
          const pill = (name: string, cat: string, accent = false) => (
            <span
              style={{
                background: accent ? 'var(--peach-deep)' : 'var(--paper)',
                color: accent ? 'var(--paper)' : 'var(--ink)',
                border: '1px solid var(--rule)',
                padding: '14px 22px',
                borderRadius: '999px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                flexShrink: 0,
                ...SA,
                fontWeight: 500,
                fontSize: '18px',
                letterSpacing: '-0.02em',
              }}
            >
              {name}
              <small style={{ ...MO, fontSize: '11px', opacity: 0.6, textTransform: 'uppercase', letterSpacing: '.1em', fontWeight: 400 }}>
                {cat}
              </small>
            </span>
          )
          const row1 = [...clients, ...clients]
          const row2 = [...[...clients].reverse(), ...[...clients].reverse()]
          return (
            <div style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '12px', margin: '0 -40px' }}>
              <div className="anim-marquee" style={{ display: 'flex', gap: '12px', whiteSpace: 'nowrap', animationDuration: '28s' }}>
                {row1.map(([n, c], i) => <span key={i}>{pill(n, c, i % 7 === 3)}</span>)}
              </div>
              <div className="anim-marquee" style={{ display: 'flex', gap: '12px', whiteSpace: 'nowrap', animationDuration: '34s', animationDirection: 'reverse' }}>
                {row2.map(([n, c], i) => <span key={i}>{pill(n, c, i % 7 === 5)}</span>)}
              </div>
            </div>
          )
        })()}

        {/* Testimonials */}
        <div
          className="quotes-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginTop: '40px' }}
        >
          {[
            {
              q: 'Fast delivery, clean code, great communication. The landing page conversion rate went up noticeably within the first month.',
              who: 'James T. · Founder, SaaS Startup',
              av: 'linear-gradient(135deg, #ff9d6c, #ec6a3a)',
            },
            {
              q: 'The WhatsApp agent handles 90% of our customer questions automatically. We saved hours every day from day one.',
              who: 'Sara M. · Owner, E-commerce Brand',
              av: 'linear-gradient(135deg, #d4ebff, #6798c4)',
            },
            {
              q: 'Delivered exactly what was promised, on time, 5 stars. Will definitely work with Aumatix again on our next project.',
              who: 'Mark D. · Director, UK Agency',
              av: 'linear-gradient(135deg, #e8efcf, #6c8160)',
            },
          ].map((qp, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div
                style={{
                  background: 'var(--paper)',
                  borderRadius: '32px',
                  padding: '32px 28px',
                }}
              >
                <div
                  style={{
                    ...SA,
                    fontWeight: 800,
                    fontSize: '80px',
                    lineHeight: 0.6,
                    color: 'var(--peach-deep)',
                    letterSpacing: '-0.05em',
                  }}
                >
                  "
                </div>
                <p
                  style={{
                    fontSize: '18px',
                    lineHeight: 1.4,
                    margin: '0 0 22px',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {qp.q}
                </p>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    ...MO,
                    fontSize: '12px',
                    textTransform: 'uppercase',
                    letterSpacing: '.12em',
                    color: 'var(--ink-soft)',
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: qp.av,
                      flexShrink: 0,
                    }}
                  />
                  {qp.who}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section
        id="contact"
        className="contact-section"
        style={{
          margin: '60px 24px 24px',
          borderRadius: '48px',
          background:
            'radial-gradient(120% 100% at 80% 0%, #ffd1aa 0%, var(--peach) 30%, var(--peach-deep) 70%, var(--brown) 100%)',
          color: 'var(--paper)',
          padding: '120px 60px 80px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <h2
          style={{
            ...SA,
            fontWeight: 700,
            fontSize: 'clamp(56px, 10vw, 168px)',
            lineHeight: 0.88,
            letterSpacing: '-0.05em',
            margin: '0 0 32px',
            color: 'var(--paper)',
            position: 'relative',
            zIndex: 3,
          }}
        >
          let's
          <br />
          make s<OSphere contact />
          mething.
        </h2>

        <div
          style={{
            display: 'flex',
            gap: '18px',
            flexWrap: 'wrap',
            alignItems: 'center',
            marginBottom: '48px',
            position: 'relative',
            zIndex: 3,
          }}
        >
          <button
            onClick={openModal}
            className="contact-cta-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '18px',
              background: 'var(--paper)',
              color: 'var(--ink)',
              padding: '22px 32px',
              borderRadius: '999px',
              ...SA,
              fontWeight: 700,
              fontSize: '22px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Start a project
            <ArrowRight size={22} />
          </button>
          <a
            href="mailto:aumatixsolutions@gmail.com"
            className="contact-ghost-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              background: 'transparent',
              color: 'var(--paper)',
              padding: '22px 28px',
              borderRadius: '999px',
              border: '1.5px solid rgba(245,236,220,0.4)',
              textDecoration: 'none',
              ...SA,
              fontWeight: 500,
              fontSize: '18px',
            }}
          >
            or email us →
          </a>
        </div>

        <div
          className="contact-info"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr .8fr .8fr',
            gap: '32px',
            paddingTop: '32px',
            borderTop: '1px solid rgba(245,236,220,0.25)',
            position: 'relative',
            zIndex: 3,
          }}
        >
          <div>
            <b
              style={{
                display: 'block',
                ...MO,
                fontSize: '11px',
                textTransform: 'uppercase',
                letterSpacing: '.14em',
                color: 'rgba(245,236,220,0.6)',
                fontWeight: 400,
                marginBottom: '8px',
              }}
            >
              Studio
            </b>
            Aumatix Solutions
            <br />
            Karachi · Pakistan
          </div>
          <div>
            <b
              style={{
                display: 'block',
                ...MO,
                fontSize: '11px',
                textTransform: 'uppercase',
                letterSpacing: '.14em',
                color: 'rgba(245,236,220,0.6)',
                fontWeight: 400,
                marginBottom: '8px',
              }}
            >
              Channels
            </b>
            {[
              ['GitHub', 'https://github.com/Huzaifah-Analyst'],
              ['Fiverr', 'https://www.fiverr.com/huzaifah273'],
              ['WhatsApp', 'https://wa.me/923361510430'],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'block',
                  color: 'var(--paper)',
                  textDecoration: 'none',
                  ...SA,
                  fontWeight: 500,
                  fontSize: '17px',
                  marginBottom: '6px',
                  transition: 'opacity .2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.7')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                {label}
              </a>
            ))}
          </div>
          <div>
            <b
              style={{
                display: 'block',
                ...MO,
                fontSize: '11px',
                textTransform: 'uppercase',
                letterSpacing: '.14em',
                color: 'rgba(245,236,220,0.6)',
                fontWeight: 400,
                marginBottom: '8px',
              }}
            >
              Currently open
            </b>
            Web · AI · Automation · Lead Gen
            <br />
            100% on-time delivery record
            <br />
            Reply within 24h
          </div>
        </div>

        {/* Decorative orb */}
        <div
          className="anim-float"
          style={{
            position: 'absolute',
            width: '520px',
            height: '520px',
            borderRadius: '50%',
            right: '-160px',
            bottom: '-180px',
            background:
              'radial-gradient(circle at 30% 30%, #fff8e8, #ffd1aa 50%, var(--peach) 90%)',
            boxShadow: 'inset -50px -60px 120px #b34a1c66',
            opacity: 0.95,
            zIndex: 1,
          }}
        />
      </section>

      {/* ── FOOTER ── */}
      <footer
        style={{
          padding: '30px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '14px',
          ...MO,
          fontSize: '12px',
          color: 'var(--ink-soft)',
          textTransform: 'uppercase',
          letterSpacing: '.1em',
        }}
      >
        <span>© Aumatix 2026 · Karachi</span>
        <span>Designed in cream, ink, and peach.</span>
        <span>v2.0 · Built in the browser</span>
      </footer>

      {/* ── CONTACT MODAL ── */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px',
              background: 'rgba(35,26,20,0.82)',
              backdropFilter: 'blur(12px)',
            }}
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={e => e.stopPropagation()}
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '520px',
                background: 'var(--paper)',
                borderRadius: '36px',
                border: '1px solid var(--rule)',
                padding: 'clamp(28px, 4vw, 48px)',
                boxShadow: '0 40px 120px rgba(35,26,20,0.25)',
              }}
            >
              <button
                onClick={closeModal}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--ink-soft)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={18} />
              </button>

              {sent ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <div
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '50%',
                      background:
                        'radial-gradient(circle at 30% 30%, #ffd1aa, var(--peach-deep))',
                      margin: '0 auto 20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ArrowRight size={22} style={{ color: 'white' }} />
                  </div>
                  <h3
                    style={{
                      ...SA,
                      fontWeight: 700,
                      fontSize: '24px',
                      margin: '0 0 8px',
                      color: 'var(--ink)',
                    }}
                  >
                    Message Sent!
                  </h3>
                  <p style={{ color: 'var(--ink-soft)', fontSize: '15px', margin: 0 }}>
                    We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <>
                  <p
                    style={{
                      ...MO,
                      fontSize: '11px',
                      textTransform: 'uppercase',
                      letterSpacing: '.14em',
                      color: 'var(--ink-soft)',
                      marginBottom: '16px',
                    }}
                  >
                    — Start Your Project
                  </p>
                  <h3
                    style={{
                      ...SA,
                      fontWeight: 700,
                      fontSize: '28px',
                      lineHeight: 1.1,
                      letterSpacing: '-0.025em',
                      marginBottom: '28px',
                      color: 'var(--ink)',
                    }}
                  >
                    Tell us what
                    <br />
                    you're building.
                  </h3>

                  <form
                    onSubmit={handleSubmit}
                    style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
                  >
                    <div
                      style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}
                    >
                      {[
                        {
                          key: 'name',
                          label: 'Your Name',
                          placeholder: 'John Smith',
                          type: 'text',
                        },
                        {
                          key: 'email',
                          label: 'Email',
                          placeholder: 'john@company.com',
                          type: 'email',
                        },
                      ].map(f => (
                        <div key={f.key}>
                          <label
                            style={{
                              display: 'block',
                              ...MO,
                              fontSize: '10px',
                              letterSpacing: '.14em',
                              color: 'var(--ink-soft)',
                              textTransform: 'uppercase',
                              marginBottom: '8px',
                            }}
                          >
                            {f.label}
                          </label>
                          <input
                            required
                            type={f.type}
                            placeholder={f.placeholder}
                            value={form[f.key as keyof typeof form]}
                            onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                            style={{
                              width: '100%',
                              padding: '12px 14px',
                              fontSize: '14px',
                              color: 'var(--ink)',
                              background: 'var(--paper-2)',
                              border: '1.5px solid transparent',
                              borderRadius: '12px',
                              outline: 'none',
                              ...SA,
                            }}
                            onFocus={e =>
                              (e.target.style.borderColor = 'var(--peach-deep)')
                            }
                            onBlur={e => (e.target.style.borderColor = 'transparent')}
                          />
                        </div>
                      ))}
                    </div>

                    <div>
                      <label
                        style={{
                          display: 'block',
                          ...MO,
                          fontSize: '10px',
                          letterSpacing: '.14em',
                          color: 'var(--ink-soft)',
                          textTransform: 'uppercase',
                          marginBottom: '8px',
                        }}
                      >
                        Service
                      </label>
                      <select
                        required
                        value={form.service}
                        onChange={e => setForm({ ...form, service: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '12px 14px',
                          fontSize: '14px',
                          color: 'var(--ink)',
                          background: 'var(--paper-2)',
                          border: '1.5px solid transparent',
                          borderRadius: '12px',
                          outline: 'none',
                          ...SA,
                        }}
                      >
                        <option value="">Select a service...</option>
                        {[
                          'Website Design & Development',
                          'AI Agent / Chatbot',
                          'Business Automation',
                          'Custom Bot Development',
                          'ML / NLP Solution',
                          'Lead Generation Tool',
                          'Other',
                        ].map(s => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        style={{
                          display: 'block',
                          ...MO,
                          fontSize: '10px',
                          letterSpacing: '.14em',
                          color: 'var(--ink-soft)',
                          textTransform: 'uppercase',
                          marginBottom: '8px',
                        }}
                      >
                        Message
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="What do you want to build? Budget? Timeline?"
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '12px 14px',
                          fontSize: '14px',
                          color: 'var(--ink)',
                          background: 'var(--paper-2)',
                          border: '1.5px solid transparent',
                          borderRadius: '12px',
                          outline: 'none',
                          resize: 'none',
                          ...SA,
                        }}
                        onFocus={e => (e.target.style.borderColor = 'var(--peach-deep)')}
                        onBlur={e => (e.target.style.borderColor = 'transparent')}
                      />
                    </div>

                    {formError && (
                      <p style={{ fontSize: '13px', color: '#c0392b', margin: 0 }}>
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={sending}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        padding: '16px',
                        background: 'var(--ink)',
                        color: 'var(--paper)',
                        border: 'none',
                        borderRadius: '999px',
                        ...SA,
                        fontWeight: 700,
                        fontSize: '16px',
                        cursor: sending ? 'not-allowed' : 'pointer',
                        opacity: sending ? 0.6 : 1,
                        transition: 'background .2s',
                      }}
                      onMouseEnter={e => {
                        if (!sending) e.currentTarget.style.background = 'var(--brown)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = 'var(--ink)'
                      }}
                    >
                      {sending ? 'Sending...' : <> Send message <ArrowRight size={16} /> </>}
                    </button>

                    <p
                      style={{
                        textAlign: 'center',
                        ...MO,
                        fontSize: '10px',
                        color: 'var(--ink-soft)',
                        letterSpacing: '.1em',
                        textTransform: 'uppercase',
                        margin: 0,
                      }}
                    >
                      We respond within 24 hours
                    </p>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
