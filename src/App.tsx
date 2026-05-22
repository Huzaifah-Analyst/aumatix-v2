import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react'
import { ArrowRight, X } from 'lucide-react'
import ScrollReveal from './components/ScrollReveal'
import Globe3D from './components/Globe3D'

// ── Aumatix Logo ─────────────────────────────────────────────────────────────
const AumatixLogo = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <rect width="22" height="22" rx="6" fill="#2563eb" />
      <polygon points="13,2 7,12 11.5,12 9.5,20 15.5,10 11,10" fill="white" />
    </svg>
    <span style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontWeight: 700,
      fontSize: '15px',
      letterSpacing: '0.06em',
      color: 'white',
    }}>AUMATIX</span>
  </div>
)

// ── Globe SVG ────────────────────────────────────────────────────────────────
const GlobeSVG = () => (
  <svg width="71" height="43" viewBox="0 0 71 43" fill="none">
    <ellipse cx="35.5" cy="21.5" rx="34" ry="20" stroke="white" strokeOpacity="0.35" strokeWidth="0.8" />
    <ellipse cx="35.5" cy="21.5" rx="22" ry="20" stroke="white" strokeOpacity="0.2" strokeWidth="0.8" />
    <ellipse cx="35.5" cy="21.5" rx="10" ry="20" stroke="white" strokeOpacity="0.2" strokeWidth="0.8" />
    <ellipse cx="35.5" cy="21.5" rx="34" ry="9" stroke="white" strokeOpacity="0.25" strokeWidth="0.8" />
    <ellipse cx="35.5" cy="21.5" rx="34" ry="3.5" stroke="white" strokeOpacity="0.15" strokeWidth="0.8" />
    <line x1="1.5" y1="21.5" x2="69.5" y2="21.5" stroke="white" strokeOpacity="0.25" strokeWidth="0.8" />
    <line x1="35.5" y1="1.5" x2="35.5" y2="41.5" stroke="white" strokeOpacity="0.25" strokeWidth="0.8" />
  </svg>
)

// ── Reveal ───────────────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, className = '' }: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ── NavItem ──────────────────────────────────────────────────────────────────
function NavItem({ label, href = '#' }: { label: string; href?: string }) {
  const [cycle, setCycle] = useState(0)

  return (
    <a
      href={href}
      className="relative overflow-hidden group flex items-center justify-center py-1"
      onMouseEnter={() => setCycle(c => c + 1)}
      onMouseLeave={() => setCycle(c => c + 1)}
    >
      {cycle === 0 ? (
        <span className="text-white/64 group-hover:text-white transition-colors duration-300">
          {label}
        </span>
      ) : (
        <>
          <span key={`out-${cycle}`} className="animate-fly-out-up text-white/64">{label}</span>
          <span key={`in-${cycle}`} className="animate-fly-in-up absolute text-white/64">{label}</span>
        </>
      )}
    </a>
  )
}

// ── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [arrowCycle, setArrowCycle] = useState(0)
  const [arrowCycle2, setArrowCycle2] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [formError, setFormError] = useState('')

  const screen3Ref = useRef<HTMLDivElement>(null)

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
      if (!res.ok) throw new Error('Failed')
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

  const { scrollY } = useScroll()
  const headerY = useTransform(scrollY, [0, 500, 800], [0, 0, -150])

  return (
    <>
      {/* ── 3D Globe Background ── */}
      <Globe3D />

      {/* ── Fixed Header ── */}
      <motion.header
        style={{ y: headerY }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-1/2 -translate-x-1/2 z-20 w-[90%] flex items-center justify-between pointer-events-auto py-4 md:py-6 lg:py-8"
      >
        {/* Logo */}
        <AumatixLogo />

        {/* Nav */}
        <nav className="hidden lg:flex items-stretch bg-[#1A1A1A]/40 backdrop-blur-[80px]">
          <div className="flex items-center justify-between px-6 font-mono text-xs tracking-[-0.01em] w-[480px]">
            {['SERVICES', 'PORTFOLIO', 'ABOUT', 'TEAM', 'CONTACT'].map(item => (
              <NavItem key={item} label={item} href={`#${item.toLowerCase()}`} />
            ))}
          </div>
          <button
            onClick={openModal}
            className="bg-white text-black px-6 py-5 font-mono text-xs leading-4 font-bold tracking-[-0.01em] hover:bg-gray-200 transition-colors w-[148px] flex items-center justify-center text-center cursor-pointer"
          >
            GET A QUOTE
          </button>
        </nav>
      </motion.header>

      {/* ── Scrollable Content ── */}
      <div className="relative z-10 pointer-events-none">

        {/* ══ SCREEN 1: HERO ══ */}
        <section className="w-[90%] mx-auto h-screen flex flex-col py-8 md:py-12 lg:py-16 pb-12">
          <main className="flex-1 w-full pointer-events-auto flex flex-col md:grid md:grid-cols-12 md:grid-rows-[1fr_auto] gap-y-8 md:gap-y-0 md:gap-x-8">

            {/* Heading — bottom left */}
            <div className="md:row-start-2 md:col-start-1 md:col-span-8 flex items-end">
              <Reveal delay={0.2}>
                <h1
                  className="font-medium tracking-tight text-white whitespace-nowrap"
                  style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 1.05 }}
                >
                  Building Digital<br />Solutions That Win
                </h1>
              </Reveal>
            </div>

            {/* Description — center right */}
            <div className="md:row-start-1 md:col-start-8 md:col-span-5 flex flex-col justify-center items-start md:items-end text-left md:text-right">
              <Reveal delay={0.3}>
                <p
                  className="text-white/64 leading-[1.3] font-normal max-w-[460px] relative md:-top-[90px]"
                  style={{ fontSize: 'clamp(1rem, 1.6vw, 1.375rem)' }}
                >
                  Premium web design, intelligent AI agents, and custom
                  automation systems for businesses ready to grow.{' '}
                  <span className="font-semibold text-white">
                    We bring results closer to your goals.
                  </span>
                </p>
              </Reveal>
            </div>

            {/* CTA — bottom right */}
            <div className="md:row-start-2 md:col-start-8 md:col-span-5 flex items-end justify-start md:justify-end">
              <Reveal delay={0.4}>
                <div
                  className="flex items-stretch gap-1 group cursor-pointer"
                  onMouseEnter={() => setArrowCycle(c => c + 1)}
                  onMouseLeave={() => setArrowCycle(c => c + 1)}
                >
                  <a
                    href="#portfolio"
                    className="px-8 py-5 bg-white/8 backdrop-blur-[80px] group-hover:bg-white transition-colors duration-300 flex items-center"
                  >
                    <span
                      className="font-mono text-[12px] tracking-[-0.01em] text-white/90 group-hover:text-black transition-colors duration-300"
                    >
                      EXPLORE OUR WORK
                    </span>
                  </a>
                  <a
                    href="#portfolio"
                    className="px-6 bg-white/8 backdrop-blur-[80px] group-hover:bg-white transition-colors duration-300 flex items-center justify-center overflow-hidden"
                  >
                    {arrowCycle === 0 ? (
                      <ArrowRight className="w-5 h-5 text-white/90 group-hover:text-black transition-colors duration-300" />
                    ) : (
                      <span className="relative flex items-center justify-center">
                        <ArrowRight
                          key={`out-${arrowCycle}`}
                          className={`w-5 h-5 text-black animate-fly-out absolute`}
                        />
                        <ArrowRight
                          key={`in-${arrowCycle}`}
                          className={`w-5 h-5 text-black animate-fly-in`}
                        />
                      </span>
                    )}
                  </a>
                </div>
              </Reveal>
            </div>
          </main>
        </section>

        {/* ── Spacer ── */}
        <div className="h-[200px] w-full" />

        {/* ══ SCREEN 2: SCROLL REVEAL + GRID ══ */}
        <section
          id="services"
          className="w-[90%] mx-auto min-h-screen flex flex-col justify-center py-8 md:py-12 lg:py-16 pointer-events-auto"
        >
          <div className="max-w-[1200px] w-full">
            <ScrollReveal
              baseOpacity={0.1}
              enableBlur={true}
              baseRotation={3}
              blurStrength={4}
              textClassName="text-white w-full"
              containerClassName="text-[clamp(2rem,4.5vw,4rem)] leading-[1.1] font-medium tracking-tight"
            >
              Complete Digital Solutions For Forward-Thinking Businesses. We Build The Websites, AI Systems, And Automation Tools That Drive Real Growth And Efficiency.
            </ScrollReveal>

            {/* 3-col grid */}
            <div className="mt-24 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">

              {/* Col 1 */}
              <div className="md:col-span-4">
                <Reveal delay={0.1}>
                  <div className="flex items-center gap-4 mb-4">
                    <GlobeSVG />
                    <AumatixLogo />
                  </div>
                  <p className="text-[11px] font-mono tracking-widest text-white/60 uppercase leading-relaxed">
                    Delivering digital excellence
                  </p>
                </Reveal>
              </div>

              {/* Col 2 */}
              <div className="md:col-span-4">
                <Reveal delay={0.2}>
                  <h3 className="text-xl font-medium text-white mb-3">
                    Web Design / AI Agents
                  </h3>
                  <p className="text-[15px] text-white/80 leading-relaxed">
                    Premium websites built with React and Next.js. Intelligent AI agents that answer calls, handle bookings, and respond to customers 24/7 — fully automated.
                  </p>
                </Reveal>
              </div>

              {/* Col 3 */}
              <div className="md:col-span-4">
                <Reveal delay={0.3}>
                  <h3 className="text-xl font-medium text-white mb-3">
                    Automation / Lead Generation!
                  </h3>
                  <p className="text-[15px] text-white/80 leading-relaxed">
                    Custom Python scripts, n8n workflows, and Telegram bots. Business lead tools that export verified names, phones, and emails directly to CSV.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ── Spacer ── */}
        <div className="h-[200px] w-full" />

        {/* ══ SCREEN 3: VISION ══ */}
        <section
          id="vision"
          className="w-[90%] mx-auto min-h-screen flex flex-col justify-center py-16 pointer-events-auto"
        >
          <div className="max-w-[900px]">

            <Reveal delay={0.1}>
              <span className="font-mono text-[10px] tracking-[0.2em] text-white/35 uppercase block mb-8">
                — Our Vision
              </span>
            </Reveal>

            <Reveal delay={0.2}>
              <h2
                className="font-medium tracking-tight text-white leading-[1.05] mb-8"
                style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)' }}
              >
                Pakistan's Most Trusted<br />
                <span style={{ color: '#2563eb' }}>Digital Agency</span>,<br />
                Serving The World.
              </h2>
            </Reveal>

            <Reveal delay={0.3}>
              <p className="text-white/55 leading-relaxed max-w-2xl mb-16" style={{ fontSize: 'clamp(1rem, 1.5vw, 1.2rem)' }}>
                We believe every business — from a startup in Rawalpindi to an enterprise in Dallas — deserves
                world-class digital infrastructure. Our mission is to make premium web design, intelligent AI agents,
                and custom automation accessible, affordable, and delivered on time.
              </p>
            </Reveal>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px"
              style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.08)' }}>
              {[
                { num: '10+', label: 'Projects Delivered' },
                { num: '5 ★', label: 'Average Rating' },
                { num: '100%', label: 'On-Time Delivery' },
                { num: '$4K+', label: 'Revenue Generated' },
              ].map((s, i) => (
                <Reveal key={s.label} delay={0.1 * i}>
                  <div
                    className="flex flex-col justify-center p-8"
                    style={{ background: 'rgba(5, 8, 20, 0.85)', backdropFilter: 'blur(20px)' }}
                  >
                    <div
                      className="font-medium text-white mb-2"
                      style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', letterSpacing: '-0.02em', lineHeight: 1 }}
                    >
                      {s.num}
                    </div>
                    <div className="font-mono text-[11px] tracking-widest text-white/35 uppercase">
                      {s.label}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Values */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Quality First',
                  desc: 'Every line of code, every pixel, every automation — built to the highest standard. No shortcuts.',
                  color: '#2563eb',
                },
                {
                  title: 'Always On Time',
                  desc: '100% on-time delivery record. We respect your deadlines because your business depends on them.',
                  color: '#7c3aed',
                },
                {
                  title: 'Globally Minded',
                  desc: 'Based in Pakistan, working with clients across the USA, Europe, Middle East, and beyond.',
                  color: '#0891b2',
                },
              ].map((v, i) => (
                <Reveal key={v.title} delay={0.15 * i}>
                  <div
                    className="p-6"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      backdropFilter: 'blur(20px)',
                    }}
                  >
                    <div
                      className="w-8 h-[2px] mb-5"
                      style={{ background: v.color }}
                    />
                    <h3 className="text-white font-medium text-lg mb-3">{v.title}</h3>
                    <p className="text-white/45 text-sm leading-relaxed">{v.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Spacer ── */}
        <div className="h-[100px] w-full" />

        {/* ══ SCREEN 4: FOOTER ══ */}
        <div ref={screen3Ref} className="pointer-events-auto" style={{ width: '90%', margin: '0 auto', paddingBottom: '64px' }}>
          <div
            style={{
              backgroundColor: 'rgba(26, 26, 26, 0.6)',
              backdropFilter: 'blur(80px)',
              WebkitBackdropFilter: 'blur(80px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              padding: 'clamp(32px, 4vw, 64px)',
            }}
          >

            {/* CTA Section */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '40px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                paddingBottom: 'clamp(48px, 4vw, 80px)',
              }}
            >
              <h2
                className="text-white"
                style={{
                  fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
                  fontWeight: 500,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.05,
                }}
              >
                Ready To Build<br />Your Digital Future?
              </h2>

              {/* Footer CTA button */}
              <div
                className="flex items-stretch gap-1 cursor-pointer"
                onMouseEnter={() => setArrowCycle2(c => c + 1)}
                onMouseLeave={() => setArrowCycle2(c => c + 1)}
              >
                <button
                  onClick={openModal}
                  className="flex items-center bg-white hover:bg-gray-100 transition-colors cursor-pointer"
                  style={{ padding: '20px 32px' }}
                >
                  <span className="font-mono text-[12px] text-black font-bold tracking-[-0.01em]">
                    START YOUR PROJECT
                  </span>
                </button>
                <button
                  onClick={openModal}
                  className="bg-white hover:bg-gray-100 transition-colors flex items-center justify-center overflow-hidden cursor-pointer"
                  style={{ padding: '20px 24px' }}
                >
                  {arrowCycle2 === 0 ? (
                    <ArrowRight className="w-5 h-5 text-black" />
                  ) : (
                    <span className="relative flex items-center justify-center">
                      <ArrowRight
                        key={`out2-${arrowCycle2}`}
                        className="w-5 h-5 text-black animate-fly-out absolute"
                      />
                      <ArrowRight
                        key={`in2-${arrowCycle2}`}
                        className="w-5 h-5 text-black animate-fly-in"
                      />
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Footer links grid */}
            <div
              style={{
                paddingTop: 'clamp(48px, 4vw, 64px)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: 'clamp(32px, 3vw, 48px)',
              }}
            >
              {/* Brand */}
              <div>
                <AumatixLogo />
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', maxWidth: '220px', lineHeight: 1.6, marginTop: '16px' }}>
                  We build websites, AI agents, and automation systems that help businesses grow. Based in Pakistan. Working globally.
                </p>
              </div>

              {/* Company */}
              <div>
                <p style={{ fontSize: '10px', fontFamily: 'monospace', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.3)', marginBottom: '16px' }}>COMPANY</p>
                {['About', 'Portfolio', 'Team', 'Contact'].map(link => (
                  <a key={link} href={`#${link.toLowerCase()}`} style={{ display: 'block', fontSize: '14px', color: 'rgba(255,255,255,0.6)', marginBottom: '10px' }}
                    className="hover:text-white transition-colors">{link}</a>
                ))}
              </div>

              {/* Services */}
              <div>
                <p style={{ fontSize: '10px', fontFamily: 'monospace', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.3)', marginBottom: '16px' }}>SERVICES</p>
                {['Web Development', 'AI Agents', 'Automation', 'Lead Generation'].map(s => (
                  <a key={s} href="#services" style={{ display: 'block', fontSize: '14px', color: 'rgba(255,255,255,0.6)', marginBottom: '10px' }}
                    className="hover:text-white transition-colors">{s}</a>
                ))}
              </div>

              {/* Connect */}
              <div>
                <p style={{ fontSize: '10px', fontFamily: 'monospace', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.3)', marginBottom: '16px' }}>CONNECT</p>
                {[
                  { label: 'GitHub', href: 'https://github.com/Huzaifah-Analyst' },
                  { label: 'Fiverr', href: 'https://www.fiverr.com/huzaifah273' },
                  { label: 'WhatsApp', href: 'https://wa.me/923361510430' },
                  { label: 'Email', href: 'mailto:aumatixsolutions@gmail.com' },
                ].map(l => (
                  <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
                    style={{ display: 'block', fontSize: '14px', color: 'rgba(255,255,255,0.6)', marginBottom: '10px' }}
                    className="hover:text-white transition-colors">{l.label}</a>
                ))}
              </div>
            </div>

            {/* Copyright bar */}
            <div
              style={{
                marginTop: '56px',
                paddingTop: '32px',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              <p style={{ fontSize: '11px', fontFamily: 'monospace', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.1em' }}>
                2026 AUMATIX SOLUTIONS. ALL RIGHTS RESERVED.
              </p>
              <div style={{ display: 'flex', gap: '24px' }}>
                {['PRIVACY', 'TERMS'].map(t => (
                  <a key={t} href="#"
                    style={{ fontSize: '11px', fontFamily: 'monospace', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.1em' }}
                    className="hover:text-white/60 transition-colors">{t}</a>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* ── Contact Modal ── */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)' }}
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg"
              style={{
                background: 'rgba(8,12,28,0.97)',
                border: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(40px)',
                padding: 'clamp(28px,4vw,48px)',
              }}
              onClick={e => e.stopPropagation()}
            >
              <button onClick={closeModal} className="absolute top-5 right-5 text-white/30 hover:text-white transition-colors cursor-pointer">
                <X size={18} />
              </button>

              {sent ? (
                <div className="text-center py-10">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-5"
                    style={{ background: 'rgba(37,99,235,0.15)', border: '1px solid rgba(37,99,235,0.3)' }}>
                    <ArrowRight size={20} style={{ color: '#2563eb' }} />
                  </div>
                  <h3 className="text-white font-medium text-xl mb-2">Message Sent!</h3>
                  <p className="text-white/45 text-sm">We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-white/35 uppercase mb-5">— Start Your Project</p>
                  <h3 className="text-white font-medium text-2xl mb-7 leading-tight tracking-tight">Tell us what<br/>you're building.</h3>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { key: 'name', label: 'Your Name', placeholder: 'John Smith', type: 'text' },
                        { key: 'email', label: 'Email', placeholder: 'john@company.com', type: 'email' },
                      ].map(f => (
                        <div key={f.key}>
                          <label className="block font-mono text-[10px] tracking-widest text-white/30 uppercase mb-2">{f.label}</label>
                          <input required type={f.type} placeholder={f.placeholder}
                            value={form[f.key as keyof typeof form]}
                            onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                            className="w-full px-4 py-3 text-sm text-white outline-none"
                            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }}
                            onFocus={e => (e.target.style.borderColor = '#2563eb')}
                            onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                          />
                        </div>
                      ))}
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] tracking-widest text-white/30 uppercase mb-2">Service</label>
                      <select required value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}
                        className="w-full px-4 py-3 text-sm text-white outline-none"
                        style={{ background: 'rgba(8,12,28,0.97)', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <option value="">Select a service...</option>
                        {['Website Design & Development','AI Agent / Chatbot','Business Automation','Custom Bot Development','ML / NLP Solution','Lead Generation Tool','Other'].map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] tracking-widest text-white/30 uppercase mb-2">Message</label>
                      <textarea required rows={4} placeholder="What do you want to build? Budget? Timeline?"
                        value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-3 text-sm text-white outline-none resize-none"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }}
                        onFocus={e => (e.target.style.borderColor = '#2563eb')}
                        onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                      />
                    </div>

                    {formError && <p className="text-[12px] text-red-400">{formError}</p>}

                    <button type="submit" disabled={sending}
                      className="w-full flex items-center justify-center gap-2 py-4 font-mono text-[12px] font-bold tracking-[-0.01em] transition-opacity disabled:opacity-50 cursor-pointer"
                      style={{ background: '#2563eb', color: 'white' }}>
                      {sending ? 'SENDING...' : <> SEND MESSAGE <ArrowRight size={14} /> </>}
                    </button>

                    <p className="text-center font-mono text-[10px] text-white/20 tracking-widest">WE RESPOND WITHIN 24 HOURS</p>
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
