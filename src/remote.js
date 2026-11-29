import Peer from 'peerjs'
import { useSyncExternalStore } from 'react'

// Si abrís el archivo local, pegá acá la dirección de Vercel (ej: 'https://tfi-sgc.vercel.app/')
export const PUBLIC_URL = ''
const PREFIX = 'tfi-michacra-'

// opciones del servidor de señalización (por defecto, el servidor público de PeerJS)
function peerOpts() {
  const q = new URLSearchParams(location.search)
  const o = { debug: 0, config: { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:global.stun.twilio.com:3478' }] } }
  if (q.get('peerhost')) { o.host = q.get('peerhost'); o.port = +q.get('peerport') || 9000; o.path = '/'; o.secure = false }
  return o
}

/* ---- estado compartido de los "items" interactivos (pestañas, ejes legales) ---- */
let ui = { tab: 0, eje: 0, vfull: false, pi: false, step: 0, bz: 0, hz: 0 }
const subs = new Set()
export const getUI = () => ui
export const setUI = (patch) => { ui = { ...ui, ...patch }; subs.forEach(f => f()) }
export const useUI = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, getUI)

/* ---- compu (presentador) ---- */
export function roomId() {
  let id = null
  try { id = localStorage.getItem('tfi-room') } catch (e) {}
  if (!id) { id = Math.random().toString(36).slice(2, 8); try { localStorage.setItem('tfi-room', id) } catch (e) {} }
  return id
}
export function remoteUrl() {
  const base = location.protocol.startsWith('http') ? location.origin + location.pathname : PUBLIC_URL
  if (!base) return null
  const q = new URLSearchParams(location.search)
  let extra = ''
  if (q.get('peerhost')) extra = `&peerhost=${q.get('peerhost')}&peerport=${q.get('peerport') || 9000}`
  return `${base}?remote=${roomId()}${extra}`
}
export function startHost({ onCommand, getState, onStatus }) {
  const conns = new Set()
  let peer, dead = false
  const make = () => {
    peer = new Peer(PREFIX + roomId(), peerOpts())
    peer.on('open', () => onStatus({ online: true, count: conns.size }))
    peer.on('error', (e) => { onStatus({ online: false, count: conns.size, error: e.type }); if (e.type === 'unavailable-id' && !dead) { try { localStorage.removeItem('tfi-room') } catch (x) {} } })
    peer.on('disconnected', () => { if (!dead) { onStatus({ online: false, count: conns.size }); setTimeout(() => { try { peer.reconnect() } catch (e) {} }, 1500) } })
    peer.on('connection', (c) => {
      c.on('open', () => { conns.add(c); onStatus({ online: true, count: conns.size }); c.send(getState()) })
      c.on('data', (m) => onCommand(m))
      const drop = () => { conns.delete(c); onStatus({ online: true, count: conns.size }) }
      c.on('close', drop); c.on('error', drop)
    })
  }
  make()
  return {
    send: () => { const st = getState(); conns.forEach(c => { try { c.open && c.send(st) } catch (e) {} }) },
    stop: () => { dead = true; peer && peer.destroy() },
  }
}

/* ---- celular (control) ---- */
export function startClient({ room, onState, onStatus }) {
  let peer, conn, dead = false
  const connect = () => {
    if (dead) return
    onStatus('connecting')
    conn = peer.connect(PREFIX + room, { reliable: true })
    conn.on('open', () => onStatus('connected'))
    conn.on('data', onState)
    const retry = () => { onStatus('lost'); setTimeout(connect, 1500) }
    conn.on('close', retry); conn.on('error', retry)
  }
  peer = new Peer(peerOpts())
  peer.on('open', connect)
  peer.on('error', (e) => { onStatus('error:' + e.type); if (e.type === 'peer-unavailable') setTimeout(connect, 2000) })
  peer.on('disconnected', () => { try { peer.reconnect() } catch (e) {} })
  return {
    send: (m) => { try { conn && conn.open && conn.send(m) } catch (e) {} },
    stop: () => { dead = true; peer && peer.destroy() },
  }
}
