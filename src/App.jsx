import { useEffect, useRef, useState } from 'react'
import { motion, MotionConfig, AnimatePresence, animate, useInView, useVelocity, useScroll, useSpring, useMotionValue, useTransform } from 'framer-motion'
import { SiReact, SiNodedotjs, SiSpringboot, SiFlutter, SiGit, SiPostgresql, SiDocker, SiExpress } from 'react-icons/si'
import { FiSun, FiMoon } from 'react-icons/fi'
import { profile, services, projects, tech, timeline, gallery, sceneObjs, chips } from './data'

const Reveal = ({ children, delay = 0 }) => (
  <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }} transition={{ duration: .7, delay, ease: [.2, .7, .2, 1] }}>{children}</motion.div>
)

function Magnetic({ children, className, ...p }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const move = e => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * .25); y.set((e.clientY - r.top - r.height / 2) * .35) }
  return <motion.a {...p} className={className} style={{ x, y }} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0) }}
    whileTap={{ scale: .96 }} transition={{ type: 'spring', stiffness: 300 }}>{children}</motion.a>
}

function Tilt({ children, className, ...rest }) {
  const rx = useMotionValue(0), ry = useMotionValue(0)
  const move = e => {
    const r = e.currentTarget.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height
    ry.set((px - .5) * 12); rx.set((.5 - py) * 12)
    e.currentTarget.style.setProperty('--x', px * 100 + '%'); e.currentTarget.style.setProperty('--y', py * 100 + '%')
  }
  return <motion.div className={className} {...rest} onMouseMove={move} onMouseLeave={() => { rx.set(0); ry.set(0) }}
    style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }} transition={{ type: 'spring' }}>{children}</motion.div>
}

const X0 = 100, Y0 = 20, PW = 830, PH = 880, clamp = (v, a = -1, b = 1) => Math.max(a, Math.min(b, v))
const at = (x, y) => `${(x - X0) / PW * 100}% ${(y - Y0) / PH * 100}%`
const box = (cx, cy, rx, ry) => ({ left: `${(cx - rx - X0) / PW * 100}%`, top: `${(cy - ry - Y0) / PH * 100}%`, width: `${2 * rx / PW * 100}%`, height: `${2 * ry / PH * 100}%` })
const ICON = { React: [SiReact, '#61DAFB'], 'Node.js': [SiNodedotjs, '#5FA04E'], 'Spring Boot': [SiSpringboot, '#6DB33F'], Flutter: [SiFlutter, '#2AA7E6'], Git: [SiGit, '#F05032'], PostgreSQL: [SiPostgresql, '#4F7CC7'], Docker: [SiDocker, '#2496ED'], Express: [SiExpress, 'currentColor'] }
const Title = ({ children }) => (
  <div style={{ overflow: 'hidden', paddingBottom: 8, marginBottom: 40 }}>
    <motion.h2 style={{ margin: 0 }} initial={{ y: '110%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: .8, ease: [.2, .7, .2, 1] }}>{children}</motion.h2>
  </div>
)
function useMedia(q) {
  const [m, setM] = useState(() => matchMedia(q).matches)
  useEffect(() => { const l = matchMedia(q), f = () => setM(l.matches); l.addEventListener('change', f); return () => l.removeEventListener('change', f) }, [q])
  return m
}
function ThemeToggle() {
  const [t, setT] = useState(() => document.documentElement.classList.contains('light-theme') ? 'light' : 'dark')
  useEffect(() => {
    document.documentElement.className = t + '-theme'; document.documentElement.style.colorScheme = t
    try { localStorage.setItem('theme', t) } catch (e) { }
  }, [t])
  return (
    <button className="tbtn" onClick={() => setT(x => x === 'dark' ? 'light' : 'dark')} aria-label={t === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={t} initial={{ rotate: -90, scale: 0, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} exit={{ rotate: 90, scale: 0, opacity: 0 }} transition={{ duration: .2 }}>
          {t === 'dark' ? <FiSun /> : <FiMoon />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

function Portrait({ ready }) {
  const ref = useRef(null)
  const sp = { stiffness: 70, damping: 14 }, se = { stiffness: 260, damping: 22 }
  const hx = useSpring(0, sp), hy = useSpring(0, sp), ex = useSpring(0, se), ey = useSpring(0, se)
  const rotY = useTransform(hx, v => -v * 7), rotX = useTransform(hy, v => -v * 5), rotZ = useTransform(hx, v => v * 2)
  const tx = useTransform(hx, v => `${v * .5}%`), ty = useTransform(hy, v => `${v * .35}%`)
  const ix = useTransform(ex, v => `${v * 4.2 / PW * 100}%`), iy = useTransform(ey, v => `${v * 2.2 / PH * 100}%`)
  const [blink, setBlink] = useState(false)
  useEffect(() => {
    let last = Date.now(), t
    const move = e => {
      last = Date.now()
      const r = ref.current.getBoundingClientRect(), dx = e.clientX - (r.left + r.width * (592 - X0) / PW), dy = e.clientY - (r.top + r.height * (235 - Y0) / PH)
      const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260)
      ex.set(dx / d * k); ey.set(dy / d * k)
      hx.set(clamp(dx / (innerWidth * .45))); hy.set(clamp(dy / (innerHeight * .45)))
    }
    const idle = setInterval(() => { if (Date.now() - last > 2600) { const a = Math.random() * 2 - 1, b = Math.random() * 2 - 1; ex.set(a); ey.set(b * .6); hx.set(a * .5); hy.set(b * .4) } }, 1700)
    const loop = () => { t = setTimeout(() => { setBlink(true); setTimeout(() => setBlink(false), 140); loop() }, 2600 + Math.random() * 2800) }
    loop(); window.addEventListener('pointermove', move)
    return () => { window.removeEventListener('pointermove', move); clearInterval(idle); clearTimeout(t) }
  }, [])
  const lid = { duration: .07 }
  return (
    <motion.div className="portrait" ref={ref} initial={{ opacity: 0, y: 60 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: .3, duration: 1, ease: [.2, .7, .2, 1] }}>
      <img src="/body.webp" alt="" />
      <motion.div className="headwrap" style={{ rotateX: rotX, rotateY: rotY, rotateZ: rotZ, x: tx, y: ty, transformPerspective: 1100, transformOrigin: at(590, 405) }}>
        <img src="/head.webp" alt="Ayoub Gmati, développeur Full Stack et Mobile" />
        <motion.img src="/irisL.webp" alt="" style={{ x: ix, y: iy }} />
        <motion.img src="/irisR.webp" alt="" style={{ x: ix, y: iy }} />
        <motion.div className="lid" style={{ ...box(554, 223.5, 25, 8.5), background: '#fdac6a' }} animate={{ scaleY: blink ? 1 : 0 }} transition={lid} />
        <motion.div className="lid" style={{ ...box(646, 242.5, 26, 10), background: '#d88047', rotate: 14 }} animate={{ scaleY: blink ? 1 : 0 }} transition={lid} />
      </motion.div>
    </motion.div>
  )
}

function Floating({ i, cx, cy, w, depth, rot = 0, mx, my, ready, z, children }) {
  const x = useTransform(mx, v => v * depth), y = useTransform(my, v => v * depth * .7)
  return (
    <div className="slot" style={{ left: cx + '%', top: cy + '%', width: w ? w + '%' : 'auto', zIndex: z }}>
      <motion.div initial={{ opacity: 0, scale: .4, x: (cx - 50) * 16, y: (cy - 50) * 12, rotate: (i % 2 ? 1 : -1) * 50 }}
        animate={ready ? { opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 } : {}} transition={{ type: 'spring', stiffness: 60, damping: 13, delay: .5 + i * .07 }}>
        <motion.div style={{ x, y }}>
          <motion.div animate={{ y: [0, -11, 0], rotate: [rot, rot + 2.5, rot] }} transition={{ duration: 4 + (i % 5) * .9, repeat: Infinity, ease: 'easeInOut', delay: i * .3 }}
            whileHover={{ scale: 1.08 }}>{children}</motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}

function Scene({ ready }) {
  const mobile = useMedia('(max-width:700px)')
  const mx = useSpring(0, { stiffness: 60, damping: 18 }), my = useSpring(0, { stiffness: 60, damping: 18 })
  useEffect(() => {
    let last = Date.now()
    const m = e => { last = Date.now(); mx.set(clamp((e.clientX / innerWidth - .5) * 2)); my.set(clamp((e.clientY / innerHeight - .5) * 2)) }
    const idle = setInterval(() => { if (Date.now() - last > 2600) { mx.set(Math.random() * 2 - 1); my.set(Math.random() * 2 - 1) } }, 2200)
    window.addEventListener('pointermove', m); return () => { window.removeEventListener('pointermove', m); clearInterval(idle) }
  }, [])
  const pos = o => mobile ? o.m : o.d
  const objs = z => sceneObjs.map((o, i) => ({ o, i })).filter(({ o }) => o.z === z && pos(o)).map(({ o, i }) => {
    const [cx, cy, w] = pos(o)
    return <Floating key={o.id} i={i} cx={cx} cy={cy} w={w} depth={o.depth * (mobile ? .5 : 1)} rot={o.rot} mx={mx} my={my} ready={ready} z={z + 1}>
      <img className="obj" src={`/o/${o.id}.webp`} alt="" draggable="false" /></Floating>
  })
  const lamp = pos(sceneObjs[0])
  return (
    <div className="scene">
      <div className="aura" /><div className="orbit" /><div className="orbit o2" />
      {objs(0)}
      <Portrait ready={ready} />
      {objs(1)}
      {chips.filter(c => pos(c)).map((c, k) => {
        const [Icon, color] = ICON[c.n], [cx, cy] = pos(c)
        return <Floating key={c.n} i={k + 12} cx={cx} cy={cy} depth={38 * (mobile ? .5 : 1)} rot={0} mx={mx} my={my} ready={ready} z={4}>
          <span className="chip"><Icon style={{ color }} />{c.n}</span></Floating>
      })}
      <motion.div className="glow" style={{ left: lamp[0] + '%', top: lamp[1] + 3 + '%' }} animate={{ opacity: [.5, .95, .6, 1, .7] }} transition={{ duration: 3.2, repeat: Infinity }} />
    </div>
  )
}

function Hero({ ready }) {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI(n => (n + 1) % profile.roles.length), 2400); return () => clearInterval(t) }, [])
  return (
    <header className="hero"><div className="wrap">
      <div className="stagebox">
        <h1 aria-label={profile.name}>
          {profile.name.split(' ').map((w, wi) => <span key={wi} className="word">
            {[...w].map((c, ci) => <motion.span key={ci} initial={{ y: '110%', opacity: 0 }} animate={ready ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: .15 + (wi * 6 + ci) * .04, duration: .6, ease: [.2, .7, .2, 1] }}>{c}</motion.span>)}</span>)}
        </h1>
        <Scene ready={ready} />
      </div>
      <div className="copy">
        <p className="avail"><span className="dot" />Disponible pour des missions freelance</p>
        <div className="role"><AnimatePresence mode="wait">
          <motion.div key={i} initial={{ y: 30 }} animate={{ y: 0 }} exit={{ y: -30 }} transition={{ duration: .35 }}>{profile.roles[i]}</motion.div>
        </AnimatePresence></div>
        <p className="lead">Je conçois des sites et des applications web et mobiles rapides, bien dessinés et fiables, de l’idée à la mise en ligne.</p>
        <div className="cta">
          <Magnetic href="#contact" className="btn p">Me contacter</Magnetic>
          <Magnetic href="#projets" className="btn">Voir mes projets</Magnetic>
          <Magnetic href="/CV_Ayoub.pdf" download className="btn">Télécharger mon CV</Magnetic>
        </div>
      </div>
    </div></header>
  )
}

function Preloader({ onDone }) {
  const [n, setN] = useState(0)
  useEffect(() => { const c = animate(0, 100, { duration: 1.4, ease: 'easeInOut', onUpdate: v => setN(Math.round(v)), onComplete: onDone }); return () => c.stop() }, [])
  return <motion.div className="pre" exit={{ y: '-100%' }} transition={{ duration: .8, ease: [.7, 0, .2, 1] }}>
    <div><b>AG</b><i style={{ transform: `scaleX(${n / 100})` }} /><span>{n}%</span></div></motion.div>
}

function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 400, damping: 34 }), sy = useSpring(y, { stiffness: 400, damping: 34 })
  const [big, setBig] = useState(false), [fine, setFine] = useState(false)
  useEffect(() => {
    if (!matchMedia('(pointer:fine)').matches) return
    setFine(true)
    const m = e => { x.set(e.clientX); y.set(e.clientY); setBig(!!e.target.closest?.('a,button,input,textarea,[role=button]')) }
    window.addEventListener('pointermove', m); return () => window.removeEventListener('pointermove', m)
  }, [])
  return fine ? <motion.div className="ring" style={{ x: sx, y: sy }} animate={{ scale: big ? 1.9 : 1 }} /> : null
}

function Count({ to }) {
  const ref = useRef(null), inV = useInView(ref, { once: true }), [v, setV] = useState(0)
  useEffect(() => { if (inV) { const c = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: n => setV(Math.round(n)) }); return () => c.stop() } }, [inV])
  return <span ref={ref}>{v}</span>
}

function Modal({ p, onClose }) {
  useEffect(() => { const k = e => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [])
  return (
    <motion.div className="back" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="modal" role="dialog" aria-modal="true" aria-label={p.name} onClick={e => e.stopPropagation()}
        initial={{ scale: .85, y: 40, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: .9, opacity: 0 }} transition={{ type: 'spring', damping: 24, stiffness: 260 }}>
        <h3>{p.name}</h3><p>{p.text}</p>{p.role && <p><b>Mon rôle :</b> {p.role}</p>}
        <div className="tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
        <div className="cta" style={{ marginTop: 26 }}><a className="btn p" href={profile.github} target="_blank" rel="noreferrer">Voir le code sur GitHub</a><button className="btn" onClick={onClose}>Fermer</button></div>
      </motion.div>
    </motion.div>
  )
}

function Timeline() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const h = useTransform(scrollYProgress, [0, 1], [0, 1])
  return (
    <div className="tl" ref={ref}>
      <div className="rail"><motion.div className="fill" style={{ scaleY: h }} /></div>
      {timeline.map(([d, t, p], k) => <Reveal key={k}><div className="item"><small>{d}</small><h3>{t}</h3><p>{p}</p></div></Reveal>)}
    </div>
  )
}

export default function App() {
  const { scrollYProgress, scrollY } = useScroll()
  const sk = useSpring(useTransform(useVelocity(scrollY), [-2500, 2500], [-7, 7]), { stiffness: 200, damping: 30 })
  const [ready, setReady] = useState(false), [open, setOpen] = useState(null)
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 20 })
  const [sent, setSent] = useState(false)
  useEffect(() => {
    const m = e => { document.body.style.setProperty('--mx', e.clientX + 'px'); document.body.style.setProperty('--my', e.clientY + 'px') }
    window.addEventListener('pointermove', m); return () => window.removeEventListener('pointermove', m)
  }, [])
  const submit = e => {
    e.preventDefault(); const f = new FormData(e.target)
    const body = `${f.get('message')}\n\n${f.get('name')} (${f.get('email')})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Projet freelance : ' + f.get('name'))}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  return (
    <MotionConfig reducedMotion="user">
      <Cursor />
      <AnimatePresence>{!ready && <Preloader onDone={() => setReady(true)} />}</AnimatePresence>
      <AnimatePresence>{open && <Modal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
      <motion.div className="bar" style={{ scaleX }} />
      <nav><div className="wrap"><b>AG</b>
        <ul><li><a href="#services">Services</a></li><li><a href="#projets">Projets</a></li><li><a href="#parcours">Parcours</a></li><li><a href="#contact">Contact</a></li></ul><ThemeToggle />
      </div></nav>
      <main>
        <Hero ready={ready} />
        <div className="marquee" aria-hidden="true"><motion.div style={{ skewX: sk }}><div className="track">{[...tech, ...tech].map((t, k) => <span key={k}>{t}</span>)}</div></motion.div></div>
        <div className="wrap stats">{[[4, 'stages réalisés'], [10, 'sprints Scrum'], [4, 'projets présentés'], [4, 'langues parlées']].map(([n, l]) => <Reveal key={l}><b><Count to={n} /></b><span>{l}</span></Reveal>)}</div>
        <section id="services"><div className="wrap"><Title>Ce que je peux faire pour vous</Title>
          <div className="grid">{services.map(([t, p], k) => <Reveal key={t} delay={k * .06}><Tilt className="card"><h3>{t}</h3><p>{p}</p></Tilt></Reveal>)}</div></div></section>
        <section id="projets"><div className="wrap"><Title>Projets réalisés</Title>
          <div className="grid">{projects.map((p, k) => <Reveal key={p.name} delay={k * .06}><Tilt className="card click" role="button" tabIndex={0} onClick={() => setOpen(p)} onKeyDown={e => e.key === 'Enter' && setOpen(p)}><h3>{p.name}</h3><p>{p.text}</p><small className="more">Voir les détails</small>
            <div className="tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div></Tilt></Reveal>)}</div>
          <Reveal><p style={{ marginTop: 28 }}><a className="btn" href={profile.github} target="_blank" rel="noreferrer">Tout le code sur GitHub</a></p></Reveal></div></section>
        <section id="quotidien"><div className="wrap"><Title>Mon quotidien de développeur</Title>
          <div className="grid">{gallery.map(([src, cap], k) => <Reveal key={src} delay={k * .05}><Tilt className="shot"><motion.img src={src} alt={cap} loading="lazy"
            initial={{ clipPath: 'inset(0 0 100% 0)' }} whileInView={{ clipPath: 'inset(0 0 0% 0)' }} viewport={{ once: true }} transition={{ duration: .9, ease: [.7, 0, .2, 1] }} /><span>{cap}</span></Tilt></Reveal>)}</div></div></section>
        <section id="parcours"><div className="wrap"><Title>Parcours</Title><Timeline /></div></section>
        <section id="contact"><div className="wrap"><Title>Parlons de votre projet</Title>
          <Reveal><form onSubmit={submit}>
            <input name="name" placeholder="Votre nom" required aria-label="Votre nom" />
            <input name="email" type="email" placeholder="Votre email" required aria-label="Votre email" />
            <textarea name="message" rows="5" placeholder="Décrivez votre projet" required aria-label="Votre projet" />
            <motion.button className="btn p" whileTap={{ scale: .96 }} whileHover={{ scale: 1.03 }}>{sent ? 'Message prêt à envoyer' : 'Envoyer le message'}</motion.button>
          </form>
          <div className="links"><a href={profile.whatsapp} target="_blank" rel="noreferrer">WhatsApp {profile.phone}</a>
            <a href={'mailto:' + profile.email}>{profile.email}</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></div></Reveal></div></section>
      </main>
      <footer>© 2026 Ayoub Gmati · Kébili, Tunisie</footer>
    </MotionConfig>
  )
}
