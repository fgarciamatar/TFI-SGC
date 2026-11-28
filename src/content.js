// ============ CONTENIDO EDITABLE ============
// Todo lo que dice "Completar" es un lugar para tus datos reales.
export const LOGO = 'https://avicolamichacra.com/assets/logo-DVpdl0e1.png'
export const SURVEY_URL = 'https://forms.gle/Qy61HxuzXHUqCjMRA' // formulario de la encuesta (el QR se genera solo)
export const VIDEO_SRC = './chacrachat.mp4' // video local en /public
export const INTEGRANTES = ['Arnedo Mateo', 'Alderete Geronimo', 'Garcia Matar Francisco', 'Redel Tadeo', 'Soto Juan Ignacio']

export const MATERIA = 'Sistema de Gestión de la Calidad'
export const PROFESORES = ['Solorzano Diana', 'Torres Juan']

export const STAGES = {
  P: { name: 'Planificar', color: '#ff6b00', pts: 'Puntos 1 a 7 y 9', items: ['Contexto y partes interesadas', 'Riesgos y oportunidades', 'Política y objetivos'] },
  H: { name: 'Hacer', color: '#f59e0b', pts: 'Puntos 8, 11 a 14', items: ['Gestión de ventas', 'Personas', 'Proveedor crítico'] },
  V: { name: 'Verificar', color: '#0ea5a4', pts: 'Puntos 10 y 15', items: ['Satisfacción del cliente', 'Auditoría interna'] },
  A: { name: 'Actuar', color: '#16a34a', pts: 'Punto 16', items: ['Causa raíz', 'ChacraChat', 'Mejora continua'] },
}

// 16 puntos del TFI ubicados en el ciclo
export const POINTS = [
  [1, 'P'], [2, 'P'], [3, 'P'], [4, 'P'], [5, 'P'], [6, 'P'], [7, 'P'], [9, 'P'],
  [8, 'H'], [11, 'H'], [12, 'H'], [13, 'H'], [14, 'H'],
  [10, 'V'], [15, 'V'],
  [16, 'A'],
]

export const FODA = {
  F: [['F1', 'Alta disponibilidad de mercadería de origen (proveedor de gran escala)'], ['F2', 'Producto fresco de alta calidad, sin salmuera'], ['F3', 'Pedidos automatizados con agente de IA (06:30–18 h; consultas 24 h)'], ['F4', 'Cartera de clientes fidelizada, con postventa ágil']],
  D: [['D1', 'Falta de registro de procesos por el personal'], ['D2', 'Sin mantenimiento preventivo de la flota (6 unidades)'], ['D3', 'Pedidos de vendedores desarticulados del inventario (Excel)']],
  O: [['O1', 'Expansión a nuevos segmentos y al interior de la provincia'], ['O2', 'Productos con valor agregado (bandeja y film)'], ['O3', 'Captar clientes insatisfechos de competidores de menor calidad']],
  A: [['A1', 'Competidores agresivos por precio'], ['A2', 'Inestabilidad macroeconómica y cambiaria'], ['A3', 'Cortes eléctricos que amenazan la cadena de frío']],
}

// p = probabilidad (1-3), i = impacto (1-3); dx/dy = desplazamiento para que no se tapen
export const RISKS = [
  { id: 'R1', p: 3, i: 3, kind: 'r', dx: 0, dy: 0 },
  { id: 'R2', p: 2, i: 3, kind: 'r', dx: -22, dy: 0 },
  { id: 'R5', p: 2, i: 3, kind: 'r', dx: 22, dy: 0 },
  { id: 'R3', p: 2, i: 2, kind: 'r', dx: -22, dy: 0 },
  { id: 'R4', p: 2, i: 2, kind: 'r', dx: 22, dy: 0 },
]
export const RISK_TXT = [
  ['R1 · Pérdida de trazabilidad (9, alto)', 'Mitigar · L1 registros ≥ 95 %'],
  ['R2 · Falla de flota / frío en ruta (6)', 'Mitigar · L2 mantenimiento preventivo'],
  ['R5 · Corte de luz en cámaras (6)', 'Mitigar · L5 grupo electrógeno'],
  ['R3 · Pérdida de clientes por precio (4)', 'Mitigar · L3 diferencial del producto'],
  ['R4 · Menor margen por costos (4)', 'Asumir y monitorear · L4'],
]
export const OPORT = ['OP1 · Interior y canal gastronómico', 'OP2 · Productos con valor agregado', 'OP3 · Demanda insatisfecha']

export const POLITICA = ['P1 · Producto fresco', 'P2 · Inocuidad y cadena de frío 0–4 °C', 'P3 · Cumplimiento legal', 'P4 · Confiabilidad del servicio B2B', 'P5 · Trazabilidad y mejora continua']
export const OBJETIVOS = [
  { n: 'OBJ-1 · Reducir reclamos de calidad', ind: '% pedidos con reclamo', meta: '≤ 1,5 %', resp: 'Enc. de Ventas' },
  { n: 'OBJ-2 · Conformidad térmica', ind: '% controles entre 0 y 4 °C', meta: '≥ 99 %', resp: 'Enc. Recepción y Cámaras' },
  { n: 'OBJ-3 · Habilitaciones vigentes', ind: '% documentos vigentes', meta: '100 %', resp: 'Enc. Gral. Administrativa' },
  { n: 'OBJ-4 · Entregas OTIF', ind: '% completas y en horario', meta: '≥ 95 %', resp: 'Enc. de Ventas' },
  { n: 'OBJ-5 · Trazabilidad', ind: '% planillas en término', meta: '≥ 95 %', resp: 'Dirección General' },
]

export const BPMN = ['Contacto del cliente', 'Zona y día de venta (antes 18 h)', 'Saldo en $0', 'Relevar cajones', 'Consultar stock', 'Autorizar venta sin stock', 'Asignar lista de precios', 'Confirmar con el cliente', 'Registrar el pedido', 'Facturar (19 h)', 'Hoja de ruta']
export const INDICADORES = ['Error de precio ≤ 2 %', 'Pedidos modificados ≤ 5 %', 'Faltante de stock ≤ 2 %', 'Cargados después de 18 h ≤ 3 %', 'Participación del agente de IA']

export const CINCO_PORQUES = [
  'Se facturaron pedidos con precio incorrecto (15 %)',
  '¿Por qué? El vendedor suma los cajones y elige la lista a mano',
  '¿Por qué? Registra en una planilla Excel sin conexión a InfoManager',
  '¿Por qué? El control de las 19 h es visual, sin criterio ni registro',
  'Raíz: no había un sistema comercial integrado a InfoManager',
]
export const CAUSAS = ['1 · Falta de un sistema comercial integrado', '2 · Documentación sin control', '3 · Falta de medición y registro']

export const HALLAZGOS = [
  { h: 'A00-01 · NC mayor · 3 de 20 pedidos con precio incorrecto', a: 'ChacraChat asigna lista y precio según los bultos', v: 'Producción (dic-2026) y error ≤ 2 % en nueva muestra (mar-2027)' },
  { h: 'A00-02 · NC menor · Productos y cantidades mal transcriptos al remito', a: 'Pedido con catálogo de InfoManager, sin recarga manual', v: '0 remitos con diferencias (mar-2027 y auditoría A01)' },
  { h: 'A00-03 · NC menor · Control visual de las 19 h sin evidencia', a: 'Aviso al administrador de cada cambio de precio + registro', v: 'Registro revisado y firmado cada día hábil' },
  { h: 'A00-09 · Obs. · Ventas sin stock ni aviso de crédito', a: 'Aviso de stock / crédito y reserva al confirmar', v: '100 % de ventas sin stock con autorización' },
]

export const VIDEO_PASOS = [
  'La vendedora ingresa a la central de chats',
  'Cada mensaje muestra su estado: enviado, entregado, leído',
  'Carga del pedido desde la conversación',
  'La lista se asigna sola según los bultos',
  'Aviso: faltan 6 bultos para la lista Valor X',
  'Confirmado: presupuesto en InfoManager + reserva de stock',
]

// peso = ponderación del TFI (punto 10.3) · v = promedio 1 a 5 (valores ilustrativos del TFI: segmento mayorista)
export const SURVEY_DIMS = [
  { k: 'Atención y toma de pedidos', w: 0.20, v: 4.2 },
  { k: 'Entrega y reparto', w: 0.30, v: 3.9 },
  { k: 'Producto y cadena de frío', w: 0.25, v: 3.6 },
  { k: 'Postventa y reclamos', w: 0.15, v: 4.4 },
  { k: 'Precio y condiciones', w: 0.10, v: 3.8 },
]

// ============ DIAPOSITIVAS ============
// stage: P/H/V/A/null · type: componente que la dibuja
export const SLIDES = [
  { id: 0, type: 'intro', stage: null, dark: true, label: 'Presentación del grupo' },
  { id: 1, type: 'problem', stage: null, dark: true, label: 'El problema' },
  { id: 2, type: 'cover', stage: null, label: 'Portada y mapa PHVA' },
  { id: 3, type: 'qr', stage: null, label: 'Encuesta QR' },
  { id: 4, type: 'company', stage: 'P', label: 'Contexto: quiénes somos' },
  { id: 5, type: 'processmap', stage: 'P', label: 'Mapa de procesos' },
  { id: 6, type: 'foda', stage: 'P', label: 'FODA' },
  { id: 7, type: 'risks', stage: 'P', label: 'Riesgos y oportunidades' },
  { id: 8, type: 'policy', stage: 'P', label: 'Política y objetivos' },
  { id: 9, type: 'zoom', stage: 'H', label: 'Por qué Gestión de ventas' },
  { id: 10, type: 'bpmn', stage: 'H', label: 'Ficha y BPMN' },
  { id: 11, type: 'people', stage: 'H', label: 'Las personas' },
  { id: 12, type: 'supplier', stage: 'H', label: 'Proveedor crítico', trimmable: true },
  { id: 13, type: 'survey', stage: 'V', label: 'Satisfacción del cliente' },
  { id: 14, type: 'audit', stage: 'V', label: 'Cómo auditamos' },
  { id: 15, type: 'findings', stage: 'V', label: 'Qué encontramos' },
  { id: 16, type: 'rootcause', stage: 'A', label: 'Causa raíz' },
  { id: 17, type: 'actions', stage: 'A', label: 'Hallazgo → acción' },
  { id: 18, type: 'video', stage: 'A', label: 'Video ChacraChat' },
  { id: 19, type: 'closing', stage: null, dark: true, label: 'Cierre' },
]
