import { useEffect, useRef, useState } from 'react'
import { SLIDES, BPMN_VIEWS } from './content.js'
import { startClient } from './remote.js'
import { GUION_ENC } from './guion.enc.js'

const TABS = ['Quiénes somos', 'Misión y valores', 'Marco legal', 'Impacto local']
const EJES = ['Sanitario', 'Transporte', 'Laboral', 'Comercial']

const css = `
.rc{position:fixed;inset:0;background:#0c0a09;color:#fff;font-family:'Plus Jakarta Sans',sans-serif;display:flex;flex-direction:column;padding:14px;gap:12px;overflow-y:auto;-webkit-tap-highlight-color:transparent}
.rc h2{font:800 20px Outfit,sans-serif}
.rc .row{display:flex;gap:10px}
.rc button{border:0;border-radius:18px;font:800 18px Outfit,sans-serif;color:#fff;background:#292524;padding:16px;cursor:pointer;touch-action:manipulation}
.rc button:active{transform:scale(.96)}
.rc .big{flex:1;font-size:24px;padding:20px 10px;background:#ff6b00;box-shadow:0 10px 26px #ff6b0044}
.rc .big.prev{background:#44403c;box-shadow:none;flex:.6}
.rc .on{background:#ff6b00}
.rc .sm{font-size:14px;padding:12px 8px;flex:1}
.rc .card{background:#1c1917;border:1px solid #292524;border-radius:20px;padding:14px;display:grid;gap:10px}
.rc .lab{font:700 11px 'Plus Jakarta Sans';letter-spacing:.16em;text-transform:uppercase;color:#ff6b00}
.rc select{width:100%;padding:14px;border-radius:14px;background:#292524;color:#fff;border:0;font-size:15px}
.rc .bar{height:6px;border-radius:9px;background:#292524;overflow:hidden}.rc .bar i{display:block;height:100%;background:#ff6b00;transition:width .4s}
.rc .st{font-size:12px;color:#a8a29e}
.rc .nav{position:sticky;bottom:-14px;margin:auto -14px -14px;padding:10px 14px 14px;background:linear-gradient(#0c0a0900,#0c0a09 28%);z-index:5}
.rc .gz{display:grid;gap:12px;line-height:1.5}
.rc .gz p{margin:0;color:#f5f5f4}
.rc .gz .gl{font:800 12px 'Plus Jakarta Sans';letter-spacing:.12em;text-transform:uppercase;color:#fff;background:#ff6b00;border-radius:99px;padding:4px 12px;justify-self:start;margin-top:6px}
.rc .gz .gn{color:#fbbf24;font-style:italic;border-left:3px solid #fbbf24;padding-left:10px}
.rc .gz .gb{color:#d6d3d1;padding-left:12px;border-left:3px solid #44403c}
.rc .fz{font-size:16px;padding:6px 14px;border-radius:12px}
`


const unb64 = (s) => Uint8Array.from(atob(s), ch => ch.charCodeAt(0))
async function descifrar(pin) {
  if (!(window.crypto && crypto.subtle)) throw new Error('nocrypto')
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey'])
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: unb64(GUION_ENC.s), iterations: 200000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt'])
  const buf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(GUION_ENC.i) }, key, unb64(GUION_ENC.c))
  return JSON.parse(new TextDecoder().decode(buf))
}
const getPin = () => { try { return localStorage.getItem('gz-pin') || '' } catch (e) { return '' } }
const getFz = () => { try { return +localStorage.getItem('gz') || 19 } catch (e) { return 19 } }

export default function Remote({ room }) {
  const [fz, setFz] = useState(getFz)
  const [GUION, setGuion] = useState(null)
  const [pin, setPin] = useState('')
  const [gerr, setGerr] = useState('')
  const [gon, setGon] = useState(() => { try { return localStorage.getItem('gz-on') === '1' } catch (e) { return false } })
  const taps = useRef({ n: 0, t: 0 })
  // gesto secreto: 5 toques seguidos sobre el título de arriba muestran u ocultan el guion
  const secreto = () => {
    const now = Date.now(), k = taps.current
    k.n = now - k.t < 700 ? k.n + 1 : 1; k.t = now
    if (k.n >= 5) { k.n = 0; setGon(v => { const n = !v; try { localStorage.setItem('gz-on', n ? '1' : '0') } catch (e) {} return n }) }
  }
  const abrir = (p) => descifrar(p).then(g => { setGuion(g); setGerr(''); try { localStorage.setItem('gz-pin', p) } catch (e) {} }).catch(e => { setGerr(e.message === 'nocrypto' ? 'Este navegador no permite abrirlo desde esta dirección (hace falta https).' : 'PIN incorrecto'); try { localStorage.removeItem('gz-pin') } catch (x) {} })
  useEffect(() => { const p = getPin(); if (p) abrir(p) }, [])
  const cerrarGuion = () => { try { localStorage.removeItem('gz-pin') } catch (e) {} setGuion(null); setPin('') }
  const bump = (d) => setFz(v => { const n = Math.max(14, Math.min(34, v + d)); try { localStorage.setItem('gz', n) } catch (e) {} return n })
  const [st, setSt] = useState(null)
  const [conn, setConn] = useState('connecting')
  const cl = useRef(null)
  useEffect(() => {
    cl.current = startClient({ room, onState: setSt, onStatus: setConn })
    return () => cl.current && cl.current.stop()
  }, [room])
  const send = (m) => { cl.current && cl.current.send(m); if (navigator.vibrate) navigator.vibrate(12) }
  const idx = st ? st.idx : 0
  const s = SLIDES[idx]
  const nxt = SLIDES[idx + 1]
  const ui = (st && st.ui) || { tab: 0, eje: 0 }
  const ok = conn === 'connected'
  const root = useRef(null)
  useEffect(() => { if (root.current) root.current.scrollTo({ top: 0 }) }, [idx])

  return (
    <div className="rc" ref={root}>
      <style>{css}</style>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="lab" onClick={secreto} style={{ userSelect: 'none' }}>Control remoto · Mi Chacra</span>
        <span className="st">{ok ? '● Conectado' : conn.startsWith('error') ? '✕ ' + conn : '… ' + (conn === 'lost' ? 'reconectando' : 'conectando')}</span>
      </div>
      <div className="card">
        <span className="lab">Diapositiva {idx + 1} / {SLIDES.length}</span>
        <h2>{s.label}</h2>
        <div className="bar"><i style={{ width: ((idx + 1) / SLIDES.length * 100) + '%' }} /></div>
        {nxt && <span className="st">Sigue: {nxt.label}</span>}
      </div>

      {s.type === 'company' && (
        <div className="card">
          <span className="lab">Pestañas</span>
          <div className="row" style={{ flexWrap: 'wrap' }}>{TABS.map((n, i) => <button key={n} className={'sm' + (ui.tab === i ? ' on' : '')} style={{ flex: '1 1 45%' }} onClick={() => send({ t: 'ui', v: { tab: i } })}>{n}</button>)}</div>
          {ui.tab === 2 && <>
            <span className="lab">Marco legal</span>
            <div className="row" style={{ flexWrap: 'wrap' }}>{EJES.map((n, i) => <button key={n} className={'sm' + (ui.eje === i ? ' on' : '')} style={{ flex: '1 1 45%' }} onClick={() => send({ t: 'ui', v: { eje: i } })}>{n}</button>)}</div></>}
        </div>)}

      {s.type === 'processmap' && (
        <div className="card">
          <span className="lab">Mapa de procesos</span>
          <button className={'sm' + (ui.pi ? ' on' : '')} onClick={() => send({ t: 'ui', v: { pi: !ui.pi } })}>{ui.pi ? 'Cerrar partes interesadas' : 'Ver partes interesadas'}</button>
        </div>)}

      {s.type === 'procedimiento' && (
        <div className="card">
          <span className="lab">Etapa del procedimiento ({(ui.step || 0) + 1}/11)</span>
          <div className="row">
            <button className="sm" onClick={() => send({ t: 'ui', v: { step: Math.max(0, (ui.step || 0) - 1) } })}>← Etapa anterior</button>
            <button className="sm on" onClick={() => send({ t: 'ui', v: { step: Math.min(10, (ui.step || 0) + 1) } })}>Etapa siguiente →</button>
          </div>
          <div className="row" style={{ flexWrap: 'wrap' }}>{Array.from({ length: 11 }, (_, i) => <button key={i} className={'sm' + ((ui.step || 0) === i ? ' on' : '')} style={{ flex: '1 1 14%' }} onClick={() => send({ t: 'ui', v: { step: i } })}>{i + 1}</button>)}</div>
        </div>)}

      {s.type === 'bpmn' && (
        <div className="card">
          <span className="lab">Zoom del BPMN</span>
          <div className="row" style={{ flexWrap: 'wrap' }}>{BPMN_VIEWS.map((n, i) => <button key={n} className={'sm' + ((ui.bz || 0) === i ? ' on' : '')} style={{ flex: '1 1 45%' }} onClick={() => send({ t: 'ui', v: { bz: i } })}>{n}</button>)}</div>
        </div>)}

      {s.type === 'video' && (
        <div className="card">
          <span className="lab">Video de ChacraChat</span>
          <div className="row">
            <button className="sm on" onClick={() => send({ t: 'video', a: 'toggle' })}>{st && st.playing ? '❚❚ Pausar' : '▶ Reproducir'}</button>
            <button className="sm" onClick={() => send({ t: 'video', a: 'restart' })}>⟲ Reiniciar</button>
          </div>
          <div className="row">
            <button className={'sm' + (ui.vfull ? '' : ' on')} onClick={() => send({ t: 'ui', v: { vfull: true } })}>⛶ Pantalla completa</button>
            <button className={'sm' + (ui.vfull ? ' on' : '')} onClick={() => send({ t: 'ui', v: { vfull: false } })}>✕ Salir de pantalla completa</button>
          </div>
        </div>)}


      {!gon ? null : !GUION ? (
        <div className="card">
          <span className="lab">PIN</span>
          <div className="row">
            <input value={pin} onChange={e => setPin(e.target.value)} inputMode="numeric" type="password" placeholder="PIN" autoComplete="off"
              style={{ flex: 1, minWidth: 0, padding: 14, borderRadius: 14, border: 0, background: '#292524', color: '#fff', fontSize: 18 }} />
            <button className="sm on" style={{ flex: '0 0 auto', padding: '12px 18px' }} onClick={() => abrir(pin)}>Ver</button>
          </div>
          {gerr && <span className="st" style={{ color: '#f87171' }}>{gerr}</span>}
        </div>
      ) : (
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="lab">Lo que tenés que decir · diapositiva {idx + 1}</span>
          <span style={{ display: 'flex', gap: 6 }}><button className="fz" onClick={() => bump(-2)}>A−</button><button className="fz" onClick={() => bump(2)}>A+</button></span>
        </div>
        <div className="gz" style={{ fontSize: fz }}>
          {(GUION[idx] ? GUION[idx].s : []).map(([k, t], i) => (
            k === 'l' ? <span key={i} className="gl">{t.replace(/:$/, '')}</span>
              : <p key={i} className={k === 'n' ? 'gn' : k === 'b' ? 'gb' : ''}>{t}</p>))}
          {!GUION[idx] && <p className="st">Sin guion para esta diapositiva.</p>}
        </div>
        <button className="sm" onClick={cerrarGuion}>Borrar PIN de este celular</button>
      </div>)}

      <div className="row">
        <button className="sm" onClick={() => send({ t: 'map' })}>{st && st.map ? 'Cerrar mapa PHVA' : 'Mostrar mapa PHVA'}</button>
        <button className="sm" onClick={() => send({ t: 'go', n: 0 })}>Ir al inicio</button>
      </div>
      <div className="card">
        <span className="lab">Ir a una diapositiva</span>
        <select value={idx} onChange={e => send({ t: 'go', n: +e.target.value })}>
          {SLIDES.map((x, i) => <option key={x.id} value={i}>{i + 1}. {x.label}</option>)}
        </select>
      </div>
      <span className="st" style={{ textAlign: 'center', paddingBottom: 8 }}>Sala {room}</span>

      <div className="nav row">
        <button className="big prev" onClick={() => send({ t: 'prev' })}>← Atrás</button>
        <button className="big" onClick={() => send({ t: 'next' })}>Siguiente →</button>
      </div>
    </div>
  )
}
