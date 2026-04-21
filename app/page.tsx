"use client"
import { useState, useEffect } from 'react'
import { motion, Variants } from 'framer-motion'
import {
  Moon, Sun, Mail, ArrowLeft, Menu, X,
  TrendingUp, BarChart2, Video,
  PieChart, Zap, Star, Quote, CheckCircle2,
  Eye, Users, Heart, Award
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { supabase } from '@/lib/supabase'
import profilePhoto from './lo2_1.jpg'

// ════════════════════════════════════════════
// ANIMATION VARIANTS
// ════════════════════════════════════════════

const stagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.15 } }
}

const innerStagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
}

const cardEnter: Variants = {
  hidden:  { opacity: 0, scale: 0.96 },
  visible: { 
    opacity: 1, scale: 1,
    transition: { duration: 0.7, ease:[0.22, 1, 0.36, 1], staggerChildren: 0.1, delayChildren: 0.1 }
  }
}

const textReveal: Variants = {
  hidden:  { opacity: 0, y: 35, filter: 'blur(8px)' },
  visible: { 
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
}

const fadeInUp: Variants = {
  hidden:  { opacity: 0, y: 40, filter: 'blur(4px)' },
  visible: { 
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.8, ease:[0.22, 1, 0.36, 1] }
  }
}

// ── NAV LINKS ──
const NAV_LINKS =[
  { label: 'من أنا',  href: '#bio'      },
  { label: 'خدماتي', href: '#services' },
  { label: 'نتائجي', href: '#results'  },
  { label: 'عملائي', href: '#clients'  },
  { label: 'تواصل',  href: '#contact'  },
]

// ── CUSTOM ICONS ──
const InstagramIcon = ({ size = 24, ...props }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
)

const TikTokIcon = ({ size = 24, ...props }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.74a4.85 4.85 0 0 1-1.01-.05z"/>
  </svg>
)

// ── DECORATIVE ARCANE CUBE ──
const Cube = ({ size = 40, rotate = 0, opacity = 0.15, gradient = false }: any) => (
  <div
    className={`flex-shrink-0 transition-transform duration-700 hover:scale-110 hover:rotate-[25deg] cursor-default ${gradient ? 'bg-gradient-to-br from-orange-400 to-zinc-400 dark:from-orange-500 dark:to-zinc-600 border-none' : 'bg-transparent border border-orange-500/50'}`}
    style={{ width: size, height: size, borderRadius: size * 0.25, transform: `rotate(${rotate}deg)`, opacity }}
  />
)

// ════════════════════════════════════════════
// SILVER FLAME / ARCANE ENERGY COMPONENT
// ════════════════════════════════════════════
const SilverFlame = () => (
  <div className="absolute top-0 inset-x-0 pointer-events-none z-[2] overflow-hidden rounded-t-[inherit]" style={{ height: '60px' }} aria-hidden="true">
    <div className="absolute top-0 left-[5%] right-[5%] h-[1px] bg-gradient-to-r from-transparent via-zinc-400 dark:via-zinc-300 to-transparent opacity-60 group-hover:opacity-100 group-hover:via-zinc-300 dark:group-hover:via-white transition-opacity duration-500" />
    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-[70%] h-[30px] bg-gradient-to-b from-zinc-400/20 dark:from-zinc-300/20 to-transparent blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    
    <div className="absolute top-0 left-[30%] w-[1px] h-[25px] bg-gradient-to-b from-zinc-300/80 dark:from-white/80 to-transparent origin-bottom animate-flame-rise" style={{ animationDelay: '0s', animationDuration: '2.5s' }} />
    <div className="absolute top-0 left-[50%] w-[2px] h-[35px] bg-gradient-to-b from-zinc-400/90 dark:from-zinc-200/90 to-transparent origin-bottom animate-flame-rise" style={{ animationDelay: '0.6s', animationDuration: '3s' }} />
    <div className="absolute top-0 left-[70%] w-[1px] h-[20px] bg-gradient-to-b from-orange-500/70 dark:from-orange-400/80 to-transparent origin-bottom animate-flame-rise" style={{ animationDelay: '1.2s', animationDuration: '2.2s' }} />

    <div className="absolute top-[2px] left-[25%] w-[3px] h-[3px] rounded-full bg-zinc-300/80 dark:bg-white/80 animate-ember-drift" style={{ animationDelay: '0.3s', animationDuration: '2s' }} />
    <div className="absolute top-[1px] left-[60%] w-[2px] h-[2px] rounded-full bg-orange-500/90 dark:bg-orange-400/90 animate-ember-drift" style={{ animationDelay: '1.5s', animationDuration: '2.5s' }} />
    <div className="absolute top-[3px] left-[80%] w-[3px] h-[3px] rounded-full bg-zinc-400/70 dark:bg-zinc-200/70 animate-ember-drift" style={{ animationDelay: '0.8s', animationDuration: '2.8s' }} />

    <div className="absolute top-1 left-1/2 -translate-x-1/2 text-[8px] tracking-[0.4em] text-zinc-500/40 dark:text-zinc-400/50 font-mono select-none animate-pulse-slow">
      ◈ ✧ ◈
    </div>
  </div>
)

// ════════════════════════════════════════════
// GLOW CARD
// ════════════════════════════════════════════
const GlowCard = ({ children, className = '', ...props }: any) => (
  <motion.div
    variants={cardEnter}
    className={`relative group bg-white/80 dark:bg-[#0a0a0c]/80 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800/60 hover:border-orange-500/30 dark:hover:border-orange-500/40 rounded-[2rem] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(249,115,22,0.08)] active:scale-[0.98] ${className}`}
    {...props}
  >
    <SilverFlame />
    <div className="relative z-10 h-full flex flex-col">
      {children}
    </div>
  </motion.div>
)

export default function MohamedPortfolio() {
  const { theme, setTheme } = useTheme()
  const [formStatus, setFormStatus] = useState<'idle'|'loading'|'success'|'error'>('idle')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    const ids =['bio','services','results','clients','contact']
    const observers: IntersectionObserver[] =[]
    ids.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setActiveSection(id) },
        { threshold: 0.35 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  },[])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setFormStatus('loading')
    const fd = new FormData(e.currentTarget)
    const { error } = await supabase.from('contacts').insert([{
      name: fd.get('name'), email: fd.get('email'), message: fd.get('message')
    }])
    if (error) setFormStatus('error')
    else { setFormStatus('success'); e.currentTarget.reset() }
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen selection:bg-orange-500/30 bg-zinc-50 dark:bg-[#050507] text-zinc-900 dark:text-zinc-100 font-kufi transition-colors duration-500" dir="rtl">

      {/* ── NAVBAR ── */}
      <nav className="fixed w-full top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-[#0a0a0c]/80 border-b border-zinc-200 dark:border-zinc-800/60 transition-colors duration-500">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <span className="font-black text-2xl tracking-tight select-none cursor-pointer hover:scale-105 active:scale-95 transition-transform duration-300 drop-shadow-md text-zinc-900 dark:text-zinc-100" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            محمد ولاء<span className="text-orange-500">.</span>
          </span>

          <ul className="hidden md:flex items-center gap-2 bg-zinc-100/80 dark:bg-[#111115]/80 p-1.5 rounded-full border border-zinc-200 dark:border-zinc-800/80 shadow-md">
            {NAV_LINKS.map(({ label, href }) => {
              const id = href.replace('#','')
              const isActive = activeSection === id
              return (
                <li key={label}>
                  <a href={href} className={`relative px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 block z-10 hover:scale-105 active:scale-95 ${isActive ? 'text-orange-600 dark:text-orange-400' : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`}>
                    {label}
                    {isActive && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-orange-500/10 border border-orange-500/20 -z-10 shadow-sm dark:shadow-[0_0_15px_rgba(249,115,22,0.15)]" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-3">
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-3 rounded-2xl bg-zinc-100 dark:bg-[#111115] hover:bg-zinc-200 dark:hover:bg-zinc-800 hover:scale-110 active:scale-95 transition-all duration-300 border border-zinc-200 dark:border-zinc-800/80 text-zinc-500 dark:text-zinc-400 hover:text-orange-500 dark:hover:text-orange-400 shadow-md">
              {theme === 'dark' ? <Sun size={20}/> : <Moon size={20}/>}
            </button>
            <button onClick={() => setMobileOpen(p => !p)} className="md:hidden p-3 rounded-2xl bg-zinc-100 dark:bg-[#111115] hover:scale-110 active:scale-95 transition-all duration-300 border border-zinc-200 dark:border-zinc-800/80 text-zinc-500 dark:text-zinc-400">
              {mobileOpen ? <X size={20}/> : <Menu size={20}/>}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="md:hidden px-6 pb-6 bg-white/95 dark:bg-[#0a0a0c]/95 border-b border-zinc-200 dark:border-zinc-800/60 shadow-2xl backdrop-blur-xl">
            <div className="flex flex-col gap-2 pt-4">
              {NAV_LINKS.map(({ label, href }) => (
                <a key={label} href={href} onClick={() => setMobileOpen(false)} className="px-5 py-4 rounded-2xl font-bold bg-zinc-100 dark:bg-[#111115] hover:bg-orange-50 dark:hover:bg-orange-500/10 text-zinc-600 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-400 transition-all duration-300 border border-zinc-200 dark:border-zinc-800/50 hover:scale-[1.02] active:scale-[0.98]">
                  {label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-36 pb-20 space-y-36 relative">
        
        {/* Global Arcane Noise / Vignette Overlay */}
        <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_50%_0%,rgba(0,0,0,0.02),transparent_60%)] dark:bg-[radial-gradient(circle_at_50%_0%,rgba(30,35,50,0.15),transparent_60%)]" />

        {/* ── HERO ── */}
        <motion.section initial="hidden" animate="visible" variants={stagger} className="relative flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute top-0 left-0 opacity-10"><Cube size={64} rotate={18} gradient /></div>
            <div className="absolute top-16 left-24 opacity-[0.07]"><Cube size={32} rotate={35} /></div>
            <div className="absolute bottom-8 right-8 opacity-10"><Cube size={48} rotate={-20} gradient /></div>
          </div>

          <div className="flex-1 space-y-8">
            <motion.div variants={textReveal} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold bg-zinc-100/50 dark:bg-zinc-800/50 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700/50 backdrop-blur-md shadow-lg">
              <Zap size={16} className="text-orange-500/80"/> متخصص نمو السوشيال ميديا
            </motion.div>

            <motion.h1 variants={textReveal} className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.2] text-zinc-900 dark:text-zinc-100">
              انمو أسرع.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-orange-500 via-amber-400 to-orange-400 dark:from-orange-400 dark:via-amber-300 dark:to-orange-500 drop-shadow-[0_0_15px_rgba(249,115,22,0.2)]">
                وصّل أبعد.
              </span>
              <br/> حوّل أكثر.
            </motion.h1>

            <motion.p variants={textReveal} className="text-lg md:text-xl leading-relaxed max-w-xl font-medium text-zinc-600 dark:text-zinc-400">
              محمد ولاء — متخصص في تسويق السوشيال ميديا وتنمية الحسابات. بصمم استراتيجيات مبنية على بيانات حقيقية وبحقق أرقام مشاهدات وتفاعل مش بس أرقام على ورق.
            </motion.p>

            <motion.div variants={textReveal} className="pt-4 flex gap-4 flex-wrap">
              <a href="#contact" className="text-white dark:text-zinc-950 px-8 py-4 rounded-[1.5rem] font-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] bg-gradient-to-br from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400">
                ابدأ معايا <ArrowLeft size={20}/>
              </a>
              <a href="#results" className="text-zinc-700 dark:text-zinc-200 px-8 py-4 rounded-[1.5rem] font-bold transition-all duration-300 hover:scale-105 active:scale-95 bg-white dark:bg-[#111115] border border-zinc-200 dark:border-zinc-700/50 shadow-lg hover:shadow-xl hover:border-orange-500/30 dark:hover:border-orange-500/40 hover:bg-orange-50 dark:hover:bg-zinc-900">
                شوف النتائج
              </a>
            </motion.div>
          </div>

          <motion.div variants={fadeInUp} className="relative w-56 h-56 md:w-80 md:h-80 flex-shrink-0 group z-10">
            <div className="absolute -inset-10 bg-orange-500/10 dark:bg-orange-500/15 rounded-full blur-[80px] opacity-50 group-hover:opacity-100 group-hover:bg-orange-500/20 dark:group-hover:bg-orange-500/30 transition-all duration-700"></div>
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} className="absolute -inset-6 rounded-[2.5rem] border-2 border-dashed border-orange-500/30 opacity-50 group-hover:border-orange-500/60 group-hover:scale-[1.02] transition-all duration-700" />
            <div className="relative w-full h-full p-2.5 rounded-[2.5rem] bg-gradient-to-br from-zinc-200 to-zinc-400 dark:from-zinc-700 dark:to-zinc-900 group-hover:from-orange-400 group-hover:to-amber-500 transition-colors duration-700 shadow-2xl dark:group-hover:shadow-[0_0_40px_rgba(249,115,22,0.2)]">
              <div className="w-full h-full overflow-hidden rounded-[2.2rem] border-[3px] border-white dark:border-zinc-950 bg-zinc-100 dark:bg-zinc-900 relative">
                <img src={profilePhoto.src} alt="محمد ولاء" className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-2 transition-all duration-700 opacity-90 group-hover:opacity-100"/>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 px-5 py-3 rounded-2xl text-white dark:text-zinc-950 text-sm font-black shadow-[0_5px_20px_rgba(249,115,22,0.3)] bg-gradient-to-br from-orange-500 to-amber-500 flex items-center gap-2 group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-500 z-20 border border-orange-400 dark:border-orange-300">
              <Star size={16} className="fill-white dark:fill-zinc-950"/> نتائج حقيقية
            </div>
          </motion.div>
        </motion.section>

        {/* ── STATS STRIP ── */}
        <section className="relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <Eye size={24} className="text-orange-500"/>,  num: '+٥٠ مليون', label: 'مشاهدة محققة' },
              { icon: <Users size={24} className="text-zinc-500 dark:text-zinc-400 group-hover:text-orange-500 transition-colors duration-300"/>, num: '+٢٠', label: 'حساب تم تنميته' },
              { icon: <Heart size={24} className="text-amber-500"/>, num: '+٣٠٪',      label: 'معدل تفاعل' },
              { icon: <Award size={24} className="text-zinc-500 group-hover:text-amber-500 transition-colors duration-300"/>, num: '+٣ سنين', label: 'خبرة في المجال' },
            ].map(({ icon, num, label }) => (
              <GlowCard key={label} className="p-6 text-center">
                <motion.div variants={textReveal} className="flex justify-center p-3 inline-flex rounded-2xl bg-orange-50 dark:bg-zinc-900/80 border border-orange-100 dark:border-zinc-800 mx-auto group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-orange-100 dark:group-hover:bg-orange-500/10 transition-all duration-300 shadow-inner">{icon}</motion.div>
                <motion.p variants={textReveal} className="text-3xl font-black text-orange-500 mt-4">{num}</motion.p>
                <motion.p variants={textReveal} className="text-sm font-bold text-zinc-500 mt-1">{label}</motion.p>
              </GlowCard>
            ))}
          </div>
        </section>

        {/* ── BIO ── */}
        <section id="bio" className="scroll-mt-32">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={stagger} className="space-y-6">
              <motion.h2 variants={textReveal} className="text-sm font-black tracking-widest text-orange-500 uppercase">من أنا</motion.h2>
              <motion.h3 variants={textReveal} className="text-4xl lg:text-5xl font-black leading-tight text-zinc-900 dark:text-zinc-100">
                مين هو{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-l from-orange-500 to-amber-400">محمد ولاء؟</span>
              </motion.h3>
              <motion.p variants={textReveal} className="leading-relaxed text-lg font-medium text-zinc-600 dark:text-zinc-400">
                محمد متخصص في تنمية حسابات السوشيال ميديا وإدارة المحتوى الرقمي. بيشتغل مع صنّاع المحتوى والشخصيات العامة والبراندز عشان يحقق نمو حقيقي وقابل للقياس على إنستاجرام وتيك توك.
              </motion.p>
              <motion.p variants={textReveal} className="leading-relaxed text-lg font-medium text-zinc-600 dark:text-zinc-400">
                اشتغل مع بودكاست <strong className="font-black text-zinc-900 dark:text-white">فاهم</strong> وصفحة <strong className="font-black text-zinc-900 dark:text-white">الشيخ أحمد سالم</strong>، وحقق أرقام مشاهدات وتفاعل قوية. أسلوبه بيجمع بين استراتيجية المحتوى، تحليل الترند، وفهم عميق للخوارزميات.
              </motion.p>
              <motion.div variants={textReveal} className="space-y-3 pt-4">
                {['استراتيجية مبنية على بيانات', 'تحليل خوارزميات المنصات', 'تتبع الأداء وتحسينه المستمر', 'خبرة مع الشخصيات العامة'].map(item => (
                  <div key={item} className="flex items-center gap-3 group">
                    <div className="w-2 h-2 rounded-sm bg-orange-400 dark:bg-orange-500 group-hover:bg-orange-500 group-hover:scale-150 group-hover:shadow-[0_0_10px_rgba(249,115,22,0.8)] transition-all duration-300 transform rotate-45" />
                    <span className="text-base font-bold text-zinc-700 dark:text-zinc-300 group-hover:text-orange-500 transition-colors">{item}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <GlowCard className="p-8">
              <motion.h3 variants={textReveal} className="text-xl font-black pb-4 border-b border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100">المنصات والمهارات</motion.h3>
              <div className="grid grid-cols-2 gap-4 mt-6">
                {[
                  { icon: <InstagramIcon size={28} className="text-orange-500 group-hover:text-white transition-colors duration-300"/>, label: 'إنستاجرام', sub: 'Reels · Stories · Growth' },
                  { icon: <TikTokIcon size={28} className="text-zinc-500 group-hover:text-white transition-colors duration-300"/>, label: 'تيك توك', sub: 'Viral Content · Algorithm' },
                  { icon: <TrendingUp size={28} className="text-amber-500 group-hover:text-white transition-colors duration-300"/>, label: 'نمو الحسابات', sub: 'Strategy · Analytics' },
                  { icon: <Video size={28} className="text-zinc-500 group-hover:text-white transition-colors duration-300"/>, label: 'فيديو قصير', sub: 'Reels · Shorts · Clips' },
                ].map(({ icon, label, sub }) => (
                  <motion.div key={label} variants={textReveal} className="relative p-5 rounded-[1.5rem] flex flex-col gap-3 bg-white dark:bg-[#111115] border border-zinc-200 dark:border-zinc-800 shadow-sm hover:border-orange-500/50 hover:shadow-md dark:hover:shadow-[0_0_20px_rgba(249,115,22,0.15)] hover:-translate-y-1 active:scale-95 transition-all duration-300 group overflow-hidden cursor-default">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="p-2 w-fit rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-inner group-hover:border-orange-400 group-hover:bg-orange-500 group-hover:scale-110 transition-all duration-300 relative z-10">{icon}</div>
                    <div className="relative z-10">
                      <h4 className="font-black text-base text-zinc-800 dark:text-zinc-200">{label}</h4>
                      <p className="text-xs font-bold text-zinc-500">{sub}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlowCard>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section id="services" className="scroll-mt-32 space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={stagger} className="text-center max-w-2xl mx-auto space-y-4">
            <motion.h2 variants={textReveal} className="text-sm font-black tracking-widest text-orange-500 uppercase">خدماتي</motion.h2>
            <motion.h3 variants={textReveal} className="text-4xl lg:text-5xl font-black text-zinc-900 dark:text-zinc-100">إيه اللي بقدمه؟</motion.h3>
            <motion.p variants={textReveal} className="text-lg font-medium text-zinc-600 dark:text-zinc-400">خدمات مصممة عشان حسابك ينمو فعلاً، مش بس يتحرك.</motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: <InstagramIcon size={28} className="text-white group-hover:scale-110 transition-transform duration-300"/>, title: 'إدارة حسابات السوشيال ميديا', desc: 'تخطيط، نشر، تفاعل مع الجمهور، وتحليل الأداء لإنستاجرام وتيك توك.', tag: 'الأكثر طلباً' },
              { icon: <TrendingUp size={28} className="text-zinc-500 dark:text-zinc-400 group-hover:text-orange-500 group-hover:scale-110 transition-all duration-300"/>, title: 'استراتيجية النمو', desc: 'خطة محتوى مبنية على خوارزميات المنصة وسلوك جمهورك.', tag: null },
              { icon: <Video size={28} className="text-zinc-500 dark:text-zinc-400 group-hover:text-orange-500 group-hover:scale-110 transition-all duration-300"/>, title: 'محتوى الفيديو القصير', desc: 'إنتاج وتحسين Reels وتيك توك للانتشار والاحتفاظ بالمشاهد.', tag: null },
              { icon: <BarChart2 size={28} className="text-zinc-500 dark:text-zinc-400 group-hover:text-orange-500 group-hover:scale-110 transition-all duration-300"/>, title: 'تحليل الأداء والتقارير', desc: 'متابعة المؤشرات وتحسين الاستراتيجية بناءً على بيانات حقيقية.', tag: null },
              { icon: <PieChart size={28} className="text-zinc-500 dark:text-zinc-400 group-hover:text-orange-500 group-hover:scale-110 transition-all duration-300"/>, title: 'إدارة محتوى البودكاست', desc: 'تحويل الحلقات لكليبات قصيرة وتصاميم جذابة لكل المنصات.', tag: null },
              { icon: <Zap size={28} className="text-zinc-500 dark:text-zinc-400 group-hover:text-amber-500 group-hover:scale-110 transition-all duration-300"/>, title: 'تحسين الخوارزمية', desc: 'تقنيات مجربة لزيادة الظهور في الـ Explore Page والـ FYP.', tag: null },
            ].map(({ icon, title, desc, tag }) => (
              <GlowCard key={title} className="p-8">
                {tag && (
                  <span className="absolute top-6 left-6 text-xs font-black px-3 py-1.5 rounded-full text-white shadow-md dark:shadow-lg bg-gradient-to-br from-orange-500 to-amber-500 group-hover:scale-105 transition-transform duration-300 z-10">
                    {tag}
                  </span>
                )}
                <motion.div variants={textReveal} className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border transition-colors duration-300 ${tag ? 'bg-orange-500 border-orange-400 shadow-sm dark:shadow-[0_0_15px_rgba(249,115,22,0.3)]' : 'bg-zinc-50 dark:bg-zinc-900 border-zinc-100 dark:border-zinc-800 group-hover:border-orange-500/50 group-hover:bg-orange-50 dark:group-hover:bg-orange-500/10'}`}>
                  {icon}
                </motion.div>
                <motion.h3 variants={textReveal} className="text-xl font-black mb-3 text-zinc-900 dark:text-zinc-100">{title}</motion.h3>
                <motion.p variants={textReveal} className="text-base font-medium leading-relaxed text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-800 dark:group-hover:text-zinc-300 transition-colors duration-300">{desc}</motion.p>
              </GlowCard>
            ))}
          </div>
        </section>

        {/* ── RESULTS ── */}
        <section id="results" className="scroll-mt-32 space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={stagger} className="text-center max-w-2xl mx-auto space-y-4">
            <motion.h2 variants={textReveal} className="text-sm font-black tracking-widest text-orange-500 uppercase">النتائج</motion.h2>
            <motion.h3 variants={textReveal} className="text-4xl lg:text-5xl font-black text-zinc-900 dark:text-zinc-100">نتائج حقيقية</motion.h3>
            <motion.p variants={textReveal} className="text-lg font-medium text-zinc-600 dark:text-zinc-400">مش أرقام وهمية — ده شغل فعلي بنتائج موثّقة.</motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { client: 'بودكاست فاهم', platform: 'إنستاجرام + تيك توك', result: 'مليوني مشاهدة', detail: 'في شهرين من بداية إدارة المحتوى وإعادة الهيكلة.', accent: 'from-orange-500 to-amber-500', icon: <Video size={24} className="text-white"/> },
              { client: 'الشيخ أحمد سالم', platform: 'إنستاجرام', result: '+٤٠٪ تفاعل', detail: 'زيادة التفاعل خلال الشهر الأول بالاستراتيجية الجديدة.', accent: 'from-zinc-300 to-zinc-100 dark:from-zinc-800 dark:to-[#0a0a0c]', icon: <TrendingUp size={24} className="text-zinc-600 dark:text-zinc-300"/> },
              { client: 'حسابات خاصة', platform: 'تيك توك', result: '+١٠٠ ألف متابع', detail: 'نمو عضوي حقيقي في ٣ أشهر لحساب بدأ من الصفر.', accent: 'from-amber-400 to-orange-400 dark:from-zinc-600 dark:to-zinc-800', icon: <Users size={24} className="text-white dark:text-zinc-300"/> },
            ].map(({ client, platform, result, detail, accent, icon }) => (
              <GlowCard key={client} className="flex flex-col p-0 overflow-hidden">
                <div className={`relative h-40 bg-gradient-to-br ${accent} p-6 flex flex-col justify-between overflow-hidden group-hover:brightness-105 dark:group-hover:brightness-125 transition-all duration-500 border-b border-zinc-200 dark:border-zinc-800`}>
                  <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-[1.3] group-hover:rotate-12 transition-transform duration-700">
                    <Cube size={60} rotate={20} />
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-white/30 dark:bg-zinc-950/50 backdrop-blur-md flex items-center justify-center border border-white/40 dark:border-zinc-700/50 shadow-inner group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500">
                    {icon}
                  </div>
                  <div className="relative z-10 mt-auto">
                    <p className="text-zinc-700 dark:text-zinc-400 text-xs font-bold mb-1">{platform}</p>
                    <p className="text-zinc-950 dark:text-zinc-100 font-black text-lg leading-none">{client}</p>
                  </div>
                </div>
                <div className="p-8 space-y-3 flex-1 flex flex-col">
                  <motion.p variants={textReveal} className="text-3xl font-black text-orange-500 group-hover:scale-105 origin-right transition-all duration-300">{result}</motion.p>
                  <motion.p variants={textReveal} className="text-sm font-medium leading-relaxed text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-400">{detail}</motion.p>
                </div>
              </GlowCard>
            ))}
          </div>

          {/* Targeted Improvement Area: "ليه تختار محمد ولاء؟" Card */}
          <GlowCard className="relative p-10 md:p-14 flex flex-col md:flex-row gap-10 items-center justify-between overflow-hidden border-zinc-200 dark:border-zinc-700/80 hover:border-orange-400 dark:hover:border-zinc-400 shadow-sm dark:shadow-[0_0_20px_rgba(200,215,255,0.03)] hover:shadow-md dark:hover:shadow-[0_0_35px_rgba(249,115,22,0.15)] transition-all duration-500">
            {/* Subtle Ember ambient background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(249,115,22,0.08),transparent_65%)] pointer-events-none z-0"></div>
            
            <div className="space-y-4 md:w-1/3 relative z-10">
              <motion.h3 variants={textReveal} className="text-3xl font-black text-zinc-900 dark:text-zinc-100 drop-shadow-sm dark:drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]">ليه تختار محمد ولاء؟</motion.h3>
              <motion.p variants={textReveal} className="font-medium text-zinc-600 dark:text-zinc-400">اللي بيميزني مش بس الأرقام، لكن فهم المنصات وصناعة محتوى بيعيش.</motion.p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4 md:w-2/3 relative z-10">
              {['بيانات وليس تخمين', 'فهم عميق للخوارزميات', 'خبرة مع الشخصيات العامة', 'نمو طويل الأمد', 'تقارير أداء شفافة', 'محتوى مخصص'].map(item => (
                <motion.div variants={textReveal} key={item} className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-[#111115]/90 backdrop-blur-sm border border-zinc-200 dark:border-zinc-700/60 shadow-sm dark:shadow-[0_0_10px_rgba(255,255,255,0.02)] hover:shadow-md dark:hover:shadow-[0_0_15px_rgba(249,115,22,0.15)] hover:-translate-y-1 hover:border-orange-500/30 dark:hover:border-orange-500/50 transition-all duration-300 group">
                  <div className="w-2 h-2 rounded-sm bg-zinc-400 dark:bg-zinc-500 group-hover:bg-orange-500 dark:group-hover:bg-orange-400 group-hover:shadow-[0_0_12px_rgba(249,115,22,0.5)] dark:group-hover:shadow-[0_0_12px_rgba(249,115,22,0.9)] group-hover:scale-150 transition-all duration-300 transform rotate-45 flex-shrink-0" />
                  <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors duration-300">{item}</span>
                </motion.div>
              ))}
            </div>
          </GlowCard>
        </section>

        {/* ── CLIENTS ── */}
        <section id="clients" className="scroll-mt-32 space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={stagger} className="text-center max-w-2xl mx-auto space-y-4">
            <motion.h2 variants={textReveal} className="text-sm font-black tracking-widest text-orange-500 uppercase">عملائي</motion.h2>
            <motion.h3 variants={textReveal} className="text-4xl lg:text-5xl font-black text-zinc-900 dark:text-zinc-100">بيقولوا إيه عني؟</motion.h3>
            <motion.p variants={textReveal} className="text-lg font-medium text-zinc-600 dark:text-zinc-400">أشخاص وبراندز وثقوا فيّ وشافوا النتيجة.</motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'فريق بودكاست فاهم', role: 'بودكاست تعليمي', review: 'محمد غيّر شكل حضورنا خالص. المشاهدات اتضاعفت والتفاعل وصل لأرقام خيالية.', stars: 5 },
              { name: 'الشيخ أحمد سالم', role: 'شخصية عامة', review: 'الاحترافية واضحة. بيفهم إزاي يوصّل المحتوى الديني لجمهور الشباب بشكل عصري.', stars: 5 },
              { name: 'عميل خاص', role: 'براند شخصي', review: 'أعطيته حساب من الصفر، وفي أقل من ٣ شهور وصلنا لعشرات الآلاف من المتابعين.', stars: 5 },
            ].map(({ name, role, review, stars }) => (
              <GlowCard key={name} className="p-8 flex flex-col justify-between">
                <div className="space-y-4">
                  <motion.div variants={textReveal}><Quote size={28} className="text-zinc-300 dark:text-zinc-700 group-hover:text-orange-500/80 group-hover:scale-110 group-hover:-rotate-6 origin-left transition-all duration-300"/></motion.div>
                  <motion.p variants={textReveal} className="text-base font-medium leading-relaxed text-zinc-600 dark:text-zinc-400">{review}</motion.p>
                </div>
                <div className="pt-8 mt-auto">
                  <motion.div variants={textReveal} className="flex gap-1 mb-4">
                    {Array.from({ length: stars }).map((_,i) => (
                      <Star key={i} size={14} className="fill-orange-400 text-orange-400 dark:fill-zinc-600 dark:text-zinc-600 group-hover:fill-orange-500 group-hover:text-orange-500 dark:group-hover:fill-orange-500 dark:group-hover:text-orange-500 transition-colors duration-300" style={{ transitionDelay: `${i * 50}ms` }}/>
                    ))}
                  </motion.div>
                  <motion.div variants={textReveal} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-zinc-100 dark:text-zinc-950 text-base font-black shadow-inner bg-gradient-to-br from-zinc-600 to-zinc-800 dark:from-zinc-300 dark:to-zinc-500 group-hover:from-orange-400 group-hover:to-amber-500 dark:group-hover:from-orange-400 dark:group-hover:to-amber-500 transition-colors duration-500 border border-zinc-400">
                      {name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-black text-zinc-900 dark:text-zinc-200">{name}</p>
                      <p className="text-xs font-bold text-zinc-500 group-hover:text-orange-500 transition-colors duration-300">{role}</p>
                    </div>
                  </motion.div>
                </div>
              </GlowCard>
            ))}
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="pt-6">
            <motion.p variants={textReveal} className="text-center text-xs font-black tracking-widest uppercase mb-8 text-zinc-500 dark:text-zinc-600">شغلت مع</motion.p>
            <motion.div variants={textReveal} className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
              {['بودكاست فاهم', 'الشيخ أحمد سالم', 'براندات خاصة', 'صفحات تعليمية', 'صنّاع محتوى'].map(brand => (
                <span key={brand} className="text-lg md:text-xl font-black tracking-tight text-zinc-500 dark:text-zinc-600 hover:text-orange-500 dark:hover:text-orange-500 hover:scale-105 active:scale-95 transition-all duration-300 cursor-default">
                  {brand}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="scroll-mt-32 relative max-w-3xl mx-auto">
          <GlowCard className="p-10 md:p-14 text-center overflow-hidden border-orange-500/20 dark:border-zinc-800 group hover:border-orange-500/50 hover:shadow-[0_32px_64px_rgba(249,115,22,0.15)] transition-all duration-500">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px] text-zinc-200/50 dark:text-zinc-800/10 font-mono select-none pointer-events-none">
              ◈
            </div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={innerStagger} className="relative z-10 space-y-8">
              <div className="space-y-4">
                <motion.h2 variants={textReveal} className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100">جاهز تكبّر حسابك؟</motion.h2>
                <motion.p variants={textReveal} className="text-lg font-medium text-zinc-600 dark:text-zinc-400">ابعتلي رسالة دلوقتي وهرد عليك في أقل من ٢٤ ساعة.</motion.p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5 text-right mt-8 group/form">
                <div className="grid md:grid-cols-2 gap-5">
                  <motion.input variants={textReveal} required name="name" type="text" placeholder="الاسم" className="w-full rounded-[1.5rem] bg-white dark:bg-[#0a0a0c] border border-zinc-200 dark:border-zinc-800 px-6 py-4 text-zinc-900 dark:text-zinc-200 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-orange-500 dark:focus:ring-orange-500 focus:border-orange-500 dark:focus:border-orange-500 focus:scale-[1.01] hover:border-orange-300 dark:hover:border-orange-700/50 transition-all duration-300 text-right shadow-inner"/>
                  <motion.input variants={textReveal} required name="email" type="email" placeholder="البريد الإلكتروني" className="w-full rounded-[1.5rem] bg-white dark:bg-[#0a0a0c] border border-zinc-200 dark:border-zinc-800 px-6 py-4 text-zinc-900 dark:text-zinc-200 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-orange-500 dark:focus:ring-orange-500 focus:border-orange-500 dark:focus:border-orange-500 focus:scale-[1.01] hover:border-orange-300 dark:hover:border-orange-700/50 transition-all duration-300 text-right shadow-inner"/>
                </div>
                <motion.textarea variants={textReveal} required name="message" placeholder="إيه اللي محتاج فيه مساعدة؟" rows={5} className="w-full rounded-[1.5rem] bg-white dark:bg-[#0a0a0c] border border-zinc-200 dark:border-zinc-800 px-6 py-4 text-zinc-900 dark:text-zinc-200 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-orange-500 dark:focus:ring-orange-500 focus:border-orange-500 dark:focus:border-orange-500 focus:scale-[1.01] hover:border-orange-300 dark:hover:border-orange-700/50 transition-all duration-300 resize-none text-right shadow-inner"/>
                
                <motion.button variants={textReveal} disabled={formStatus === 'loading'} className="w-full text-white dark:text-zinc-950 py-5 rounded-[1.5rem] font-black text-lg hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-3 shadow-md dark:shadow-[0_0_20px_rgba(249,115,22,0.2)] hover:shadow-lg dark:hover:shadow-[0_0_30px_rgba(249,115,22,0.4)] bg-gradient-to-br from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 border border-orange-400">
                  {formStatus === 'loading' ? 'جاري الإرسال...' : <><Mail size={20}/> ابدأ رحلة النمو</>}
                </motion.button>
                
                {formStatus === 'success' && <p className="text-emerald-600 dark:text-emerald-400 text-center text-sm font-bold pt-2">تم الإرسال بنجاح! هتلاقي رد قريباً ✓</p>}
                {formStatus === 'error' && <p className="text-red-500 dark:text-red-400/80 text-center text-sm font-bold pt-2">حصل خطأ، حاول تاني.</p>}
              </form>

              <motion.div variants={textReveal} className="pt-8 mt-8 border-t border-zinc-200 dark:border-zinc-800/80 flex flex-wrap items-center justify-center gap-4 relative z-10">
                <a href="#" className="flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold bg-zinc-50 dark:bg-[#0a0a0c] hover:bg-orange-50 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-400 hover:border-orange-300 dark:hover:border-orange-500/50 hover:scale-105 active:scale-95 transition-all duration-300 group">
                  <InstagramIcon size={18} className="text-zinc-400 dark:text-zinc-500 group-hover:text-orange-500 transition-colors"/> إنستاجرام
                </a>
                <a href="#" className="flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold bg-zinc-50 dark:bg-[#0a0a0c] hover:bg-orange-50 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-400 hover:border-orange-300 dark:hover:border-orange-500/50 hover:scale-105 active:scale-95 transition-all duration-300 group">
                  <TikTokIcon size={18} className="text-zinc-400 dark:text-zinc-500 group-hover:text-orange-500 transition-colors"/> تيك توك
                </a>
              </motion.div>
            </motion.div>
          </GlowCard>
        </section>

      </main>

      {/* ── FOOTER ── */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800/80 py-10 mt-20 bg-zinc-50 dark:bg-[#050507] transition-colors duration-500">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm font-bold text-zinc-500 dark:text-zinc-600">
            © {new Date().getFullYear()} محمد ولاء. جميع الحقوق محفوظة.
          </p>
          <div className="group relative flex items-center justify-center w-12 h-12 rounded-[1rem] cursor-pointer bg-zinc-100 dark:bg-[#111115] border border-zinc-200 dark:border-zinc-800 hover:border-orange-500 hover:scale-110 active:scale-95 transition-all duration-300 shadow-sm dark:hover:shadow-[0_0_15px_rgba(249,115,22,0.15)]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-400 dark:text-zinc-500 group-hover:text-orange-500 transition-colors duration-300">
              <path d="M12 4L2 20H22L12 4Z"/>
              <path d="M12 4L16 20"/>
            </svg>
            <span className="absolute -top-12 scale-0 group-hover:scale-100 transition-transform duration-300 text-white dark:text-zinc-950 text-xs py-1.5 px-3 rounded-xl font-bold whitespace-nowrap shadow-xl bg-gradient-to-br from-orange-500 to-amber-500 origin-bottom border border-orange-400 dark:border-orange-300">
              صُنع في مصر ◈
            </span>
          </div>
        </div>
      </footer>

    </div>
  )
}