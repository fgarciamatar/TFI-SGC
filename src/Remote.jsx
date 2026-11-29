import { useEffect, useRef, useState } from 'react'
import { SLIDES, BPMN_VIEWS } from './content.js'
import { startClient } from './remote.js'

const TABS = ['Quiénes somos', 'Misión y valores', 'Marco legal', 'Impacto local']
const EJES = ['Sanitario', 'Transporte', 'Laboral', 'Comercial']

const css = `
.rc{position:fixed;inset:0;background:#0c0a09;color:#fff;font-family:'Plus Jakarta Sans',sans-serif;display:flex;flex-direction:column;padding:14px;gap:12px;overflow-y:auto;-webkit-tap-highlight-color:transparent}
.rc h2{font:800 20px Outfit,sans-serif}
.rc .row{display:flex;gap:10px}
.rc button{border:0;border-radius:18px;font:800 18px Outfit,sans-serif;color:#fff;background:#292524;padding:16px;cursor:pointer;touch-action:manipulation}
.rc button:active{transform:scale(.96)}
.rc .big{flex:1;font-size:26px;padding:28px 10px;background:#ff6b00;box-shadow:0 10px 26px #ff6b0044}
.rc .big.prev{background:#44403c;box-shadow:none;flex:.6}
.rc .on{background:#ff6b00}
.rc .sm{font-size:14px;padding:12px 8px;flex:1}
.rc .card{background:#1c1917;border:1px solid #292524;border-radius:20px;padding:14px;display:grid;gap:10px}
.rc .lab{font:700 11px 'Plus Jakarta Sans';letter-spacing:.16em;text-transform:uppercase;color:#ff6b00}
.rc select{width:100%;padding:14px;border-radius:14px;background:#292524;color:#fff;border:0;font-size:15px}
.rc .bar{height:6px;border-radius:9px;background:#292524;overflow:hidden}.rc .bar i{display:block;height:100%;background:#ff6b00;transition:width .4s}
.rc .st{font-size:12px;color:#a8a29e}
`

export default function Remote({ room }) {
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

  return (
    <div className="rc">
      <style>{css}</style>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="lab">Control remoto · Mi Chacra</span>
        <span className="st">{ok ? '● Conectado' : conn.startsWith('error') ? '✕ ' + conn : '… ' + (conn === 'lost' ? 'reconectando' : 'conectando')}</span>
      </div>
      <div className="card">
        <span className="lab">Diapositiva {idx + 1} / {SLIDES.length}</span>
        <h2>{s.label}</h2>
        <div className="bar"><i style={{ width: ((idx + 1) / SLIDES.length * 100) + '%' }} /></div>
        {nxt && <span className="st">Sigue: {nxt.label}</span>}
      </div>
      <div className="row">
        <button className="big prev" onClick={() => send({ t: 'prev' })}>← Atrás</button>
        <button className="big" onClick={() => send({ t: 'next' })}>Siguiente →</button>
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

      {s.type === 'actions' && (
        <div className="card">
          <span className="lab">Hallazgo ({(ui.hz || 0) + 1}/11)</span>
          <div className="row">
            <button className="sm" onClick={() => send({ t: 'ui', v: { hz: ((ui.hz || 0) + 10) % 11 } })}>← Anterior</button>
            <button className="sm on" onClick={() => send({ t: 'ui', v: { hz: ((ui.hz || 0) + 1) % 11 } })}>Siguiente →</button>
          </div>
          <div className="row" style={{ flexWrap: 'wrap' }}>{Array.from({ length: 11 }, (_, i) => <button key={i} className={'sm' + ((ui.hz || 0) === i ? ' on' : '')} style={{ flex: '1 1 14%' }} onClick={() => send({ t: 'ui', v: { hz: i } })}>{i + 1}</button>)}</div>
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
    </div>
  )
}
