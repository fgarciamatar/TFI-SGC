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
  ['R4 · Menor margen por inflación (4)', 'Asumir y monitorear · L4'],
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
  { hs: '3 de 20 pedidos con precio incorrecto (15 %)', as: 'ChacraChat asigna lista y precio según los bultos', vs: 'Error ≤ 2 % en nueva muestra (mar-2027)', c: 'A00-01', cr: 1, ex: { h: '15 % de los pedidos con error de precio', corr: 'Notas de crédito y doble control', cr: 'Sin sistema integrado: carga manual en Excel', a: 'ChacraChat', e: 'Error ≤ 2 % en marzo de 2027' }, tipo: 'NC mayor', k: 'M', cl: '8.2.3', t: 'Error de precio en pedidos', h: '3 de 20 pedidos (15 %; meta ≤ 2 %) con precio incorrecto, todos de vendedores: 2 con una lista que no corresponde al total de cajones y 1 con la lista del día anterior.', a: 'Contención: notas de crédito y doble control de precios (desde 16/11/2026). Corrección: ChacraChat asigna la lista y el precio según los bultos, toma los precios de InfoManager y resalta los que cambiaron en el día.', v: 'Producción en dic-2026 y error de precio ≤ 2 % en una nueva muestra de 20 pedidos (mar-2027), con 0 reclamos por precio.', r: 'Encargado de Ventas', p: '31/12/2026', ch: 1 },
  { hs: 'Producto y cantidad mal pasados al remito', as: 'Pedido con catálogo de InfoManager', vs: '0 remitos con diferencias (mar-2027)', c: 'A00-02', cr: 1, tipo: 'NC menor', k: 'm', cl: '8.2.3 · 10.2', t: 'Pedido mal pasado al remito', h: 'Productos y cantidades mal transcriptos de la planilla a InfoManager y al remito (pata muslo cargado como muslo; 4 cajones en lugar de 3). Error recurrente, todas las semanas.', a: 'El pedido se arma con productos del catálogo de InfoManager y se registra como presupuesto, reservando el stock. El remito sale de ahí, sin recarga manual.', v: '0 remitos con diferencias en la muestra de mar-2027 y en la auditoría A01.', r: 'Enc. de Ventas / Enc. de Facturación', p: '31/12/2026', ch: 1 },
  { hs: 'Control de las 19 h visual, sin evidencia', as: 'Aviso de cada cambio de precio y registro', vs: 'Registro firmado todos los días hábiles', c: 'A00-03', cr: 1, tipo: 'NC menor', k: 'm', cl: '8.2.3', t: 'Control de las 19 h sin evidencia', h: 'El control de precios de las 19 h es visual, sobre una recarga manual de los pedidos, y no deja evidencia. No detectó los errores de la muestra.', a: 'ChacraChat avisa al administrador cada cambio de precio o descuento y guarda el registro. El control visual se reemplaza por la revisión diaria de ese registro, con firma.', v: 'Registro de modificaciones revisado y firmado todos los días hábiles.', r: 'Encargado de Facturación', p: '15/01/2027', ch: 1 },
  { hs: 'Los 5 indicadores no se miden', as: 'Tablero semanal con datos de ChacraChat', vs: '5 indicadores medidos 8 semanas seguidas', c: 'A00-04', cr: 3, tipo: 'NC menor', k: 'm', cl: '9.1.1', t: 'Indicadores sin medir', h: 'Los 5 indicadores del proceso no se miden: la planilla manual no permite calcularlos.', a: 'Tablero semanal con los 5 indicadores, calculados con los datos de ChacraChat y revisados con la Dirección.', v: '5 indicadores medidos durante 8 semanas seguidas.', r: 'Encargado de Ventas', p: '15/01/2027', ch: 1 },
  { hs: 'PR-VTA-01 sin aprobar ni copia disponible', as: 'Aprobación de la Dirección y listado maestro', vs: 'Procedimiento firmado y disponible', c: 'A00-05', cr: 2, tipo: 'NC menor', k: 'm', cl: '7.5.2 · 7.5.3', t: 'PR-VTA-01 sin aprobar', h: 'El PR-VTA-01 no está aprobado y los vendedores no tienen una copia disponible.', a: 'Aprobación del procedimiento por la Dirección, copia en la oficina comercial y listado maestro de documentos del SGC.', v: 'PR-VTA-01 firmado y a disposición de los vendedores.', r: 'Dirección General', p: '30/11/2026' },
  { hs: 'Documentos sin el agente de IA', as: 'Versión 1.1 y revisión ante cada cambio', vs: 'v1.1 aprobada; v2.0 con ChacraChat', c: 'A00-06', cr: 2, tipo: 'NC menor', k: 'm', cl: '5.3 · 7.5.2 · 8.1', t: 'Documentos que no reflejan la realidad', h: 'La ficha y el procedimiento no describen el funcionamiento real del agente de IA ni incluyen al Encargado de Ventas.', a: 'Versión 1.1 de PO-VTA-01 y PR-VTA-01 (20/11/2026). Revisión cada vez que cambia el proceso; versión 2.0 con el proceso en ChacraChat.', v: 'Versión 1.1 aprobada y comunicada; versión 2.0 emitida con la puesta en producción de ChacraChat.', r: 'Encargado de Ventas', p: '15/01/2027' },
  { hs: 'Planilla de texto libre, sin hora ni canal', as: 'Pedidos con hora y canal; planilla de baja', vs: '100 % de pedidos con hora y canal', c: 'A00-07', cr: 1, tipo: 'Observación', k: 'o', cl: '7.5 · 9.1.1', t: 'Planilla de texto libre', h: 'La planilla de los vendedores no tiene hora, canal ni validación de productos o precios. Las conversaciones quedan en el WhatsApp Web de cada vendedor.', a: 'Cada pedido queda con fecha, hora, vendedor y canal. Las conversaciones llegan a un número único y quedan en el historial del cliente. La planilla se da de baja.', v: 'Planilla fuera de uso y 100 % de los pedidos con hora y canal.', r: 'Encargado de Ventas', p: '31/12/2026', ch: 1 },
  { hs: 'Cambios de pedido anotados a mano', as: 'Cambios en ChacraChat, con registro', vs: 'Modificados ≤ 5 % y 100 % registrados', c: 'A00-08', cr: 1, tipo: 'Observación', k: 'o', cl: '8.2.4', t: 'Cambios de pedido a mano', h: 'Cambios de pedidos (alrededor de 1 por semana) anotados a mano y pasados al sistema recién a las 19 h.', a: 'Los cambios se hacen sobre el pedido en ChacraChat antes de remitirlo, con registro de quién lo modificó y cuándo.', v: 'Pedidos modificados ≤ 5 % y 100 % con registro.', r: 'Encargado de Ventas', p: '31/12/2026', ch: 1 },
  { hs: 'Ventas sin stock, sin registro ni aviso', as: 'Aviso de stock y crédito; REG-VTA-04', vs: '100 % con autorización registrada', c: 'A00-09', cr: 2, tipo: 'Observación', k: 'o', cl: '7.5', t: 'Ventas sin stock ni aviso', h: 'Autorizaciones de venta sin stock sin registro (REG-VTA-04 no implementado) y sin aviso cuando un pedido supera el stock o el crédito del cliente.', a: 'ChacraChat avisa cuando el pedido supera el stock o el crédito y reserva el stock al confirmar. Las ventas autorizadas se registran en REG-VTA-04.', v: '100 % de las ventas sin stock con autorización registrada.', r: 'Dirección General', p: '30/11/2026', ch: 1 },
  { hs: 'Reclamos y capacitaciones sin registro', as: 'Planilla de reclamos y registro de asistencia', vs: '100 % de reclamos registrados', c: 'A00-10', cr: 3, tipo: 'Observación', k: 'o', cl: '10.2 · 9.1.2 · 7.2', t: 'Reclamos y capacitación sin registro', h: 'Los reclamos se resuelven sin registrar causa, acción ni verificación (4 de los de octubre fueron por precio o producto mal facturado). Las capacitaciones son informales.', a: 'Planilla de reclamos con fecha, cliente, tipo, causa, acción y verificación, y registro de asistencia de cada capacitación (REG-CAP-03). Los reclamos también quedan en el historial del cliente.', v: '100 % de los reclamos registrados.', r: 'Encargado de Ventas', p: '30/11/2026' },
  { hs: 'Falta un sistema comercial integrado', as: 'Adoptada: ChacraChat (acción de A00-01)', vs: 'Se verifica con A00-01', c: 'A00-11', cr: 1, tipo: 'Oportunidad', k: 'om', cl: '8.1 · 7.1.3', t: 'Sistema comercial integrado', h: 'Implementar un sistema comercial integrado con InfoManager que reúna WhatsApp, precios, stock y la carga de pedidos, con la lista asignada automáticamente según los bultos.', a: 'Adoptada: es ChacraChat, la acción de A00-01.', v: 'Se verifica con A00-01.', r: 'Dirección General', p: '31/12/2026', ch: 1 },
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
  { id: 10, type: 'ficha', stage: 'H', label: 'Ficha del proceso PO-VTA-01' },
  { id: 20, type: 'procedimiento', stage: 'H', label: 'Procedimiento PR-VTA-01' },
  { id: 21, type: 'bpmn', stage: 'H', label: 'Modelo BPMN' },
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

export const FICHA = {
  codigo: 'PO-VTA-01', version: '1.1', rev: '20/11/2026', resp: 'Encargado de Ventas',
  objetivo: 'Tomar, validar y registrar los pedidos en el día de venta de cada zona, verificando saldo y stock y aplicando la lista de precios según el volumen, para facturar y distribuir al día siguiente sin errores.',
  alcance: 'Desde el contacto con el cliente hasta la facturación y la hoja de ruta (19 h). No incluye fijación de precios, preparación física, reparto ni cobranza.',
  participantes: ['2 vendedores', 'Agente de IA', 'Enc. de Facturación', 'Propietarios (autorizan)'],
  entradas: ['Pedido del cliente', '6 listas de precios (actualizadas a las 11 h)', 'Stock en cámara e ingreso previsto', 'Saldo pendiente del cliente', 'Calendario de zonas y días'],
  salidas: ['Pedido confirmado', 'Pedido registrado (planilla + InfoManager)', 'Facturas del día', 'Hoja de ruta', 'Información de ventas para compras'],
  recursos: ['InfoManager y API', 'Agente de IA', 'WhatsApp Web', 'Teléfono', 'Excel'],
  relacionados: ['Planificación de compras', 'Recepción', 'Control de stock', 'Logística y distribución', 'Rendición de cuentas', 'Administración y finanzas', 'Postventa'],
  variables: ['Corte a las 18 h', 'Saldo del cliente en $0', 'Stock disponible', 'Cajones totales definen la lista', 'Precio vigente (listas de las 11 h)'],
  registros: ['REG-VTA-01 Listas de precios', 'REG-VTA-02 Pedido de venta', 'REG-VTA-03 Planilla de pedidos', 'REG-VTA-04 Autorizaciones sin stock', 'REG-VTA-05 Factura', 'REG-VTA-06 Hoja de ruta'],
  indicadores: [['Error de precio', '≤ 2 % semanal'], ['Pedidos modificados', '≤ 5 % semanal'], ['Faltante de stock', '≤ 2 % mensual'], ['Cargados después de 18 h', '≤ 3 % mensual'], ['Participación del agente de IA', 'seguimiento mensual']],
  normas: 'ISO 9001:2015 (8.2.1, 8.2.3, 7.5) · Leyes 24.240 y 25.326 · ARCA',
}
export const LISTAS = [['Minorista', '1–4'], ['Promedio', '5–8'], ['Mediano', '9–20'], ['Valor X', '21–40'], ['Mayorista', '41–50'], ['Diferencial', '+50']]
export const PASOS = [
  { t: 'Contacto', act: 'Recibir el contacto del cliente, o contactarlo en su día de venta.', resp: 'Vendedores / Agente de IA', medio: 'WhatsApp Web · teléfono', plazo: 'Día de venta · vendedores 8–14 h · agente L–S 06:30–18 h' },
  { t: 'Zona y día', act: 'Identificar la zona y verificar que sea su día de venta y que sea antes de las 18 h. Si no, informar el próximo día de venta.', resp: 'Vendedores / Agente de IA', medio: 'Calendario de zonas', plazo: 'Al iniciar la atención' },
  { t: 'Saldo $0', act: 'Verificar que el saldo pendiente sea $0. Si no lo es, informar el importe y no tomar el pedido.', resp: 'Vendedores / Agente de IA', medio: 'InfoManager', plazo: 'Inmediato' },
  { t: 'Relevar pedido', act: 'Relevar los productos y las cantidades, en cajones.', resp: 'Vendedores / Agente de IA', medio: 'WhatsApp Web · teléfono', plazo: 'Durante la atención' },
  { t: 'Consultar stock', act: 'Consultar el stock en cámara y el ingreso previsto.', resp: 'Vendedores / Agente de IA', medio: 'InfoManager · API', plazo: 'Inmediato' },
  { t: 'Autorizar sin stock', act: 'Si falta stock, pedir autorización a los propietarios para vender con el ingreso del día siguiente. Si no la dan, informar el faltante y ajustar el pedido.', resp: 'Propietarios / Vendedores', medio: 'WhatsApp · teléfono interno', plazo: 'Antes de las 18 h' },
  { t: 'Lista de precios', act: 'Sumar los cajones totales y asignar la lista de precios que corresponde.', resp: 'Vendedores / Agente de IA', medio: 'Listas de precios vigentes', plazo: 'Al registrar el pedido' },
  { t: 'Confirmar', act: 'Confirmar con el cliente el detalle, el precio y la fecha de reparto.', resp: 'Vendedores / Agente de IA', medio: 'WhatsApp Web · teléfono', plazo: 'Antes de las 18 h' },
  { t: 'Registrar', act: 'Registrar el pedido en la planilla Excel (vendedores) o en la base del agente.', resp: 'Vendedores / Agente de IA', medio: 'Planilla Excel · base del agente', plazo: 'Hasta las 18 h' },
  { t: 'Facturar 19 h', act: 'Tomar los pedidos de la planilla, controlar los precios, cargarlos en InfoManager y facturar. Los del agente se facturan automáticamente.', resp: 'Enc. de Facturación / Agente de IA', medio: 'InfoManager · planilla Excel', plazo: '19 h' },
  { t: 'Hoja de ruta', act: 'Elaborar la hoja de ruta por zona con los pedidos de ambos canales y entregarla a Logística.', resp: 'Enc. de Facturación', medio: 'InfoManager', plazo: '19 h' },
]
export const RETENCION = [['REG-VTA-02 Pedido', '2 años'], ['REG-VTA-03 Planilla', '12 meses'], ['REG-VTA-04 Autorizaciones', '12 meses'], ['REG-VTA-05 Factura', '10 años'], ['REG-VTA-06 Hoja de ruta', '3 meses'], ['Chats de WhatsApp', '6 meses']]
export const BPMN_VIEWS = ['General', '1 · Verificación', '2 · Stock y autorización', '3 · Confirmación y facturación']

// Planilla de respuestas (Google Sheets). Debe estar compartida como "Cualquier persona con el enlace: Lector".
export const SHEET_ID = '1N9S1i2XWYepFPDPyWJC8LYTmGeXks-owZ5iheVQveZs'
export const SHEET_GID = '862426352'
// Opcional: si usás Archivo > Compartir > Publicar en la web (formato CSV), pegá acá esa URL y se usa en lugar de la anterior.
export const SHEET_CSV_URL = ''

export const CAUSAS_RAIZ = ['Sin sistema integrado', 'Documentación sin control', 'Sin medición ni registro']
export const PDCA_ACT = [
  ['P', 'Hallazgo', 'qué se encontró', '#ff6b00'],
  ['P', 'Causa raíz', 'por qué ocurrió', '#ff6b00'],
  ['H', 'Acción correctiva', 'qué se hace', '#f59e0b'],
  ['V', 'Eficacia', 'se verifica si funcionó', '#0ea5a4'],
  ['A', 'Cierre', 'si funcionó: se cierra y se actualiza el procedimiento; si no, se vuelve a analizar la causa', '#16a34a'],
]
