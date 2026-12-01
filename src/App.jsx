import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence, animate } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import * as C from './content.js'
import { createPortal } from 'react-dom'
import Remote from './Remote.jsx'
import { startHost, remoteUrl, useUI, setUI, getUI } from './remote.js'
import { Egg, Truck, Store, Users, Snowflake, Factory, ClipboardList, SearchCheck, Star, Scale, ListChecks, Target, UserRound, Bot, Play, Check, X, Warehouse, Sprout, Handshake, HeartPulse, ShieldCheck, Gavel, Briefcase, Receipt, Eye, Gem, Building2, Home, ArrowRight, MessageSquare, Clock, AlertTriangle, Wrench, BadgeCheck, ArrowDown } from 'lucide-react'

const Ico = ({ I, size = 'clamp(40px,6.4vh,60px)' }) => (
  <span style={{ width: size, height: size, borderRadius: 16, background: 'linear-gradient(135deg,#ff6b00,#ff9a3d)', color: '#fff', display: 'inline-grid', placeItems: 'center', boxShadow: '0 8px 20px #ff6b0044', flexShrink: 0 }}><I size="55%" strokeWidth={2} /></span>
)

const { STAGES, SLIDES } = C
const EASE = [0.16, 1, 0.3, 1]

/* ---------- helpers ---------- */
const R = ({ i = 0, children, className = '', style, y = 36, x = 0, scale = 1 }) => (
  <motion.div className={className} style={style}
    initial={{ opacity: 0, y, x, scale: scale === 1 ? 1 : 0.85 }}
    animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
    transition={{ duration: 0.9, delay: 0.25 + i * 0.12, ease: EASE }}>{children}</motion.div>
)

function Counter({ to, dec = 0, suffix = '', dur = 1.6, from = 0, delay = 0.4 }) {
  const [v, setV] = useState(from)
  useEffect(() => {
    const c = animate(from, to, { duration: dur, delay, ease: EASE, onUpdate: (n) => setV(n) })
    return () => c.stop()
  }, [to])
  return <>{v.toFixed(dec).replace('.', ',')}{suffix}</>
}

function Logo({ h = 44 }) {
  const [err, setErr] = useState(false)
  return err
    ? <b className="hd" style={{ color: 'var(--or)', fontSize: h * 0.5 }}>MI CHACRA</b>
    : <img src={C.LOGO} alt="Avícola Mi Chacra" style={{ height: h }} onError={() => setErr(true)} crossOrigin="anonymous" />
}

function Head({ stage, kicker, title, wide }) {
  const s = stage && STAGES[stage]
  return (
    <div>
      <R><span className="kicker">{stage && <i style={{ background: s.color }}>{stage}</i>}{kicker}</span></R>
      <R i={1}><h1 className={'title' + (wide ? ' wide' : '')}>{title}</h1></R>
    </div>
  )
}

const Blobs = ({ dark }) => (<>
  <motion.div className="blob" style={{ width: 460, height: 460, background: '#ff6b00', top: -140, right: -120, opacity: dark ? .28 : .22 }}
    animate={{ x: [0, -40, 0], y: [0, 50, 0] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }} />
  <motion.div className="blob" style={{ width: 340, height: 340, background: '#ffb347', bottom: -120, left: -80, opacity: dark ? .15 : .25 }}
    animate={{ x: [0, 50, 0], y: [0, -40, 0] }} transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }} />
</>)

/* ---------- mapa PHVA ---------- */
const CLAUSES = { P: 'Cláusulas 4 y 6', H: 'Cláusulas 7 y 8', V: 'Cláusula 9', A: 'Cláusula 10' }
function PhvaMap({ active, size = 520 }) {
  const pos = { P: [0, 0], H: [1, 0], V: [1, 1], A: [0, 1] }
  const keys = ['P', 'H', 'V', 'A']
  return (
    <div style={{ position: 'relative', width: size, maxWidth: '100%', aspectRatio: '1', display: 'grid', gridTemplate: '1fr 1fr/1fr 1fr', gap: 12 }}>
      {keys.map((k, n) => {
        const s = STAGES[k]; const on = !active || active === k
        const pts = C.POINTS.filter(p => p[1] === k)
        const right = pos[k][0] === 1, bottom = pos[k][1] === 1
        const head = (
          <div key="h" style={{ textAlign: right ? 'right' : 'left' }}>
            <div className="hd" style={{ fontSize: size * .15, fontWeight: 900, lineHeight: .9 }}>{k}</div>
            <div className="hd" style={{ fontWeight: 700, fontSize: size * .05 }}>{s.name}</div>
            <div style={{ fontSize: size * .026, opacity: .85, fontWeight: 600 }}>{CLAUSES[k]}</div>
          </div>)
        const dots = (
          <div key="d" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: right ? 'flex-end' : 'flex-start', maxWidth: '78%', alignSelf: right ? 'flex-end' : 'flex-start' }}>
            {pts.map(([n2], j) => (
              <motion.span key={n2} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: .5 + n * .12 + j * .05, type: 'spring', stiffness: 400, damping: 14 }}
                style={{ width: size * .058, height: size * .058, borderRadius: '50%', background: '#fff', color: s.color, display: 'grid', placeItems: 'center', font: `800 ${size * .026}px var(--hd)` }}>{n2}</motion.span>
            ))}
          </div>)
        return (
          <motion.div key={k} initial={{ opacity: 0, scale: .6, rotate: -8 }} animate={{ opacity: on ? 1 : .28, scale: active === k ? 1.04 : 1, rotate: 0 }}
            transition={{ duration: .8, delay: .15 + n * .12, ease: EASE }}
            style={{ gridColumn: pos[k][0] + 1, gridRow: pos[k][1] + 1, background: s.color, color: '#fff', borderRadius: 28, padding: '4.5%', display: 'flex', flexDirection: 'column', gap: size * .015, justifyContent: bottom ? 'flex-end' : 'flex-start', alignItems: right ? 'flex-end' : 'flex-start', boxShadow: active === k ? `0 0 0 5px #fff, 0 0 0 9px ${s.color}, 0 24px 50px ${s.color}66` : '0 10px 30px #0002', zIndex: active === k ? 3 : 1 }}>
            {bottom ? [dots, head] : [head, dots]}
          </motion.div>
        )
      })}
      {/* centro: Liderazgo (cláusula 5) */}
      <motion.div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', pointerEvents: 'none', zIndex: 5 }}
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: .9, type: 'spring', stiffness: 120, damping: 12 }}>
        <div style={{ position: 'relative', width: size * .27, height: size * .27, display: 'grid', placeItems: 'center' }}>
          <motion.svg viewBox="0 0 100 100" style={{ position: 'absolute', inset: -size * .035, width: 'calc(100% + ' + size * .07 + 'px)', height: 'calc(100% + ' + size * .07 + 'px)' }}
            animate={{ rotate: 360 }} transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}>
            <circle cx="50" cy="50" r="47" fill="none" stroke="#fff" strokeWidth="2.2" strokeDasharray="14 9" strokeLinecap="round" />
          </motion.svg>
          <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: '#fff', boxShadow: '0 10px 34px #0004', display: 'grid', placeItems: 'center', textAlign: 'center', color: 'var(--ink)' }}>
            <div>
              <div className="hd" style={{ fontSize: size * .075, fontWeight: 900, lineHeight: 1, color: 'var(--or)' }}>5</div>
              <div className="hd" style={{ fontSize: size * .036, fontWeight: 800, lineHeight: 1.05 }}>Liderazgo</div>
              <div style={{ fontSize: size * .02, color: 'var(--muted)', fontWeight: 600, marginTop: 2 }}>Cláusula 5</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

/* ---------- diapositivas ---------- */
function Intro() {
  const word = (t, d) => t.split(' ').map((w, i) => (
    <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', marginRight: '.25em' }}>
      <motion.span style={{ display: 'inline-block' }} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: .9, delay: d + i * .12, ease: EASE }}>{w}</motion.span></span>))
  const dots = Array.from({ length: 14 }, (_, i) => ({ x: (i * 37) % 100, s: 6 + (i * 7) % 16, d: 7 + (i * 3) % 9, o: (i * 0.7) % 5 }))
  return (
    <div className="body" style={{ position: 'relative', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      {dots.map((d, i) => (
        <motion.span key={i} style={{ position: 'absolute', left: d.x + '%', bottom: -30, width: d.s, height: d.s, borderRadius: '50%', background: i % 3 ? '#ff6b0055' : '#ffb34766' }}
          animate={{ y: [0, -900], opacity: [0, .9, 0] }} transition={{ duration: d.d, repeat: Infinity, delay: d.o, ease: 'easeInOut' }} />))}
      <div style={{ position: 'relative', zIndex: 2, display: 'grid', justifyItems: 'center', gap: 'clamp(8px,1.8vh,18px)' }}>
        <div style={{ position: 'relative', display: 'grid', placeItems: 'center', width: 'clamp(130px,24vh,230px)', height: 'clamp(130px,24vh,230px)' }}>
          {[1, 1.35].map((m, i) => (
            <motion.span key={i} style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '2px dashed #ff6b0088', scale: m }}
              animate={{ rotate: i ? -360 : 360 }} transition={{ duration: 22 + i * 10, repeat: Infinity, ease: 'linear' }} />))}
          <motion.span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle,#ff6b0066,transparent 70%)', scale: 1.5 }}
            animate={{ opacity: [.5, 1, .5], scale: [1.4, 1.7, 1.4] }} transition={{ duration: 3.5, repeat: Infinity }} />
          <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 90, damping: 11, delay: .2 }}
            style={{ position: 'relative', background: '#fff', borderRadius: '50%', width: '82%', height: '82%', display: 'grid', placeItems: 'center', boxShadow: '0 20px 60px #ff6b0055', animation: 'float 5s ease-in-out infinite' }}>
            <Logo h={'clamp(70px,13vh,125px)'} /></motion.div>
        </div>
        <span className="kicker" style={{ marginTop: 'clamp(18px,4vh,40px)' }}>Trabajo Final Integrador</span>
        <h1 className="hd" style={{ fontWeight: 900, fontSize: 'clamp(30px,7.4vh,78px)', lineHeight: 1, color: '#fff' }}>
          {word('Avícola', .5)}<span style={{ color: 'var(--or)' }}>{word('Mi Chacra', .7)}</span></h1>
        <R i={4} y={16}><p style={{ color: '#d6d3d1', fontSize: 'clamp(14px,2.4vh,22px)' }}>Implementación de un Sistema de Gestión de la Calidad · ISO 9001:2015</p></R>
        <R i={5} y={16}><div style={{ display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
          <span className="chip" style={{ background: '#ff6b00', color: '#fff', border: 0 }}>{C.MATERIA}</span>
          <span style={{ color: '#a8a29e', fontSize: 'clamp(12px,1.9vh,17px)' }}>Profesores: <b style={{ color: '#fff' }}>{C.PROFESORES.join(' · ')}</b></span></div></R>
        <div style={{ display: 'flex', gap: 'clamp(8px,1.2vw,16px)', flexWrap: 'wrap', justifyContent: 'center', marginTop: 8 }}>
          {C.INTEGRANTES.map((n, i) => (
            <motion.div key={n} initial={{ opacity: 0, y: 40, scale: .8 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 1.1 + i * .12, type: 'spring', stiffness: 140, damping: 14 }}
              whileHover={{ y: -8, scale: 1.06 }} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 16px 8px 8px', borderRadius: 99, background: '#1c1917', border: '1px solid #44403c', color: '#fff', fontWeight: 600, fontSize: 'clamp(12px,1.9vh,17px)' }}>
              <span style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg,#ff6b00,#ffb347)', display: 'grid', placeItems: 'center', font: '800 14px var(--hd)' }}>{n.split(' ').map(w => w[0]).slice(0, 2).join('')}</span>{n}</motion.div>))}
        </div>
        <motion.span animate={{ opacity: [.3, 1, .3], x: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} style={{ color: '#a8a29e', fontSize: 'clamp(11px,1.7vh,15px)', marginTop: 8 }}>Presioná → para comenzar</motion.span>
      </div>
    </div>
  )
}

function Problem() {
  return (
    <div className="body" style={{ flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <R><span className="kicker">Auditoría de diagnóstico A00/2026 · 3 de 20 pedidos</span></R>
      <motion.div className="big" initial={{ scale: .5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.2, ease: EASE, delay: .2 }}>
        <Counter to={15} suffix=" %" />
      </motion.div>
      <R i={3}><p className="hd" style={{ fontSize: 'clamp(20px,4vh,44px)', fontWeight: 700, maxWidth: '22ch', margin: '0 auto' }}>de los pedidos <b style={{ fontWeight: 700 }}>de la muestra</b> salieron con <span style={{ color: 'var(--or)' }}>error de precio</span></p></R>
      <R i={5}><div style={{ marginTop: 28, display: 'flex', gap: 14, justifyContent: 'center', alignItems: 'center' }}>
        <span className="chip" style={{ background: '#ff6b0022', color: '#ffb27a', border: 0, fontSize: 'clamp(14px,2.4vh,22px)' }}>Meta: ≤ 2 %</span>
        <span style={{ color: '#a8a29e', fontSize: 'clamp(13px,2vh,18px)' }}>Punto 15.7</span></div></R>
    </div>
  )
}

function Cover() {
  return (
    <div className="body grid2">
      <div>
        <R><Logo h={70} /></R>
        <R i={1}><span className="kicker" style={{ marginTop: 22 }}>Trabajo Final Integrador · Sistema de Gestión de la Calidad</span></R>
        <R i={2}><h1 className="title wide" style={{ fontSize: 'clamp(30px,7vh,76px)' }}>Avícola <em>Mi Chacra</em><br />ISO 9001:2015</h1></R>
        <R i={3}><p style={{ color: 'var(--muted)', fontSize: 'clamp(14px,2.2vh,20px)', marginBottom: 18 }}>Un ciclo PHVA completo sobre el proceso Gestión de ventas</p></R>
      </div>
      <div style={{ display: 'grid', placeItems: 'center' }}><PhvaMap size={Math.min(520, typeof window !== 'undefined' ? window.innerHeight * .62 : 480)} /></div>
    </div>
  )
}

function QR() {
  return (
    <div className="body grid2">
      <div>
        <Head kicker="Participá" title={<>Respondan como si fueran <em>clientes</em></>} />
        <R i={3}><p style={{ color: 'var(--grey)', fontSize: 'clamp(15px,2.6vh,24px)', maxWidth: '30ch' }}>Escaneen el QR: los resultados los vemos más adelante, en <b style={{ color: STAGES.V.color }}>Verificar</b>.</p></R>
      </div>
      <div style={{ display: 'grid', placeItems: 'center' }}>
        <motion.div initial={{ scale: .3, rotate: -20, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 120, damping: 12, delay: .4 }}
          style={{ background: '#fff', padding: 'clamp(14px,3vh,30px)', borderRadius: 32, boxShadow: '0 30px 70px #ff6b0033', animation: 'pulse 2.4s infinite' }}>
          <QRCodeSVG value={C.SURVEY_URL} size={Math.min(380, typeof window !== 'undefined' ? window.innerHeight * .5 : 340)} fgColor="#0c0a09" level="M" />
        </motion.div>
      </div>
    </div>
  )
}

const Cards = ({ items, cols = 3 }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols},1fr)`, gap: 'clamp(10px,1.6vw,20px)', width: '100%' }}>
    {items.map((c, i) => (
      <R key={i} i={2 + i}><motion.div className="card" style={{ height: '100%' }} whileHover={{ rotate: -1 }}>
        <div style={{ marginBottom: 10 }}><Ico I={c.icon} /></div><h3>{c.t}</h3><p>{c.d}</p>
      </motion.div></R>
    ))}
  </div>
)

const FLOW = [
  { I: Sprout, t: 'Granjas', d: 'Entre Ríos · Eduardo Stertz e Hijos' },
  { I: Warehouse, t: 'Cámaras de frío', d: '0 a 4 °C · reposición diaria' },
  { I: Truck, t: 'Flota propia', d: '5 térmicos + 1 utilitario' },
  { I: Store, t: 'Clientes', d: 'B2B y hogares tucumanos' },
]
const VALORES = ['Calidad', 'Compromiso y responsabilidad', 'Mejora continua', 'Eficiencia', 'Confiabilidad', 'Orientación al cliente']
const EJES = [
  { I: ShieldCheck, t: 'Sanitario', items: ['Código Alimentario Argentino (Ley 18.284)', 'SENASA: DTE y habilitación de cámaras', 'Bromatología SIPROSA y carnet de manipulador'] },
  { I: Truck, t: 'Transporte', items: ['Ley 24.449 y VTV', 'RUTA', 'Licencia profesional y LINTI', 'Habilitación sanitaria de vehículos'] },
  { I: Briefcase, t: 'Laboral', items: ['Contrato de Trabajo (Ley 20.744) y CCT', 'ART (Ley 24.557)', 'Higiene y Seguridad (Ley 19.587) · EPP'] },
  { I: Receipt, t: 'Comercial', items: ['ARCA / DGR: remitos y facturación', 'Defensa del Consumidor (Ley 24.240)'] },
]
const COMUNIDAD = [
  { I: Handshake, t: 'Impulso a economías locales', d: 'Abastecimiento previsible y precios competitivos para comercios de barrio y supermercados.' },
  { I: HeartPulse, t: 'Calidad nutricional', d: 'Proteínas frescas, sin exceso de salmuera, de alto rendimiento.' },
  { I: ShieldCheck, t: 'Seguridad y trazabilidad', d: 'Cadena de frío controlada de la recepción a la entrega.' },
]

function Stat({ to, suffix = '', label, i, dec = 0, text }) {
  return (
    <R i={2 + i} x={-40} y={0}><motion.div className="card" whileHover={{ x: 8 }} style={{ padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 14 }}>
      <div className="hd" style={{ fontSize: 'clamp(26px,5vh,46px)', fontWeight: 900, color: 'var(--or)', minWidth: '2.4ch', lineHeight: 1 }}>{text ?? <Counter to={to} dec={dec} suffix={suffix} dur={1.4} delay={.6 + i * .15} />}</div>
      <p style={{ lineHeight: 1.25 }}>{label}</p></motion.div></R>
  )
}

function Company() {
  const { tab, eje } = useUI()
  const setTab = (v) => setUI({ tab: v })
  const setEje = (v) => setUI({ eje: v })
  const tabs = [['Quiénes somos', Building2], ['Misión y valores', Eye], ['Marco legal', Gavel], ['Impacto local', Handshake]]
  const panel = [
    // 0 · cadena
    <div key="0" style={{ display: 'grid', gap: 16 }}>
      <p style={{ color: 'var(--grey)', fontSize: 'clamp(13px,2.1vh,19px)' }}>Modelo híbrido <b>B2B + hogares</b>: el eslabón que lleva la producción diaria de Entre Ríos a las mesas tucumanas.</p>
      <div style={{ display: 'flex', alignItems: 'stretch', gap: 6 }}>
        {FLOW.map((f, i) => (
          <div key={f.t} style={{ display: 'flex', alignItems: 'center', flex: 1, gap: 6 }}>
            <motion.div className="card" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 + i * .15, ease: EASE, duration: .7 }}
              style={{ flex: 1, padding: '14px 10px', textAlign: 'center', height: '100%' }}>
              <div style={{ display: 'grid', placeItems: 'center', marginBottom: 8 }}><Ico I={f.I} size="clamp(38px,5.6vh,52px)" /></div>
              <h3 style={{ fontSize: 'clamp(13px,2vh,18px)' }}>{f.t}</h3><p style={{ fontSize: 'clamp(11px,1.6vh,14px)' }}>{f.d}</p></motion.div>
            {i < 3 && <motion.span animate={{ x: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.4, delay: i * .25 }} style={{ color: 'var(--or)', fontWeight: 900, fontSize: 22 }}>›</motion.span>}
          </div>))}
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{['Carnicerías', 'Pollerías', 'Supermercados', 'Comercios gastronómicos', 'Hogares'].map(t => <span className="chip" key={t}>{t}</span>)}</div>
    </div>,
    // 1 · MVV
    <div key="1" style={{ display: 'grid', gap: 12 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {[['Misión', Target, 'Abastecer a comercios y mayoristas de Tucumán con pollo, derivados y huevos de calidad: precios competitivos, atención personalizada y logística propia confiable.'], ['Visión', Eye, 'Ser la distribuidora mayorista referente de Tucumán por calidad, precio, servicio y eficiencia logística, creciendo como socio estratégico.']].map(([t, I, d], i) => (
          <motion.div key={t} className="card" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 + i * .15, ease: EASE, duration: .7 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}><Ico I={I} size="clamp(34px,4.8vh,44px)" /><h3 style={{ margin: 0 }}>{t}</h3></div><p style={{ fontSize: 'clamp(12px,1.9vh,17px)' }}>{d}</p></motion.div>))}
      </div>
      <div className="kicker">Valores</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{VALORES.map((v, i) => (
        <motion.span key={v} className="chip" initial={{ opacity: 0, scale: .6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .4 + i * .08, type: 'spring' }} whileHover={{ scale: 1.1, background: '#ff6b00', color: '#fff' }} style={{ cursor: 'default' }}>{v}</motion.span>))}</div>
    </div>,
    // 2 · legal
    <div key="2" style={{ display: 'grid', gap: 12 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
        {EJES.map((e, i) => (
          <motion.button key={e.t} onClick={() => setEje(i)} whileHover={{ y: -4 }} whileTap={{ scale: .96 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 + i * .1 }}
            style={{ border: '2px solid ' + (eje === i ? 'var(--or)' : 'var(--bd)'), background: eje === i ? 'var(--or-l)' : '#fff', borderRadius: 16, padding: '12px 8px', cursor: 'pointer', display: 'grid', justifyItems: 'center', gap: 6, font: '700 clamp(12px,1.9vh,16px) var(--hd)', color: 'var(--ink2)' }}>
            <Ico I={e.I} size="clamp(34px,5vh,46px)" />{e.t}</motion.button>))}
      </div>
      <AnimatePresence mode="wait"><motion.ul key={eje} className="list" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: .35 }}>
        {EJES[eje].items.map(t => <li key={t}>{t}</li>)}</motion.ul></AnimatePresence>
    </div>,
    // 3 · comunidad
    <div key="3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
      {COMUNIDAD.map((c, i) => (
        <motion.div key={c.t} className="card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 + i * .15, ease: EASE, duration: .7 }}>
          <div style={{ marginBottom: 10 }}><Ico I={c.I} /></div><h3>{c.t}</h3><p style={{ fontSize: 'clamp(12px,1.9vh,17px)' }}>{c.d}</p></motion.div>))}
    </div>,
  ]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <Head stage="P" kicker="Bloque 1 · Cláusula 4 · Contexto de la organización" title={<>Nuestro <em>contexto</em>: quiénes somos</>} wide />
      <div className="body grid2" style={{ gridTemplateColumns: '1fr 2.3fr', alignItems: 'start', gap: 'clamp(14px,2.4vw,36px)' }}>
        <div style={{ display: 'grid', gap: 10 }}>
          <Stat to={8} label="años en Tucumán" i={0} />
          <Stat to={20} label="personas: 2 socios y 18 colaboradores" i={1} />
          <Stat to={6} label="vehículos propios" i={2} />
          <Stat text="0–4 °C" label="cadena de frío" i={3} />
        </div>
        <div>
          <R i={2} y={20}><div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
            {tabs.map(([n, I], i) => (
              <button key={n} onClick={() => setTab(i)} style={{ position: 'relative', border: 0, cursor: 'pointer', padding: '10px 16px', borderRadius: 99, background: 'transparent', font: '700 clamp(12px,1.9vh,16px) var(--bd-f)', color: tab === i ? '#fff' : 'var(--grey)', display: 'flex', gap: 8, alignItems: 'center', zIndex: 1 }}>
                {tab === i && <motion.span layoutId="tabpill" transition={{ type: 'spring', stiffness: 380, damping: 30 }} style={{ position: 'absolute', inset: 0, borderRadius: 99, background: 'var(--or)', zIndex: -1, boxShadow: '0 8px 20px #ff6b0055' }} />}
                <I size={16} />{n}</button>))}
          </div></R>
          <AnimatePresence mode="wait"><motion.div key={tab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: .4, ease: EASE }}>{panel[tab]}</motion.div></AnimatePresence>
        </div>
      </div>
    </div>
  )
}

const NAVY = '#1e3a6e'
const DArrow = ({ v, delay = 0 }) => (
  <motion.svg viewBox={v ? '0 0 16 40' : '0 0 40 16'} style={{ width: v ? 'clamp(10px,1.4vh,14px)' : 'clamp(24px,3vw,36px)', height: v ? 'clamp(24px,4vh,36px)' : 'clamp(10px,1.4vh,14px)', overflow: 'visible' }}
    animate={{ scale: [1, 1.18, 1], opacity: [.7, 1, .7] }} transition={{ duration: 1.8, repeat: Infinity, delay }}>
    <path d={v ? 'M8 2 L1 11 H6 V29 H1 L8 38 L15 29 H10 V11 H15 Z' : 'M2 8 L11 1 V6 H29 V1 L38 8 L29 15 V10 H11 V15 Z'} fill="#1c1917" />
  </motion.svg>
)
const PBox = ({ t, hl, d = 0, grow }) => (
  <motion.div initial={{ opacity: 0, y: 18, scale: .9 }} animate={{ opacity: 1, y: 0, scale: hl ? 1.14 : 1 }} transition={{ delay: .9 + d * .07, type: 'spring', stiffness: 160, damping: 15 }}
    whileHover={{ y: -4, scale: hl ? 1.2 : 1.05 }}
    style={{ position: 'relative', zIndex: hl ? 3 : 1, background: hl ? 'linear-gradient(135deg,#ff6b00,#ff8a2b)' : '#ececea', color: hl ? '#fff' : 'var(--ink2)', borderRadius: hl ? 12 : 8, padding: hl ? 'clamp(8px,1.6vh,15px) clamp(12px,1.4vw,20px)' : 'clamp(6px,1.3vh,12px) clamp(8px,1vw,14px)', textAlign: 'center', fontWeight: hl ? 900 : 600, fontSize: hl ? 'clamp(12px,2.1vh,19px)' : 'clamp(10px,1.7vh,15px)', lineHeight: 1.2, minWidth: grow ? 0 : 'clamp(86px,10vw,140px)', flex: grow ? '1 1 0' : undefined, display: 'grid', placeItems: 'center', boxShadow: hl ? '0 14px 34px #ff6b00aa' : '0 2px 6px #0002', outline: hl ? '3px solid #fff' : 'none', outlineOffset: hl ? 2 : 0, animation: hl ? 'pulse 1.8s infinite' : 'none', cursor: 'default' }}>
    {hl && <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.6 }}
      style={{ position: 'absolute', top: '50%', left: '100%', marginLeft: 14, marginTop: '-0.9em', background: '#1c1917', color: '#fff', borderRadius: 99, padding: '3px 10px', whiteSpace: 'nowrap', font: '800 clamp(8px,1.25vh,11px) var(--bd-f)', letterSpacing: '.12em', textTransform: 'uppercase', boxShadow: '0 4px 10px #0004' }}>★ Proceso elegido</motion.span>}
    {t}</motion.div>
)
const PGroup = ({ title, color, rows, d = 0, style, grow }) => (
  <motion.div initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .4 + d * .15, duration: .7, ease: EASE }}
    style={{ background: color, borderRadius: 10, padding: 'clamp(5px,1vh,10px) clamp(8px,1vw,14px) clamp(8px,1.4vh,14px)', display: 'flex', flexDirection: 'column', gap: 'clamp(5px,1vh,9px)', justifyContent: 'center', minHeight: 0, ...style }}>
    <div className="hd" style={{ color: '#fff', fontWeight: 800, textAlign: 'center', fontSize: 'clamp(11px,1.9vh,17px)' }}>{title}</div>
    {rows.map((r, i) => <div key={i} style={{ display: 'flex', gap: 'clamp(6px,.8vw,12px)', justifyContent: 'center', flexWrap: grow ? 'nowrap' : 'wrap' }}>{r.map((b, j) => <PBox key={b} t={b} grow={grow} hl={b === 'Gestión de Ventas'} d={d * 2 + i * 3 + j} />)}</div>)}
  </motion.div>
)
const PARTES = ['Propietarios y Dirección', 'Empleados (18 colaboradores)', 'Clientes: minoristas, medianos y mayoristas', 'Consumidores finales', 'Proveedor principal: Eduardo Stertz e Hijos', 'Organismos de control: SENASA y Bromatología']

function ProcessMap() {
  const { pi } = useUI()
  const bar = (left) => (
    <motion.div onClick={() => setUI({ pi: !getUI().pi })} initial={{ scaleY: 0, opacity: 0 }} animate={{ scaleY: 1, opacity: 1 }} transition={{ delay: .2, duration: .9, ease: EASE }} whileHover={{ filter: 'brightness(1.25)' }}
      style={{ gridColumn: left ? 1 : 7, gridRow: '1 / -1', background: NAVY, borderRadius: 10, display: 'grid', placeItems: 'center', cursor: 'pointer', color: '#fff', font: '700 clamp(12px,2vh,18px) var(--hd)', letterSpacing: '.06em', writingMode: 'vertical-rl', transform: left ? 'rotate(180deg)' : 'none' }}>
      Partes interesadas</motion.div>)
  // línea en codo de cada lado: arranca en el título y baja hasta Apoyo/Gestión
  const lineCell = (left, row) => {
    const first = row === 1, last = row === 6
    return (
      <motion.div key={'l' + left + row} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} style={{ gridColumn: left ? 2 : 6, gridRow: row, position: 'relative' }}>
        <div style={{ position: 'absolute', [left ? 'left' : 'right']: 'calc(50% - 1px)', width: 0, top: first ? '50%' : -8, bottom: last ? '50%' : -8, borderLeft: '2px solid #1c1917' }} />
      </motion.div>)
  }
  const elbow = (left, row) => (
    <motion.div key={'e' + left + row} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.3, duration: .8, ease: EASE }}
      style={{ gridColumn: left ? '2 / 4' : '5 / 7', gridRow: row, position: 'relative', transformOrigin: left ? 'left' : 'right' }}>
      <div style={{ position: 'absolute', top: '50%', [left ? 'left' : 'right']: 'calc(.6vw - 1px)', [left ? 'right' : 'left']: 0, borderTop: '2px solid #1c1917' }}>
        <span style={{ position: 'absolute', top: -6, [left ? 'right' : 'left']: -1, borderTop: '6px solid transparent', borderBottom: '6px solid transparent', [left ? 'borderLeft' : 'borderRight']: '10px solid #1c1917' }} /></div>
    </motion.div>)
  const side = (left) => [2, 4].map((r, i) => <div key={'a' + left + r} style={{ gridColumn: left ? 3 : 5, gridRow: r, display: 'grid', placeItems: 'center' }}><DArrow delay={i * .3} /></div>)
  const comm = (row) => (
    <div style={{ gridColumn: 4, gridRow: row, display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
      <DArrow v delay={.2} /><span style={{ fontSize: 'clamp(9px,1.4vh,13px)', color: 'var(--grey)', fontWeight: 600 }}>Comunicación interna eficaz</span><DArrow v delay={.5} /></div>)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', minHeight: 0 }}>
      <R><span className="kicker"><i>P</i>Bloque 1 · Cláusula 4.4 · Mapa de procesos del SGC</span></R>
      <div style={{ flex: 1, minHeight: 0, position: 'relative', display: 'grid', marginTop: 10, gap: 'clamp(3px,.6vh,6px) 0',
        gridTemplateColumns: 'clamp(40px,4.6vw,64px) clamp(10px,1.2vw,18px) clamp(26px,3.2vw,44px) 1fr clamp(26px,3.2vw,44px) clamp(10px,1.2vw,18px) clamp(40px,4.6vw,64px)',
        gridTemplateRows: 'minmax(0,.9fr) minmax(0,1.8fr) minmax(0,.45fr) minmax(0,3fr) minmax(0,.45fr) minmax(0,2.3fr)' }}>
        {bar(true)}{bar(false)}
        {[1, 2, 3, 4, 5, 6].map(r => lineCell(true, r))}{[1, 2, 3, 4, 5, 6].map(r => lineCell(false, r))}
        {[1, 6].map(r => elbow(true, r))}{[1, 6].map(r => elbow(false, r))}
        {side(true)}{side(false)}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3, duration: .8, ease: EASE }}
          style={{ gridColumn: 4, gridRow: 1, background: NAVY, borderRadius: 10, display: 'grid', placeItems: 'center', color: '#fff' }}>
          <h1 className="hd" style={{ fontWeight: 700, fontSize: 'clamp(18px,3.8vh,36px)' }}>Mapa General de Procesos</h1></motion.div>
        <div style={{ gridColumn: 4, gridRow: 2, display: 'grid' }}><PGroup grow d={1} title="Procesos Estratégicos" color="#0f6b66" rows={[['Gestión de Cumplimiento Legal y Normativo', 'Gestión del Plan de Calidad', 'Planificación de compras y proyecciones de stock', 'Planificación Estratégica Institucional']]} /></div>
        {comm(3)}
        <div style={{ gridColumn: 4, gridRow: 4, display: 'grid' }}><PGroup d={2} title="Procesos Operativos" color="#c99700" rows={[['Recepción de Mercadería', 'Gestión de Ventas'], ['Control y Almacenamiento', 'Logística y Distribución', 'Postventa']]} /></div>
        {comm(5)}
        <div style={{ gridColumn: 4, gridRow: 6, display: 'grid', gridTemplateColumns: '1.25fr auto 1fr', alignItems: 'stretch' }}>
          <PGroup d={3} title="Procesos de Apoyo" color="#d35400" rows={[['Control de Stock', 'Administración y Finanzas'], ['Rendición de Cuentas']]} />
          <div style={{ display: 'grid', placeItems: 'center', padding: '0 clamp(2px,.5vw,8px)' }}><DArrow delay={.4} /></div>
          <PGroup d={4} title="Procesos de Gestión" color="#46146b" rows={[['Gestión de no Conformidades']]} />
        </div>
        <AnimatePresence>{pi && (
          <motion.div key="pi" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setUI({ pi: false })}
            style={{ position: 'absolute', inset: 0, zIndex: 10, background: '#0c0a09bb', backdropFilter: 'blur(6px)', display: 'grid', placeItems: 'center', borderRadius: 14 }}>
            <motion.div initial={{ scale: .8, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: .9, opacity: 0 }} transition={{ type: 'spring', stiffness: 200, damping: 18 }}
              className="card" style={{ maxWidth: 520 }} onClick={e => e.stopPropagation()}>
              <div className="kicker" style={{ marginBottom: 10 }}>Partes interesadas · cláusula 4.2</div>
              <ul className="list">{PARTES.map((t, i) => <motion.li key={t} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .15 + i * .07 }}>{t}</motion.li>)}</ul>
            </motion.div></motion.div>)}</AnimatePresence>
      </div>
    </div>
  )
}

const Foda = () => {
  const q = [['F', 'Fortalezas', '#16a34a', 'Interno'], ['D', 'Debilidades', '#ea580c', 'Interno'], ['O', 'Oportunidades', '#0ea5a4', 'Externo'], ['A', 'Amenazas', '#78716c', 'Externo']]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <Head stage="P" kicker="Bloque 1 · Cláusulas 4.1 y 4.3 · Análisis FODA" title={<>Análisis <em>interno</em> y <em>externo</em></>} wide />
      <div className="body" style={{ alignItems: 'center' }}><div className="swot" style={{ gap: 'clamp(8px,1.4vh,14px)' }}>
        {q.map(([k, n, c, tag], i) => (
          <R key={k} i={2 + i} y={0} x={i % 2 ? 60 : -60}><motion.div className="q" style={{ background: c, height: '100%', padding: 'clamp(10px,1.8vh,20px)' }} whileHover={{ scale: 1.02 }}>
            <h3 style={{ display: 'flex', alignItems: 'baseline', gap: 10, fontSize: 'clamp(16px,2.6vh,26px)' }}><span style={{ fontSize: '1.5em', opacity: .5 }}>{k}</span>{n}<small style={{ marginLeft: 'auto', fontSize: '.5em', opacity: .8, letterSpacing: '.12em', textTransform: 'uppercase' }}>{tag}</small></h3>
            <ul style={{ padding: 0 }}>{C.FODA[k].map(([code, t], j) => (
              <motion.li key={code} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .9 + i * .15 + j * .1 }} whileHover={{ x: 6, background: '#ffffff26' }}
                style={{ display: 'flex', gap: 10, alignItems: 'center', borderRadius: 10, padding: 'clamp(4px,.8vh,8px) 4px', fontSize: 'clamp(11px,1.85vh,17px)', lineHeight: 1.25 }}>
                <b style={{ background: '#fff', color: c, borderRadius: 8, padding: '2px 7px', fontFamily: 'var(--hd)', fontSize: '.9em', flexShrink: 0 }}>{code}</b>{t}</motion.li>))}</ul>
          </motion.div></R>))}
      </div></div>
    </div>
  )
}

const Risks = () => {
  const tone = (p, i) => { const s = p * i; return s >= 6 ? '#ef444433' : s >= 3 ? '#f59e0b33' : '#16a34a2a' }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <Head stage="P" kicker="Bloque 2 · Cláusula 6.1 · Riesgo = P × I" title={<>Riesgos y <em>oportunidades</em></>} />
      <div className="body grid2" style={{ gridTemplateColumns: 'auto 1fr', justifyItems: 'start', gap: 'clamp(20px,4vw,60px)' }}>
        <R i={2}><div style={{ display: 'flex', gap: 10 }}>
          <div className="hd" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', color: 'var(--muted)', fontWeight: 700, textAlign: 'center' }}>PROBABILIDAD →</div>
          <div><div className="risk">
            {[3, 2, 1].flatMap(p => [1, 2, 3].map(i => <div key={p + '-' + i} className="c" style={{ background: tone(p, i) }} />))}
            {C.RISKS.map((r, n) => (
              <motion.div key={r.id} className="rk" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1 + n * .2, type: 'spring' }}
                style={{ left: `calc(${(r.i - .5) * 33.3}% + ${r.dx}px)`, top: `${(3 - r.p + .5) * 33.3}%`, background: 'var(--or)', animationDelay: n * .4 + 's' }}>{r.id}</motion.div>))}
          </div><div className="hd" style={{ textAlign: 'center', color: 'var(--muted)', fontWeight: 700, marginTop: 6 }}>IMPACTO →</div></div></div></R>
        <div style={{ display: 'grid', gap: 12, width: '100%' }}>
          <R i={3}><div className="card" style={{ padding: '14px 18px' }}><h3>Riesgos y tratamiento</h3>
            {C.RISK_TXT.map(([a, b]) => <p key={a} style={{ margin: '5px 0', fontSize: 'clamp(12px,1.9vh,17px)' }}><b>{a}</b><br /><span style={{ color: 'var(--or-h)' }}>→ {b}</span></p>)}</div></R>
          <R i={4}><div className="card" style={{ padding: '14px 18px', borderColor: '#0ea5a4' }}><h3 style={{ color: '#0ea5a4' }}>Oportunidades</h3>
            <ul className="list" style={{ marginTop: 6 }}>{C.OPORT.map(t => <li key={t} style={{ fontSize: 'clamp(12px,1.9vh,17px)' }}>{t}</li>)}</ul></div></R>
        </div>
      </div>
    </div>
  )
}

const Policy = () => (
  <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
    <Head stage="P" kicker="Bloque 3 · Cláusulas 5.2 y 6.2" title={<>Política y <em>objetivos SMART</em></>} />
    <div className="body grid2" style={{ gridTemplateColumns: '1fr 1.7fr', alignItems: 'center' }}>
      <R i={2}><div className="card" style={{ background: 'var(--or)', color: '#fff', border: 0 }}>
        <h3 style={{ color: '#fff' }}>Política de la Calidad</h3>
        <ul className="list" style={{ marginTop: 10 }}>{C.POLITICA.map(t => <li key={t} style={{ color: '#fff', fontSize: 'clamp(12px,1.9vh,17px)' }}>{t}</li>)}</ul></div></R>
      <R i={3}><table className="tbl" style={{ borderSpacing: '0 6px' }}><thead><tr><th>Objetivo</th><th>Indicador</th><th>Meta</th><th>Resp.</th></tr></thead><tbody>
        {C.OBJETIVOS.map((o, i) => <motion.tr key={i} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .7 + i * .12, ease: EASE, duration: .8 }}>
          <td style={{ padding: '8px 14px', fontSize: 'clamp(11px,1.8vh,16px)' }}><b>{o.n}</b></td><td style={{ padding: '8px 14px', fontSize: 'clamp(11px,1.8vh,16px)' }}>{o.ind}</td><td className="ac" style={{ padding: '8px 14px', fontSize: 'clamp(11px,1.8vh,16px)' }}>{o.meta}</td><td style={{ padding: '8px 14px', fontSize: 'clamp(11px,1.8vh,16px)' }}>{o.resp}</td></motion.tr>)}</tbody></table></R>
    </div>
  </div>
)

const Zoom = () => (
  <div className="body grid2">
    <div><Head stage="H" kicker="Bloque 4 · Cláusulas 4.4 y 8.2" title={<>¿Por qué <em>Gestión de ventas</em>?</>} />
      <R i={2}><p style={{ fontSize: 'clamp(15px,2.4vh,22px)', color: 'var(--grey)', maxWidth: '34ch' }}>Es donde <b>nace el pedido</b>: de acá dependen la facturación, la hoja de ruta y el reparto. Los precios se cargaban a mano y había cambios de último momento.</p></R></div>
    <div style={{ display: 'grid', gap: 16 }}>
      {[[UserRound, '2 vendedores', 'WhatsApp Web y teléfono, de 8 a 14 h. Registran en una planilla Excel.'], [Bot, 'Agente de IA', 'Pedidos de lunes a sábado de 06:30 a 18 h; consultas las 24 h. Conectado al stock y los precios.']].map(([e, t, d], i) => (
        <R key={t} i={3 + i} x={60} y={0}><motion.div className="card" style={{ display: 'flex', gap: 18, alignItems: 'center' }} whileHover={{ x: -8 }}>
          <Ico I={e} size="clamp(48px,8vh,72px)" /><div><h3>{t}</h3><p>{d}</p></div></motion.div></R>))}
    </div>
  </div>
)

const Mini = ({ title, items, chip, i = 2 }) => (
  <R i={i}><div className="card" style={{ height: '100%', padding: 'clamp(10px,1.8vh,18px)' }}>
    <div className="kicker" style={{ marginBottom: 8 }}>{title}</div>
    {chip
      ? <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{items.map(t => <span key={t} className="chip" style={{ fontSize: 'clamp(10px,1.5vh,14px)', padding: '4px 10px' }}>{t}</span>)}</div>
      : <ul className="list" style={{ gap: 4 }}>{items.map(t => <li key={t} style={{ fontSize: 'clamp(11px,1.65vh,15px)' }}>{t}</li>)}</ul>}
  </div></R>
)

const Ficha = () => {
  const F = C.FICHA
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <Head stage="H" kicker="Bloque 4 · Ficha de proceso" title={<>Ficha del proceso <em>{F.codigo}</em></>} />
      <div className="body" style={{ flexDirection: 'column', gap: 'clamp(8px,1.6vh,16px)', justifyContent: 'center' }}>
        <R i={1}><div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[F.codigo, 'Versión ' + F.version, 'Rev. ' + F.rev, 'Responsable: ' + F.resp].map(t => <span key={t} className="chip">{t}</span>)}</div></R>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 56px 1.5fr 56px 1fr', alignItems: 'stretch', gap: 6 }}>
          <Mini title="Entradas" items={F.entradas} i={2} />
          <motion.div style={{ display: 'grid', placeItems: 'center', color: 'var(--or)' }} animate={{ x: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}><ArrowRight size={34} /></motion.div>
          <R i={3}><div className="card" style={{ height: '100%', background: 'linear-gradient(135deg,#ff6b00,#e05e00)', color: '#fff', border: 0, padding: 'clamp(12px,2vh,22px)' }}>
            <div className="kicker" style={{ color: '#ffe8d1', marginBottom: 6 }}>Proceso · Gestión de Ventas</div>
            <p style={{ color: '#fff', fontSize: 'clamp(11px,1.75vh,16px)', margin: '0 0 8px' }}><b>Objetivo.</b> {F.objetivo}</p>
            <p style={{ color: '#fff', fontSize: 'clamp(11px,1.75vh,16px)', margin: 0 }}><b>Alcance.</b> {F.alcance}</p>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 10 }}>{F.participantes.map(t => <span key={t} className="chip" style={{ background: '#ffffff26', color: '#fff', border: '1px solid #ffffff55', fontSize: 'clamp(10px,1.5vh,14px)', padding: '4px 10px' }}>{t}</span>)}</div>
          </div></R>
          <motion.div style={{ display: 'grid', placeItems: 'center', color: 'var(--or)' }} animate={{ x: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6, delay: .3 }}><ArrowRight size={34} /></motion.div>
          <Mini title="Salidas" items={F.salidas} i={4} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          <Mini title="Variables de control" items={F.variables} chip i={5} />
          <Mini title="Recursos y relacionados" items={[...F.recursos, ...F.relacionados.slice(0, 3)]} chip i={6} />
          <R i={7}><div className="card" style={{ height: '100%', padding: 'clamp(10px,1.8vh,18px)' }}>
            <div className="kicker" style={{ marginBottom: 8 }}>Indicadores y metas</div>
            <div style={{ display: 'grid', gap: 3 }}>{F.indicadores.map(([n, m]) => <div key={n} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 'clamp(10px,1.55vh,14px)' }}><span>{n}</span><b style={{ color: 'var(--or-h)', whiteSpace: 'nowrap' }}>{m}</b></div>)}</div>
          </div></R>
        </div>
        <R i={8}><div style={{ fontSize: 'clamp(10px,1.5vh,14px)', color: 'var(--grey)' }}>Registros: {F.registros.join(' · ')}<br />Normas: {F.normas}</div></R>
      </div>
    </div>
  )
}

const Procedimiento = () => {
  const { step } = useUI()
  const P = C.PASOS, n = P.length, cur = P[step]
  const set = (v) => setUI({ step: Math.max(0, Math.min(n - 1, v)) })
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <Head stage="H" kicker="Bloque 4 · Procedimiento" title={<>PR-VTA-01 · <em>Toma de pedidos</em></>} />
      <div className="body" style={{ flexDirection: 'column', gap: 'clamp(10px,2vh,20px)', justifyContent: 'center' }}>
        <R i={1}><div style={{ display: 'flex', alignItems: 'flex-start', position: 'relative' }}>
          <div style={{ position: 'absolute', left: '4.5%', right: '4.5%', top: 19, height: 4, background: 'var(--bd)', borderRadius: 4 }}>
            <motion.div style={{ height: '100%', background: 'var(--or)', borderRadius: 4 }} animate={{ width: (step / (n - 1) * 100) + '%' }} transition={{ ease: EASE, duration: .6 }} /></div>
          {P.map((p, i) => (
            <button key={p.t} onClick={() => set(i)} style={{ flex: 1, background: 'none', border: 0, cursor: 'pointer', position: 'relative', padding: 0 }}>
              <motion.div animate={{ scale: i === step ? 1.25 : 1, background: i <= step ? '#ff6b00' : '#fff', color: i <= step ? '#fff' : '#78716c' }}
                style={{ width: 42, height: 42, margin: '0 auto', borderRadius: '50%', display: 'grid', placeItems: 'center', border: '3px solid ' + (i <= step ? '#ff6b00' : '#e7e5e4'), font: '800 16px var(--hd)' }}>{i + 1}</motion.div>
              <div style={{ marginTop: 6, font: `${i === step ? 800 : 600} clamp(9px,1.4vh,13px) var(--bd-f)`, color: i === step ? 'var(--or-h)' : 'var(--grey)' }}>{p.t}</div>
            </button>))}
        </div></R>
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: .35, ease: EASE }}
            className="card" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 'clamp(14px,2.4vh,28px)', borderColor: 'var(--or)' }}>
            <div><div className="kicker">Etapa {step + 1} de {n}</div>
              <h3 style={{ fontSize: 'clamp(20px,3.6vh,34px)', margin: '4px 0 8px' }}>{cur.t}</h3>
              <p style={{ fontSize: 'clamp(13px,2.2vh,20px)' }}>{cur.act}</p></div>
            <div style={{ display: 'grid', gap: 8, alignContent: 'center' }}>
              {[[UserRound, 'Responsable', cur.resp], [MessageSquare, 'Medio', cur.medio], [Clock, 'Plazo', cur.plazo]].map(([I, l, v]) => (
                <div key={l} style={{ display: 'flex', gap: 10, alignItems: 'center' }}><Ico I={I} size={38} /><div><div className="kicker" style={{ fontSize: 'clamp(9px,1.3vh,12px)' }}>{l}</div><div style={{ fontSize: 'clamp(11px,1.8vh,16px)', fontWeight: 600 }}>{v}</div></div></div>))}
            </div>
          </motion.div>
        </AnimatePresence>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', fontSize: 'clamp(10px,1.5vh,14px)', color: 'var(--grey)', alignItems: 'center' }}><b>Retención:</b>{C.RETENCION.map(([a, b]) => <span key={a} className="chip" style={{ fontSize: 'clamp(9px,1.35vh,13px)', padding: '3px 9px' }}>{a} · {b}</span>)}</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn" onClick={() => set(step - 1)}>←</button>
            <button className="btn" onClick={() => set(step + 1)}>→</button></div>
        </div>
      </div>
    </div>
  )
}

const BVIEWS = [[0, 0, 1760, 630], [40, 0, 980, 363], [690, 100, 1070, 396], [880, 60, 880, 570]]
const BTask = ({ x, y, l, d, hl }) => (
  <motion.g initial={{ opacity: 0, scale: .6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: d, type: 'spring', stiffness: 160, damping: 16 }} style={{ transformOrigin: `${x}px ${y}px` }}>
    <rect x={x - 60} y={y - 28} width={120} height={56} rx={10} fill={hl ? '#ff6b00' : '#fff7ed'} stroke="#ff6b00" strokeWidth={1.8} />
    {l.map((t, i) => <text key={t} x={x} y={y + 4 - (l.length - 1) * 7 + i * 14} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={hl ? '#fff' : '#1c1917'}>{t}</text>)}
  </motion.g>)
const BGate = ({ x, y, l, d, below }) => (
  <motion.g initial={{ opacity: 0, scale: .4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: d, type: 'spring' }} style={{ transformOrigin: `${x}px ${y}px` }}>
    <path d={`M${x},${y - 26} L${x + 26},${y} L${x},${y + 26} L${x - 26},${y} Z`} fill="#fff" stroke="#f59e0b" strokeWidth={2} />
    <path d={`M${x - 8},${y - 8} L${x + 8},${y + 8} M${x + 8},${y - 8} L${x - 8},${y + 8}`} stroke="#f59e0b" strokeWidth={2} />
    {l.map((t, i) => <text key={t} x={x} y={(below ? y + 46 : y - 44 - (l.length - 1) * 13) + i * 13} textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">{t}</text>)}
  </motion.g>)
const BEvent = ({ x, y, l, d, end, timer, dy = 28 }) => (
  <motion.g initial={{ opacity: 0, scale: .4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: d, type: 'spring' }} style={{ transformOrigin: `${x}px ${y}px` }}>
    <circle cx={x} cy={y} r={end ? 15 : 14} fill={end ? '#fee2e2' : '#dcfce7'} stroke={end ? '#dc2626' : '#16a34a'} strokeWidth={end ? 4 : 2} />
    {timer && <g stroke="#16a34a" strokeWidth={1.6} fill="none"><circle cx={x} cy={y} r={8} /><path d={`M${x},${y - 5} V${y} L${x + 4},${y + 2}`} /></g>}
    {l.map((t, i) => <text key={t} x={x} y={y + dy + i * 13} textAnchor="middle" fontSize="11" fill="#44403c">{t}</text>)}
  </motion.g>)
const BFlow = ({ d, delay, dash, id }) => (
  <motion.path d={d} fill="none" stroke={dash ? '#78716c' : '#44403c'} strokeWidth={1.8} strokeDasharray={dash ? '6 5' : undefined} markerEnd="url(#ar)"
    initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ delay, duration: .5 }} />)
const BLbl = ({ x, y, t }) => <text x={x} y={y} fontSize="11" fontWeight="800" fill="#16a34a">{t}</text>
const BLblN = ({ x, y }) => <text x={x} y={y} fontSize="11" fontWeight="800" fill="#dc2626">No</text>

const BpmnDiagram = ({ view }) => {
  const [vb, setVb] = useState(BVIEWS[0])
  const cur = useRef(BVIEWS[0])
  useEffect(() => {
    const from = cur.current, to = BVIEWS[view]
    const a = animate(0, 1, { duration: .9, ease: EASE, onUpdate: t => { const v = from.map((f, i) => f + (to[i] - f) * t); cur.current = v; setVb(v) } })
    return () => a.stop()
  }, [view])
  const lanes = [['Vendedores (2) / Agente IA', 108, 360], ['Propietarios', 360, 470], ['Encargado de Facturación', 470, 620]]
  let k = 0; const D = () => 0.6 + (k++) * .09
  return (
    <svg viewBox={vb.join(' ')} style={{ width: '100%', height: '100%', display: 'block' }} fontFamily="Plus Jakarta Sans, sans-serif">
      <defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#44403c" /></marker></defs>
      <rect x={30} y={8} width={1720} height={90} fill="#fff" stroke="#d6d3d1" /><rect x={30} y={8} width={26} height={90} fill="#f5f5f4" stroke="#d6d3d1" />
      <text transform="translate(48,53) rotate(-90)" textAnchor="middle" fontSize="11" fontWeight="700" fill="#44403c">Cliente</text>
      <rect x={30} y={108} width={1720} height={512} fill="#fff" stroke="#d6d3d1" /><rect x={30} y={108} width={26} height={512} fill="#f5f5f4" stroke="#d6d3d1" />
      <text transform="translate(48,364) rotate(-90)" textAnchor="middle" fontSize="11" fontWeight="700" fill="#44403c">Avícola Mi Chacra · Gestionar ventas</text>
      {lanes.map(([n, a, b], i) => <g key={n}><rect x={56} y={a} width={1694} height={b - a} fill={i === 1 ? '#fffaf5' : '#fff'} stroke="#d6d3d1" /><rect x={56} y={a} width={26} height={b - a} fill="#fff7ed" stroke="#d6d3d1" />
        <text transform={`translate(74,${(a + b) / 2}) rotate(-90)`} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b45309">{n}</text></g>)}

      <BEvent x={240} y={52} l={['Cliente solicita pedido']} d={D()} dy={-22} />
      <BEvent x={120} y={190} l={['Día de venta', 'de la zona']} d={D()} timer dy={30} />
      <BTask x={240} y={190} l={['Atender al cliente', 'e identificar', 'su zona']} d={D()} />
      <BGate x={385} y={190} l={['¿Día de venta y', 'antes de 18 h?']} d={D()} />
      <BTask x={495} y={190} l={['Consultar saldo', 'pendiente']} d={D()} />
      <BGate x={610} y={190} l={['¿Saldo en $0?']} d={D()} />
      <BTask x={715} y={190} l={['Relevar productos', 'y cantidades']} d={D()} />
      <BTask x={850} y={190} l={['Consultar stock', 'en InfoManager']} d={D()} />
      <BGate x={975} y={190} l={['¿Stock', 'suficiente?']} d={D()} />
      <BTask x={975} y={415} l={['Evaluar venta con', 'ingreso del día', 'siguiente']} d={D()} />
      <BGate x={1095} y={415} l={['¿Venta', 'autorizada?']} d={D()} below />
      <BTask x={1120} y={300} l={['Informar faltante', 'y ajustar pedido']} d={D()} />
      <motion.path d="M1120,174 L1136,190 L1120,206 L1104,190 Z" fill="#fff" stroke="#f59e0b" strokeWidth={2} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: D() }} />
      <BTask x={1270} y={190} l={['Asignar lista de', 'precios según', 'cajones totales']} d={D()} />
      <BTask x={1410} y={190} l={['Confirmar pedido,', 'precio y fecha', 'de reparto']} d={D()} />
      <BGate x={1535} y={190} l={['¿Cliente', 'confirma?']} d={D()} />
      <BTask x={1660} y={190} l={['Cargar pedido en', 'InfoManager y', 'planilla Excel']} d={D()} />
      <BEvent x={1660} y={540} l={['19:00 h']} d={D()} timer dy={34} />
      <BTask x={1520} y={540} l={['Facturar los', 'pedidos del día']} d={D()} />
      <BTask x={1380} y={540} l={['Elaborar', 'hoja de ruta']} d={D()} />
      <BEvent x={1250} y={540} l={['Pedidos listos para', 'Logística y Distribución']} d={D()} end dy={32} />
      <BEvent x={385} y={300} l={['Informar próximo', 'día de venta']} d={D()} end />
      <BEvent x={610} y={300} l={['Informar saldo; no', 'se toma el pedido']} d={D()} end />
      <BEvent x={1535} y={300} l={['Pedido', 'cancelado']} d={D()} end />

      {['M135,190 H180', 'M300,190 H359', 'M411,190 H435', 'M555,190 H584', 'M636,190 H655', 'M775,190 H790', 'M910,190 H949', 'M1001,190 H1104', 'M1136,190 H1210', 'M1330,190 H1350', 'M1470,190 H1509', 'M1561,190 H1600', 'M1660,218 V525', 'M1645,540 H1580', 'M1460,540 H1440', 'M1320,540 H1264',
        'M385,216 V286', 'M610,216 V286', 'M975,216 V387', 'M1035,415 H1069', 'M1095,389 V328', 'M1120,272 V206', 'M1121,415 H1200 V190', 'M1535,216 V286'].map((d, i) => <BFlow key={d} d={d} delay={.9 + i * .07} />)}
      <BFlow dash d="M240,66 V162" delay={1.2} /><BFlow dash d="M1410,162 V74" delay={1.8} />
      <BLblN x={392} y={246} /><BLblN x={617} y={246} /><BLblN x={982} y={300} /><BLblN x={1542} y={246} />
      <BLbl x={1007} y={182} t="Sí" /><BLbl x={1127} y={440} t="Sí" /><BLblN x={1102} y={372} /><BLbl x={1567} y={182} t="Sí" /><BLbl x={420} y={182} t="Sí" /><BLbl x={645} y={182} t="Sí" />
      <g><rect x={1388} y={36} width={44} height={30} rx={3} fill="#fff" stroke="#78716c" /><path d="M1388,36 L1410,54 L1432,36" fill="none" stroke="#78716c" /><text x={1440} y={56} fontSize="11" fill="#44403c">Detalle y precio</text></g>

      <g><rect x={100} y={486} width={290} height={104} rx={8} fill="#fffbeb" stroke="#f59e0b" strokeDasharray="5 4" />
        {['Vendedores (2): WhatsApp Web, 8 a 14 h.', 'Agente IA: atiende las 24 h y consulta', 'el stock por API (InfoManager).', 'Pedidos del agente: facturación automática.'].map((t, i) => <text key={t} x={112} y={510 + i * 20} fontSize="11.5" fill="#44403c">{t}</text>)}</g>
      <g><rect x={1215} y={372} width={300} height={88} rx={8} fill="#fffbeb" stroke="#f59e0b" strokeDasharray="5 4" />
        <text x={1228} y={392} fontSize="11.5" fontWeight="700" fill="#b45309">6 listas según cajones totales</text>
        {C.LISTAS.map(([n, r], i) => <text key={n} x={1228 + (i % 2) * 145} y={414 + Math.floor(i / 3) * 0 + (i >> 1) * 16} fontSize="11" fill="#44403c">{n} · {r}</text>)}</g>

      <circle r={7} fill="#ff6b00" stroke="#fff" strokeWidth={2}><animateMotion dur="16s" repeatCount="indefinite" path="M120,190 H1660 V540 H1250" /></circle>
    </svg>)
}

const Bpmn = () => {
  const { bz } = useUI()
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <Head stage="H" kicker="Bloque 4 · BPMN 2.0" title={<>BPMN · <em>Gestionar ventas</em></>} />
      <div className="body" style={{ flexDirection: 'column', gap: 10, minHeight: 0, flex: 1 }}>
        <div className="card" style={{ height: '58vh', flex: 'none', padding: 8, overflow: 'hidden', position: 'relative' }}><div style={{ position: 'absolute', inset: 8 }}><BpmnDiagram view={bz} /></div></div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {C.BPMN_VIEWS.map((n, i) => <button key={n} className={'chip'} onClick={() => setUI({ bz: i })} style={{ cursor: 'pointer', background: bz === i ? 'var(--or)' : undefined, color: bz === i ? '#fff' : undefined, fontSize: 'clamp(10px,1.5vh,14px)' }}>{n}</button>)}
        </div>
      </div>
    </div>)
}

const People = () => (
  <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
    <Head stage="H" kicker="Bloque 5 · Cláusulas 7.1.2, 7.2 y 7.3" title={<>Las <em>personas</em> del proceso</>} />
    <div className="body grid2" style={{ gridTemplateColumns: '1fr 1.25fr', alignItems: 'center' }}>
      <R i={2}><div className="card"><h3>Organigrama · 20 personas</h3>
        <div style={{ display: 'grid', justifyItems: 'center', gap: 10, marginTop: 14 }}>
          <span className="chip" style={{ background: 'var(--or)', color: '#fff' }}>Dirección General (2 socios)</span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>{['Enc. Gral. Administrativa', 'Enc. de Ventas', 'Enc. de Facturación', 'Tesoreros (2)', 'Enc. Recepción y Cámaras'].map(t => <span className="chip" key={t}>{t}</span>)}</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>{['Vendedores (2)', 'Choferes (5)', 'Ayudantes de reparto (5)'].map(t => <span className="chip" key={t} style={{ background: '#fff' }}>{t}</span>)}</div></div>
      </div></R>
      <div style={{ display: 'grid', gap: 'clamp(8px,1.6vh,14px)' }}>
        <R i={3}><div className="card" style={{ padding: 'clamp(10px,1.8vh,18px)' }}><div className="kicker">Inciso 5.3 · Roles y responsabilidades</div><h3 style={{ margin: '2px 0 4px' }}>Ficha de puesto · Vendedor</h3><p style={{ fontSize: 'clamp(11px,1.8vh,16px)', margin: 0 }}>Toma pedidos, aplica el PR-VTA-01 y atiende la postventa.</p></div></R>
        <R i={4}><div className="card" style={{ padding: 'clamp(10px,1.8vh,18px)' }}><div className="kicker">Inciso 7.2 · Competencia</div><h3 style={{ margin: '2px 0 4px' }}>Capacitación</h3>
          <p style={{ fontSize: 'clamp(11px,1.8vh,16px)', margin: '0 0 8px' }}>Solo hubo cursos de higiene y seguridad, y los cambios se avisan de palabra, sin registro. Por eso: encuesta de necesidades y <b>plan de 8 capacitaciones</b>.</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span className="chip" style={{ background: 'var(--or)', color: '#fff', border: 0 }}>CAP-01 · Uso de ChacraChat · sale de la auditoría</span>
            <span className="chip" style={{ background: 'var(--or)', color: '#fff', border: 0 }}>CAP-03 · Registros y trazabilidad · riesgo R1</span></div></div></R>
        <R i={5}><div className="card" style={{ borderColor: 'var(--or)', padding: 'clamp(10px,1.8vh,18px)' }}><div className="kicker">Inciso 7.2 · Eficacia</div><h3 style={{ margin: '2px 0 8px' }}>¿Sirvió la capacitación?</h3>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
            {['Al terminar', '30 días', '3 meses'].map((t, i) => <span key={t} style={{ display: 'contents' }}><span className="chip">{t}</span>{i < 2 && <ArrowRight size={16} color="#ff6b00" />}</span>)}
            <span style={{ fontSize: 'clamp(10px,1.6vh,14px)', color: 'var(--grey)' }}>medido con un indicador</span></div>
          <p style={{ fontSize: 'clamp(11px,1.7vh,15px)', margin: '8px 0 0' }}>Ejemplo: la <b>CAP-01</b> es eficaz si el error de precio queda en <b>2 % o menos durante 8 semanas</b>.</p></div></R>
      </div>
    </div>
  </div>
)

const Supplier = () => (
  <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
    <Head stage="H" kicker="Bloque 6 · Cláusula 8.4 · recortable" title={<>El <em>proveedor crítico</em></>} />
    <div className="body" style={{ alignItems: 'center' }}><Cards cols={4} items={[
      { icon: Factory, t: 'Eduardo Stertz e Hijos S.R.L.', d: 'Viale, Entre Ríos. Único proveedor de pollo y derivados: cumple los 4 criterios de criticidad.' },
      { icon: ClipboardList, t: 'Requisitos', d: 'Producto fresco a 0–4 °C sin salmuera, trazabilidad (romaneo y DTE) y abastecimiento diario.' },
      { icon: SearchCheck, t: 'Control en recepción', d: 'Romaneo, temperatura y estado de cajas. Fallas en el registro REG-PRO-02.' },
      { icon: Star, t: 'Evaluación semestral', d: '5 criterios ponderados (calidad 30 %). Aprobado: 85 % o más.' }]} /></div>
  </div>
)


function parseCSV(t) {
  const rows = []; let r = [], f = '', q = false
  for (let i = 0; i < t.length; i++) {
    const ch = t[i]
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { f += '"'; i++ } else q = false } else f += ch }
    else if (ch === '"') q = true
    else if (ch === ',') { r.push(f); f = '' }
    else if (ch === '\n') { r.push(f); rows.push(r); r = []; f = '' }
    else if (ch !== '\r') f += ch
  }
  if (f || r.length) { r.push(f); rows.push(r) }
  return rows
}
const num = (v) => { const m = /^\s*(\d+(?:[.,]\d+)?)/.exec(v || ''); return m ? parseFloat(m[1].replace(',', '.')) : null }
const mean = (a) => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null
function summarize(text) {
  const rows = parseCSV(text).filter(r => r.some(x => x && x.trim()))
  if (rows.length < 2) return null
  const head = rows[0], data = rows.slice(1)
  const col = (test) => head.map((h, i) => test(h.trim()) ? i : -1).filter(i => i >= 0)
  const avg = (idx) => mean(data.flatMap(r => idx.map(i => num(r[i])).filter(x => x !== null)))
  const letters = ['A', 'B', 'C', 'D', 'E']
  const dims = C.SURVEY_DIMS.map((d, i) => ({ ...d, v: avg(col(h => h.startsWith(letters[i] + '. '))) }))
  if (dims.some(d => d.v === null)) return null
  return { dims, n: data.length, general: avg(col(h => /^16\./.test(h))), recom: avg(col(h => /^17\./.test(h))) }
}
function useSheet() {
  const [st, setSt] = useState({ live: null, error: false })
  useEffect(() => {
    let stop = false
    const url = C.SHEET_CSV_URL || `https://docs.google.com/spreadsheets/d/${C.SHEET_ID}/gviz/tq?tqx=out:csv&gid=${C.SHEET_GID}`
    const load = () => fetch(url + (url.includes('?') ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store' })
      .then(r => { if (!r.ok) throw new Error(r.status); return r.text() })
      .then(t => { if (!stop) setSt({ live: summarize(t), error: false, at: new Date() }) })
      .catch(() => { if (!stop) setSt(s => ({ ...s, error: true })) })
    load(); const id = setInterval(load, 5000)
    return () => { stop = true; clearInterval(id) }
  }, [])
  return st
}

function Survey() {
  const [manual, setDims] = useState(C.SURVEY_DIMS)
  const sh = useSheet()
  const live = sh.live
  const dims = live ? live.dims : manual
  const isc = dims.reduce((a, d) => a + d.w * ((d.v - 1) / 4 * 100), 0)
  const meta = 85, ok = isc >= meta
  const R_ = 80, circ = 2 * Math.PI * R_
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <Head stage="V" kicker="Bloque 7 · Cláusula 9.1.2" title={<>Satisfacción del cliente: <em>ISC</em></>} wide />
      <div className="body grid2" style={{ gridTemplateColumns: '1.3fr 1fr' }}>
        <div style={{ display: 'grid', gap: 12 }}>
          {dims.map((d, i) => (
            <R key={d.k} i={2 + i} x={-40} y={0}><div className="card" style={{ padding: '12px 18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 'clamp(13px,2vh,18px)' }}><span>{d.k} <small style={{ color: 'var(--muted)' }}>· peso {Math.round(d.w * 100)} %</small></span><span style={{ color: 'var(--or)' }}>{d.v.toFixed(1)} / 5</span></div>
              <input type="range" min="1" max="5" step="0.1" value={d.v} disabled={!!live} style={{ width: '100%', accentColor: '#ff6b00' }}
                onChange={e => setDims(manual.map((x, j) => j === i ? { ...x, v: +e.target.value } : x))} />
            </div></R>))}
          {live
            ? <span className="hint" style={{ justifySelf: 'start' }}><motion.i animate={{ opacity: [1, .3, 1] }} transition={{ repeat: Infinity, duration: 1.4 }} style={{ display: 'inline-block', width: 9, height: 9, borderRadius: '50%', background: '#16a34a', marginRight: 8 }} />En vivo desde la planilla · {live.n} {live.n === 1 ? 'respuesta' : 'respuestas'}{live.general ? ` · satisfacción general ${live.general.toFixed(1)}/5` : ''}{live.recom ? ` · recomendaría ${live.recom.toFixed(1)}/5` : ''}</span>
            : <span className="hint" style={{ justifySelf: 'start' }}>{sh.error ? 'Sin conexión con la planilla: valores de demostración (ajustables)' : 'Conectando con la planilla…'}</span>}
        </div>
        <R i={4} scale={.85}><div className="card" style={{ display: 'grid', placeItems: 'center', textAlign: 'center' }}>
          <svg viewBox="0 0 200 200" width="min(100%,32vh)"><circle cx="100" cy="100" r={R_} fill="none" stroke="#e7e5e4" strokeWidth="16" />
            <motion.circle cx="100" cy="100" r={R_} fill="none" stroke={ok ? '#16a34a' : '#ff6b00'} strokeWidth="16" strokeLinecap="round" transform="rotate(-90 100 100)"
              strokeDasharray={circ} initial={{ strokeDashoffset: circ }} animate={{ strokeDashoffset: circ * (1 - isc / 100) }} transition={{ duration: 1.2, ease: EASE }} />
            <text x="100" y="108" textAnchor="middle" fontSize="38" fontWeight="900" style={{ fontFamily: 'Outfit, sans-serif' }} fill="#1c1917">{isc.toFixed(0)}%</text></svg>
          <h3>ISC = Σ peso × índice</h3><p style={{ fontSize: 'clamp(11px,1.7vh,15px)', color: 'var(--muted)' }}>Índice = (promedio − 1) / 4 × 100 · muestra mínima: 76 respuestas</p>
          <motion.span className="chip" animate={{ scale: [1, 1.08, 1] }} key={ok} style={{ marginTop: 8, background: ok ? '#dcfce7' : 'var(--or-l)', color: ok ? '#15803d' : 'var(--or-h)' }}>{ok ? <Check size="1em" style={{ verticalAlign: '-2px' }} /> : <X size="1em" style={{ verticalAlign: '-2px' }} />} {ok ? 'Cumple' : 'No cumple'} la meta ≥ {meta} %</motion.span></div></R>
      </div>
    </div>
  )
}

const Audit = () => (
  <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
    <Head stage="V" kicker="Bloque 8 · Cláusula 9.2 · ISO 19011" title={<>Cómo <em>auditamos</em></>} />
    <div className="body" style={{ flexDirection: 'column', gap: 22, justifyContent: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 0 }}>
        {[['A00', 'Diagnóstico · 10/11/2026'], ['A01', 'Completa · 13 y 14/04/2027'], ['A02', 'Seguimiento · 12/10/2027']].map(([a, d], i) => (<div key={a} style={{ display: 'flex', alignItems: 'flex-start', flex: 1 }}>
          <R i={2 + i * 2} scale={.5}><div style={{ textAlign: 'center' }}><motion.div style={{ margin: '0 auto', width: 'clamp(64px,11vh,100px)', height: 'clamp(64px,11vh,100px)', borderRadius: '50%', background: i === 0 ? 'var(--or)' : '#fff', color: i === 0 ? '#fff' : 'var(--ink)', border: '3px solid var(--or)', display: 'grid', placeItems: 'center', font: '800 clamp(18px,3vh,28px) var(--hd)' }} whileHover={{ scale: 1.15 }}>{a}</motion.div>
            <div style={{ marginTop: 6, fontSize: 'clamp(11px,1.7vh,15px)', fontWeight: 600, maxWidth: 150 }}>{d}</div></div></R>
          {i < 2 && <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: .7 + i * .3, duration: .8 }} style={{ flex: 1, height: 4, marginTop: 'clamp(30px,5.2vh,48px)', background: 'var(--or)', transformOrigin: 'left', borderRadius: 4 }} />}</div>))}
      </div>
      <Cards cols={3} items={[{ icon: Scale, t: 'Equipo auditor independiente', d: 'Auditora líder: Enc. Gral. Administrativa. Acompañante: Enc. de Recepción y Cámaras. Ninguno toma pedidos ni factura.' }, { icon: ListChecks, t: 'Lista LV-VTA-01', d: '28 preguntas sobre PR-VTA-01, ISO 9001 y requisitos legales y del cliente.' }, { icon: Target, t: 'Muestra de A00', d: '20 pedidos del 2 al 7 de nov: 10 de vendedores y 10 del agente de IA.' }]} />
    </div>
  </div>
)

const Findings = () => (
  <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
    <Head stage="V" kicker="Bloque 8 · Auditoría A00/2026" title={<>Qué <em>encontramos</em></>} />
    <div className="body grid2" style={{ gridTemplateColumns: '1fr 1.5fr' }}>
      <R i={2} scale={.8}><div className="card" style={{ textAlign: 'center', background: 'var(--ink)', color: '#fff' }}>
        <div className="big" style={{ fontSize: 'clamp(70px,20vh,200px)' }}><Counter to={15} suffix="%" /></div><p style={{ color: '#d6d3d1' }}>de pedidos con error de precio (3 de 20) · meta ≤ 2 %</p></div></R>
      <div style={{ display: 'grid', gap: 12 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
          {[['Conformes', '13', '#16a34a'], ['NC mayor', '1', '#ef4444'], ['NC menor', '7', '#f59e0b'], ['Observ.', '7', '#0ea5a4']].map(([t, n, c], i) => (
            <R key={t} i={3 + i} y={30}><div className="card" style={{ padding: '12px 10px', textAlign: 'center' }}>
              <div className="hd" style={{ fontSize: 'clamp(28px,5vh,48px)', fontWeight: 900, color: c }}>{n}</div><p style={{ fontSize: 'clamp(11px,1.7vh,15px)' }}>{t}</p></div></R>))}
        </div>
        <R i={7}><div className="card">
          <h3>Pedidos con algún error</h3>
          {[['Vendedores (Excel)', 50, '5 de 10', 'var(--or)'], ['Agente de IA', 0, '0 de 10', '#16a34a']].map(([n, v, t, c]) => (
            <div key={n} style={{ margin: '10px 0' }}><div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 'clamp(12px,1.9vh,17px)' }}><span>{n}</span><span style={{ color: c }}>{t} · {v} %</span></div>
              <div style={{ height: 14, background: '#e7e5e4', borderRadius: 99, overflow: 'hidden' }}><motion.div initial={{ width: 0 }} animate={{ width: Math.max(v, 1.5) + '%' }} transition={{ delay: 1.4, duration: 1.2, ease: EASE }} style={{ height: '100%', background: c, borderRadius: 99 }} /></div></div>))}
          <p style={{ marginTop: 6 }}>Los errores nacen en la carga manual de la planilla.</p></div></R>
      </div>
    </div>
  </div>
)

const RootCause = () => (
  <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
    <Head stage="A" kicker="Bloque 9 · Cláusula 10.2" title={<>Los <em>5 porqués</em> hasta la raíz</>} />
    <div className="body" style={{ flexDirection: 'column', justifyContent: 'center', gap: 8 }}>
      {C.CINCO_PORQUES.map((t, i) => {
        const last = i === C.CINCO_PORQUES.length - 1
        return <R key={i} i={2 + i} x={-40 - i * 10} y={0}><motion.div style={{ marginLeft: `${i * 3}%`, padding: 'clamp(8px,1.5vh,14px) 20px', borderRadius: 16, background: last ? 'var(--or)' : '#fff', color: last ? '#fff' : 'var(--ink2)', border: '1px solid var(--bd)', fontWeight: 700, fontSize: 'clamp(12px,2vh,19px)', boxShadow: last ? '0 14px 36px #ff6b0055' : 'none' }} whileHover={{ x: 10 }}>{t}</motion.div></R>
      })}
      <R i={8}><div style={{ marginTop: 10 }}><div className="kicker" style={{ marginBottom: 8 }}>3 causas raíz de los 11 hallazgos</div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>{C.CAUSAS.map(t => <span className="chip" key={t}>{t}</span>)}</div></div></R>
    </div>
  </div>
)

const HZC = { M: '#dc2626', m: '#f59e0b', o: '#0ea5a4', om: '#16a34a' }
const Actions = () => {
  const H = C.HALLAZGOS
  const cols = '82px minmax(0,1.1fr) 16px minmax(0,1fr) 16px minmax(0,1.25fr) 16px minmax(0,1fr)'
  const CC = ['', '#7c3aed', '#2563eb', '#db2777']
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <Head stage="A" kicker="Bloque 9 · 11 hallazgos de la auditoría A00/2026 · PHVA dentro de cada hallazgo" title={<span style={{ fontSize: '.78em', whiteSpace: 'nowrap' }}>Hallazgo → causa → acción → <em>eficacia</em></span>} wide />
      <div className="body" style={{ flexDirection: 'column', justifyContent: 'center', gap: 'clamp(2px,.45vh,5px)' }}>
        <R i={1}><div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr 2fr', gap: 6, marginBottom: 4 }}>
          {C.PDCA_ACT.map(([l, t, d, col], i) => (
            <motion.div key={t} initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 + i * .12 }}
              style={{ display: 'flex', gap: 8, alignItems: 'center', padding: 'clamp(3px,.7vh,7px) 10px', background: '#fff', border: `1.5px solid ${col}`, borderRadius: 12, position: 'relative' }}>
              <b style={{ minWidth: 24, height: 24, borderRadius: '50%', background: col, color: '#fff', display: 'grid', placeItems: 'center', font: '800 13px var(--hd)' }}>{l}</b>
              <div style={{ lineHeight: 1.15 }}><div style={{ font: '800 clamp(10.5px,1.55vh,14px) var(--bd-f)' }}>{t}</div><div style={{ fontSize: 'clamp(8.5px,1.25vh,11.5px)', color: 'var(--grey)' }}>{d}</div></div>
              {i < 4 && <ArrowRight size={14} color={col} style={{ position: 'absolute', right: -11, zIndex: 2, background: '#fafaf9', borderRadius: 99 }} />}
            </motion.div>))}
        </div></R>
        <R i={1.3}><div style={{ display: 'grid', gridTemplateColumns: cols, gap: 6, alignItems: 'center', font: '800 clamp(9.5px,1.4vh,13px) var(--hd)', letterSpacing: '.1em', textTransform: 'uppercase', padding: '0 10px' }}>
          <span /><span style={{ color: '#dc2626' }}>Hallazgo</span><span /><span style={{ color: '#7c3aed' }}>Causa raíz</span><span /><span style={{ color: 'var(--or)' }}>Acción</span><span /><span style={{ color: '#16a34a' }}>Eficacia</span></div></R>
        {H.map((h, i) => {
          const ex = h.ex
          return (
            <motion.div key={h.c} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .6 + i * .09, duration: .6, ease: EASE }} whileHover={{ x: 6, borderColor: '#ff6b00' }}
              style={{ position: 'relative', display: 'grid', gridTemplateColumns: cols, gap: 6, alignItems: 'center', padding: ex ? 'clamp(4px,.8vh,9px) 10px' : 'clamp(2px,.5vh,5px) 10px', background: ex ? '#fff7ed' : '#fff', border: ex ? '3px solid #ff6b00' : '1.5px solid #e7e5e4', borderLeft: ex ? '8px solid #ff6b00' : `6px solid ${HZC[h.k]}`, borderRadius: 12, fontSize: 'clamp(10px,1.5vh,14px)', lineHeight: 1.2, margin: ex ? '3px 0' : 0 }}>
              {ex && <span style={{ position: 'absolute', top: -10, right: 14, background: '#ff6b00', color: '#fff', font: '800 10px var(--hd)', letterSpacing: '.12em', padding: '2px 10px', borderRadius: 99 }}>EJEMPLO COMPLETO</span>}
              <span title={h.tipo} style={{ textAlign: 'center', padding: '2px 0', borderRadius: 99, background: HZC[h.k], color: '#fff', font: '800 clamp(9.5px,1.35vh,12.5px) var(--hd)' }}>{h.c}</span>
              <span style={{ fontWeight: 600 }}>{ex ? ex.h : h.hs}{ex && <small style={{ display: 'block', fontWeight: 500, color: 'var(--grey)' }}>Corrección: {ex.corr}</small>}</span>
              <ArrowRight size={14} color="#ff6b00" />
              <span><b style={{ display: 'inline-block', padding: '1px 8px', marginRight: 6, borderRadius: 99, background: CC[h.cr], color: '#fff', font: '800 clamp(9px,1.25vh,11.5px) var(--hd)' }}>Causa {h.cr}</b>{ex ? ex.cr : C.CAUSAS_RAIZ[h.cr - 1]}</span>
              <ArrowRight size={14} color="#ff6b00" />
              <span style={{ fontWeight: 600, color: 'var(--or-h)' }}>{ex ? ex.a : h.as}</span>
              <ArrowRight size={14} color="#ff6b00" />
              <span>{ex ? ex.e : h.vs}</span>
            </motion.div>)
        })}
        <R i={6}><div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: 'clamp(9px,1.3vh,12px)', color: 'var(--grey)', alignItems: 'center' }}>
          <span>Causas raíz del TFI: 1 sin sistema integrado · 2 documentación sin control · 3 sin medición ni registro</span>
          <span>· ChacraChat resuelve 8 de los 11 hallazgos</span></div></R>
      </div>
    </div>
  )
}

function VideoPlayer() {
  const { vfull } = useUI()
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current; if (!v) return
    const st = window.__vstate
    const restore = () => { if (st) { try { v.currentTime = st.t } catch (e) {} if (st.playing) v.play().catch(() => {}) } }
    if (v.readyState >= 1) restore(); else v.addEventListener('loadedmetadata', restore, { once: true })
    return () => { window.__vstate = { t: v.currentTime, playing: !v.paused } }
  }, [vfull])
  if (!C.VIDEO_SRC) return (
    <div style={{ aspectRatio: '16/9', borderRadius: 24, background: 'linear-gradient(135deg,#1c1917,#44403c)', display: 'grid', placeItems: 'center', color: '#fff', boxShadow: '0 24px 60px #0004' }}>
      <span className="hint">Poné tu video en /public y completá VIDEO_SRC en content.js</span></div>)
  const vid = (full) => (
    <video ref={ref} src={C.VIDEO_SRC} controls playsInline preload="metadata"
      style={full ? { width: '100%', height: '100%', objectFit: 'contain', background: '#000' } : { width: '100%', borderRadius: 24, background: '#000', maxHeight: '60vh' }} />)
  if (vfull) return createPortal(
    <div style={{ position: 'fixed', inset: 0, zIndex: 120, background: '#000' }}>
      {vid(true)}
      <button onClick={() => setUI({ vfull: false })} style={{ position: 'absolute', top: 16, right: 16, border: 0, borderRadius: 99, padding: '10px 18px', background: '#ffffffdd', font: '700 14px var(--bd-f)', cursor: 'pointer' }}>Salir de pantalla completa (Esc)</button>
    </div>, document.body)
  return vid(false)
}

const Video = () => (
  <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
    <Head stage="A" kicker="Bloque 10 · Evidencia en producción" title={<>ChacraChat <em>en funcionamiento</em></>} />
    <div className="body grid2" style={{ gridTemplateColumns: '1.6fr 1fr', alignItems: 'stretch' }}>
      <R i={2} scale={.9}><VideoPlayer /></R>
      <ol className="list" style={{ alignContent: 'center' }}>{C.VIDEO_PASOS.map((t, i) => <R key={t} i={3 + i} x={40} y={0}><li style={{ fontWeight: 600 }}>{t}</li></R>)}</ol>
    </div>
  </div>
)

const Closing = () => (
  <div className="body grid2">
    <div>
      <R><span className="kicker">Bloque 11 · Cláusula 10.3</span></R>
      <R i={1}><h1 className="title wide" style={{ color: '#fff' }}>El ciclo <em>se cerró</em>. La mejora sigue.</h1></R>
      <R i={2}><div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <div className="hd" style={{ fontSize: 'clamp(40px,10vh,100px)', fontWeight: 900, color: '#a8a29e', textDecoration: 'line-through' }}>15 %</div>
        <motion.span animate={{ x: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} style={{ fontSize: 'clamp(30px,6vh,60px)', color: 'var(--or)' }}>→</motion.span>
        <div className="hd" style={{ fontSize: 'clamp(40px,10vh,100px)', fontWeight: 900, color: 'var(--or)' }}>≤ 2 %</div></div></R>
      <R i={3}><span className="hint" style={{ background: '#ff6b0022', color: '#ffb27a' }}>Verificación en marzo de 2027 (nueva muestra de 20 pedidos) · auditoría A01: 13 y 14 de abril</span></R>
      <R i={4}><p style={{ marginTop: 24, fontSize: 'clamp(18px,3vh,28px)', fontWeight: 700 }}>¡Gracias! ¿Preguntas?</p></R>
    </div>
    <div style={{ display: 'grid', placeItems: 'center' }}><PhvaMap size={Math.min(480, typeof window !== 'undefined' ? window.innerHeight * .58 : 440)} /></div>
  </div>
)

const VIEWS = { intro: Intro, problem: Problem, cover: Cover, qr: QR, company: Company, processmap: ProcessMap, foda: Foda, risks: Risks, policy: Policy, zoom: Zoom, ficha: Ficha, procedimiento: Procedimiento, bpmn: Bpmn, people: People, supplier: Supplier, survey: Survey, audit: Audit, findings: Findings, rootcause: RootCause, actions: Actions, video: Video, closing: Closing }

/* ---------- app ---------- */
function Presenter() {
  const [[idx, dir], setPos] = useState([0, 1])
  const [map, setMap] = useState(false)
  const touch = useRef(null)
  const go = useCallback((n) => setPos(([c]) => {
    const t = Math.max(0, Math.min(SLIDES.length - 1, typeof n === 'function' ? n(c) : n)); return [t, t >= c ? 1 : -1]
  }), [])

  useEffect(() => {
    const h = (e) => {
      if (['INPUT'].includes(e.target.tagName) && e.key.startsWith('Arrow')) return
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go(c => c + 1) }
      else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) go(c => c - 1)
      else if (e.key === 'Home') go(0); else if (e.key === 'End') go(SLIDES.length - 1)
      else if (e.key.toLowerCase() === 'm') setMap(m => !m)
      else if (e.key === 'Escape') { setMap(false); setUI({ vfull: false, pi: false, step: 0, bz: 0, hz: 0 }) }
      else if (e.key.toLowerCase() === 'f') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()
    }
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h)
  }, [go])

  const ui = useUI()
  const [rstat, setRstat] = useState({ online: false, count: 0 })
  const [panel, setPanel] = useState(false)
  const host = useRef(null)
  const live = useRef({})
  live.current = { idx, map, ui, go, setMap }
  const getState = () => { const v = document.querySelector('video'); return { idx: live.current.idx, map: live.current.map, ui: getUI(), playing: !!(v && !v.paused) } }
  useEffect(() => {
    host.current = startHost({
      getState, onStatus: setRstat,
      onCommand: (m) => {
        const L = live.current
        if (m.t === 'next') L.go(c => c + 1)
        else if (m.t === 'prev') L.go(c => c - 1)
        else if (m.t === 'go') L.go(m.n)
        else if (m.t === 'map') L.setMap(x => !x)
        else if (m.t === 'ui') setUI(m.v)
        else if (m.t === 'video') { const v = document.querySelector('video'); if (!v) return; if (m.a === 'restart') { v.currentTime = 0; v.play() } else v.paused ? v.play() : v.pause() }
      },
    })
    const bc = () => host.current && host.current.send()
    document.addEventListener('play', bc, true); document.addEventListener('pause', bc, true)
    return () => { document.removeEventListener('play', bc, true); document.removeEventListener('pause', bc, true); host.current && host.current.stop() }
  }, [])
  useEffect(() => { host.current && host.current.send() }, [idx, map, ui, rstat.count])
  useEffect(() => { setUI({ vfull: false, pi: false, step: 0, bz: 0, hz: 0 }) }, [idx])
  useEffect(() => { const k = (e) => { if (e.key.toLowerCase() === 'r') setPanel(p => !p) }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [])

  const s = SLIDES[idx], View = VIEWS[s.type], dark = s.dark
  const variants = {
    enter: (d) => ({ x: d * 90 + '%', opacity: 0, scale: .94, filter: 'blur(12px)' }),
    center: { x: 0, opacity: 1, scale: 1, filter: 'blur(0px)' },
    exit: (d) => ({ x: d * -40 + '%', opacity: 0, scale: 1.04, filter: 'blur(12px)' }),
  }
  return (
    <div className="deck" onTouchStart={e => touch.current = e.touches[0].clientX}
      onTouchEnd={e => { const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 60) go(c => c + (dx < 0 ? 1 : -1)) }}>
      <div className="progress" style={{ width: ((idx + 1) / SLIDES.length * 100) + '%' }} />
      <AnimatePresence initial={false} custom={dir} mode="popLayout">
        <motion.section key={s.id} custom={dir} variants={variants} initial="enter" animate="center" exit="exit"
          transition={{ duration: .85, ease: EASE }} className={'slide' + (dark ? ' dark' : '')}>
          <Blobs dark={dark} />
          <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, paddingTop: 38 }}><View /></div>
        </motion.section>
      </AnimatePresence>

      {s.type !== 'intro' && <div className="stage-pill">{['P', 'H', 'V', 'A'].map(k => <span key={k} className={s.stage === k ? 'on' : ''} style={s.stage === k ? { background: STAGES[k].color } : undefined} onClick={() => setMap(true)} title={STAGES[k].name}>{k}</span>)}</div>}
      {s.type !== 'intro' && <div className="brand" style={{ color: dark ? '#fff' : 'var(--ink)' }}><Logo h={44} /></div>}

      <div className="hud" style={{ color: dark ? '#fff' : undefined }}>
        <button className="btn" onClick={() => go(c => c - 1)} aria-label="Anterior">←</button>
        <div className="dots">{SLIDES.map((x, i) => <button key={x.id} title={`${i + 1}. ${x.label}`} className={'dot' + (i === idx ? ' on' : '')} onClick={() => go(i)} />)}</div>
        <button className="btn txt" onClick={() => setPanel(true)} title="Controlar desde el celular (R)"><span style={{ display: 'inline-block', width: 9, height: 9, borderRadius: '50%', marginRight: 8, background: rstat.count ? '#16a34a' : rstat.online ? '#f59e0b' : '#a8a29e' }} />Celular{rstat.count ? ` (${rstat.count})` : ''}</button>
        <button className="btn txt" onClick={() => setMap(true)}>Mapa PHVA</button>
        <button className="btn" onClick={() => go(c => c + 1)} aria-label="Siguiente">→</button>
      </div>

      <AnimatePresence>{panel && (
        <motion.div className="mapov" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPanel(false)}>
          <div onClick={e => e.stopPropagation()} style={{ background: '#fff', color: 'var(--ink)', borderRadius: 28, padding: 'clamp(18px,3vh,32px)', textAlign: 'center', maxWidth: 380 }}>
            <div className="kicker" style={{ justifyContent: 'center' }}>Control desde el celular</div>
            <div style={{ margin: '16px auto' }}>{remoteUrl() ? <QRCodeSVG value={remoteUrl()} size={Math.min(250, window.innerHeight * .4)} /> : <p style={{ color: '#b45309', fontWeight: 700 }}>Abrí la presentación desde su dirección de Vercel (no desde el archivo local) para generar el QR.</p>}</div>
            <p style={{ fontWeight: 700 }}>Escaneá el QR con la cámara del celular</p>
            <p style={{ color: 'var(--muted)', fontSize: 14, margin: '6px 0 10px' }}>{rstat.count ? `${rstat.count} celular(es) conectado(s)` : rstat.online ? 'Esperando conexión…' : rstat.error ? `Sin conexión (${rstat.error})` : 'Conectando con el servidor…'}</p>
            
            <p style={{ color: 'var(--muted)', fontSize: 12, marginTop: 8 }}>Tecla R para abrir/cerrar · clic afuera para cerrar</p>
          </div>
        </motion.div>)}</AnimatePresence>

      <AnimatePresence>{map && (
        <motion.div className="mapov" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMap(false)}>
          <div style={{ textAlign: 'center', color: '#fff' }}>
            <PhvaMap size={Math.min(620, window.innerHeight * .78)} active={s.stage} />
            <p style={{ marginTop: 14, color: '#a8a29e' }}>{s.stage ? `Estamos en ${STAGES[s.stage].name} · ` : ''}clic o Esc para cerrar</p></div>
        </motion.div>)}</AnimatePresence>
    </div>
  )
}

export default function App() {
  const room = new URLSearchParams(location.search).get('remote')
  return room ? <Remote room={room} /> : <Presenter />
}
