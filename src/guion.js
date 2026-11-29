// Guion de la exposición (lo que se dice en cada diapositiva). Solo se muestra en el control del celular.
// Tipos: p = texto a decir, l = etiqueta (pestaña / momento), n = indicación para el orador, b = viñeta.
export const GUION = [
 {
  "t": "Portada",
  "s": [
   [
    "p",
    "Buenas tardes, profesora Solórzano, profesor Torres. Somos Mateo Arnedo, Gerónimo Alderete, Francisco García Matar, Tadeo Redel y Juan Ignacio Soto, y les vamos a presentar nuestro Trabajo Final Integrador: el Sistema de Gestión de la Calidad según ISO 9001:2015 para Avícola Mi Chacra, una distribuidora de pollo, derivados y huevos de Tucumán."
   ],
   [
    "p",
    "Pero antes de contarles qué hicimos, queremos mostrarles por qué lo hicimos."
   ]
  ]
 },
 {
  "t": "El 15 %",
  "s": [
   [
    "p",
    "Queremos empezar con un número: 15 %."
   ],
   [
    "p",
    "En la auditoría de diagnóstico que hicimos sobre el proceso de ventas de Avícola Mi Chacra, revisamos una muestra de 20 pedidos, armada como caso de práctica a partir de lo que relevamos en la empresa. Tres de esos 20 pedidos salieron con el precio equivocado. Eso es un 15 %, cuando la meta del proceso es no superar el 2 %."
   ],
   [
    "p",
    "Y hay un detalle: los tres errores salieron de pedidos cargados a mano por los vendedores. Los pedidos que tomó el agente de inteligencia artificial, conectado al sistema, no tuvieron ninguno."
   ],
   [
    "p",
    "Este número va a ser el hilo de toda la exposición: vamos a ver cómo lo detectamos, por qué pasa y cómo lo resolvemos."
   ]
  ]
 },
 {
  "t": "Portada y mapa PHVA",
  "s": [
   [
    "p",
    "Diseñamos el sistema sobre el proceso de Gestión de ventas, y lo vamos a presentar siguiendo el ciclo PHVA, que es la lógica de toda la norma"
   ],
   [
    "p",
    "En Planificar está el contexto de la empresa, los riesgos y la política con sus objetivos. En Hacer, el proceso de ventas, las personas y el proveedor. En Verificar, la satisfacción del cliente y la auditoría interna. Y en Actuar, las acciones correctivas, donde aparece la solución a ese 15 %. En el centro está el Liderazgo, porque la Dirección es la que sostiene todo el ciclo."
   ],
   [
    "p",
    "Los números que ven en cada cuadrante son los 16 puntos del trabajo. Vamos a volver a este mapa cada vez que cambiemos de etapa, para que siempre sepan dónde estamos."
   ]
  ]
 },
 {
  "t": "QR de la encuesta",
  "s": [
   [
    "p",
    "Antes de arrancar les pedimos una participación."
   ],
   [
    "p",
    "Uno de los puntos del trabajo es medir la satisfacción del cliente. Para eso diseñamos una encuesta para los clientes de la empresa. Este QR lleva a esa misma encuesta. Les pedimos que la respondan como si fueran clientes de Avícola Mi Chacra: un comercio que le compra pollo todas las semanas. Lleva unos 4 minutos y es anónima."
   ],
   [
    "p",
    "Pueden responderla mientras avanzamos. Cuando lleguemos a Verificar, vamos a usar sus respuestas para calcular en vivo el Índice de Satisfacción del Cliente, con la misma fórmula que propone el trabajo, y ver si llega a la meta de 85 puntos."
   ],
   [
    "p",
    "Aclaramos que es una demostración del método, no una medición real de los clientes."
   ],
   [
    "p",
    "Dejamos el QR unos segundos más y arrancamos con Planificar."
   ]
  ]
 },
 {
  "t": "Nuestro Contexto",
  "s": [
   [
    "l",
    "Al entrar (sobre las cifras):"
   ],
   [
    "p",
    "Arrancamos con Planificar, y lo primero que pide la norma, en la cláusula 4, es entender a la organización y su contexto. Avícola Mi Chacra tiene 8 años en Tucumán. Son 20 personas, 2 socios y 18 colaboradores, con 6 vehículos propios, y todo su trabajo gira alrededor de un número: de 0 a 4 grados, la cadena de frío."
   ],
   [
    "l",
    "Pestaña 1 · Quiénes somos:"
   ],
   [
    "p",
    "Es una distribuidora con un modelo híbrido: le vende a comercios, como carnicerías, pollerías, supermercados y gastronómicos, y también a hogares. Su cadena tiene cuatro pasos (explicar grafica). El pollo viene todos los días de las granjas de su proveedor en Entre Ríos, se guarda en cámaras de frío, sale en su propia flota y llega al cliente. Algo importante para el sistema de calidad: la empresa no cría ni faena. Su calidad no está en transformar el producto, sino en conservarlo, controlarlo y entregarlo como se comprometió."
   ],
   [
    "l",
    "Pestaña 2 · Misión y valores:"
   ],
   [
    "p",
    "Su misión es abastecer con calidad, precio competitivo, atención personalizada y logística propia. Y entre sus valores está la mejora continua, que es justamente lo que un sistema de gestión de la calidad viene a ordenar."
   ],
   [
    "l",
    "Pestaña 3 · Marco legal (clic en los ejes mientras hablás):"
   ],
   [
    "p",
    "Como trabaja con alimentos y transporte, tiene un marco legal exigente, que ordenamos en cuatro ejes. Sanitario: Código Alimentario, SENASA y Bromatología. Transporte: VTV, RUTA y la habilitación de los vehículos. Laboral: contrato de trabajo, ART e higiene y seguridad. Y comercial: facturación de ARCA y Defensa del Consumidor. Todos son requisitos que el sistema tiene que asegurar.\""
   ],
   [
    "l",
    "Pestaña 4 · Impacto local:"
   ],
   [
    "p",
    "Y su impacto en la comunidad va más allá de vender: les da a los comercios de barrio un abastecimiento previsible, lleva proteína fresca a la mesa y garantiza que ese alimento llegue seguro, con la cadena de frío controlada de punta a punta."
   ],
   [
    "p",
    "Con esto claro, veamos cómo se organiza por dentro."
   ]
  ]
 },
 {
  "t": "Mapa de procesos y partes interesadas",
  "s": [
   [
    "p",
    "Para entender cómo funciona por dentro, armamos el mapa de procesos, que pide la cláusula 4.4. Los ordenamos en cuatro grupos."
   ],
   [
    "p",
    "Los estratégicos marcan el rumbo: el cumplimiento legal, el plan de calidad, la planificación de compras y la planificación estratégica."
   ],
   [
    "p",
    "Los operativos son los que le agregan valor directo al cliente, y siguen el recorrido del pollo: recepción, control y almacenamiento en cámaras, gestión de ventas, logística y distribución, y postventa."
   ],
   [
    "p",
    "Los de apoyo sostienen la operación: control de stock, administración y finanzas, y rendición de cuentas. Y en gestión está el tratamiento de las no conformidades."
   ],
   [
    "p",
    "El que ven resaltado, Gestión de ventas, es el proceso que elegimos para desarrollar el sistema. Es donde nace el 15 % que les mostramos al principio. Vamos a entrar en él en la etapa Hacer."
   ],
   [
    "l",
    "Sobre las partes interesadas:"
   ],
   [
    "p",
    "La cláusula 4.2 pide identificar las partes interesadas, es decir, quienes pueden afectar a la empresa o verse afectados por ella, y relevar qué necesitan y qué esperan. Identificamos seis: propietarios, empleados, clientes divididos en minoristas, medianos y mayoristas, consumidores finales, el proveedor principal y los organismos de control."
   ],
   [
    "p",
    "Un ejemplo: el cliente necesita que el pedido llegue completo y en horario, y espera además un precio competitivo. Y una aclaración: la competencia no está como parte interesada, porque no le pone requisitos a la empresa. La analizamos como parte del contexto, en el FODA, que es lo que vemos ahora."
   ]
  ]
 },
 {
  "t": "FODA",
  "s": [
   [
    "p",
    "Para analizar el contexto usamos un FODA, que pide la cláusula 4.1: arriba lo interno, abajo lo externo."
   ],
   [
    "p",
    "Entre las fortalezas, la más fuerte es el producto: pollo fresco, sin salmuera ni congelamiento excesivo. Eso hace que sus clientes prioricen la calidad por sobre el precio. Y quiero que se fijen en la F3: el agente de inteligencia artificial que toma pedidos conectado al stock y a los precios del sistema."
   ],
   [
    "p",
    "Ahora miren la D3, en debilidades: los pedidos de los vendedores se anotan en un Excel de texto libre, desconectado del inventario. Es decir, la empresa tiene dos canales de venta: uno conectado al sistema y otro manual. Esa diferencia explica el 15 % del principio, y la vamos a ver con datos en la auditoría."
   ],
   [
    "p",
    "Las otras dos debilidades también son importantes: el personal no completa los registros y la flota no tiene mantenimiento preventivo."
   ],
   [
    "p",
    "En lo externo hay oportunidades claras, como captar clientes insatisfechos con competidores de menor calidad, y amenazas como la competencia agresiva por precio, la inflación y los cortes de luz, que ponen en riesgo la cadena de frío en las cámaras."
   ],
   [
    "p",
    "Y acá está la clave para lo que sigue: cada debilidad y cada amenaza de este FODA se transforma en un riesgo. Eso es lo que vemos ahora."
   ]
  ]
 },
 {
  "t": "Riesgos y oportunidades",
  "s": [
   [
    "p",
    "Pasamos al segundo bloque de Planificar. La cláusula 6.1 pide determinar los riesgos y oportunidades, es decir, lo que puede impedir que la empresa cumpla con sus clientes y lo que puede ayudarla a mejorar."
   ],
   [
    "p",
    "La entrada es el FODA: cada debilidad y cada amenaza se convirtió en un riesgo, con su causa raíz. Para valorarlos usamos una matriz de probabilidad por impacto, cada uno de 1 a 3. Si el resultado da 6 o más, el riesgo es alto y requiere una acción inmediata; entre 3 y 4 es medio; y por debajo, bajo, y solo se monitorea."
   ],
   [
    "p",
    "El más grave es el R1, arriba a la derecha: pérdida de trazabilidad porque el personal no completa los registros. Ocurre todas las semanas y su impacto es crítico, así que da 9. Para mitigarlo definimos la línea L1, un programa de registros con la meta de que el 95 % de las planillas se completen en término."
   ],
   [
    "p",
    "Después vienen dos riesgos que dan 6 y que tienen que ver con la cadena de frío: el R2, una falla de la flota en ruta, que se ataca con un plan de mantenimiento preventivo; y el R5, un corte de luz en las cámaras, que se ataca con el grupo electrógeno y sensores de temperatura con alerta."
   ],
   [
    "p",
    "El R3, perder clientes por la competencia de precio, y el R4, perder margen por la inflación, son medios. Con una diferencia: el R4 no se mitiga, se asume y se monitorea, porque la inflación es externa y la empresa no puede actuar sobre la causa."
   ],
   [
    "p",
    "Y la norma también pide aprovechar las oportunidades. Identificamos tres: crecer en el interior y en el canal gastronómico, productos con valor agregado, y captar clientes insatisfechos con competidores de menor calidad."
   ],
   [
    "p",
    "Cada acción tiene responsable, plazo e indicador con meta. Y esas metas se ordenan en la política y los objetivos, que es lo que sigue."
   ]
  ]
 },
 {
  "t": "Política y objetivos",
  "s": [
   [
    "p",
    "La política de la calidad es el compromiso de la Dirección, y está en la cláusula 5.2. La de Mi Chacra tiene cinco compromisos, a la izquierda: producto fresco; inocuidad y cadena de frío entre 0 y 4 grados; cumplimiento legal; un servicio confiable para sus clientes; y trazabilidad y mejora continua."
   ],
   [
    "p",
    "Esta política cumple los cuatro requisitos que pide la norma: es apropiada al contexto de la empresa, sirve de marco para los objetivos, se compromete a cumplir los requisitos y se compromete con la mejora continua."
   ],
   [
    "p",
    "Una política sin números no se puede verificar. Por eso, a la derecha, cada compromiso se transforma en un objetivo medible, como pide la cláusula 6.2. Son objetivos SMART: específicos, medibles, alcanzables, relevantes y con plazo. Por ejemplo, el compromiso de cadena de frío se mide con el porcentaje de controles de temperatura dentro del rango, y la meta es 99 % o más. El de confiabilidad se mide con el OTIF, los pedidos entregados completos y a tiempo, con una meta del 95 %. Cada objetivo tiene un responsable, una frecuencia de medición y una contingencia si no se cumple."
   ],
   [
    "p",
    "Y si un indicador no llega a la meta, se aplica un protocolo de cinco pasos: se registra el desvío, se contiene, se analiza la causa raíz, se define la acción correctiva y se verifica que haya funcionado. Ese mismo protocolo es el que vamos a aplicar al final con el 15 %."
   ],
   [
    "p",
    "Con esto cerramos Planificar. Pasamos a Hacer."
   ]
  ]
 },
 {
  "t": "¿Por qué Gestión de ventas?",
  "s": [
   [
    "p",
    "En Hacer entramos al proceso que elegimos: Gestión de ventas."
   ],
   [
    "p",
    "Lo elegimos porque es donde nace el pedido. De que el pedido se tome bien dependen la facturación, la hoja de ruta y el reparto del día siguiente. Además, la empresa nos contó que los precios se cargaban a mano y que había cambios de último momento, y en el FODA ya lo habíamos detectado como debilidad."
   ],
   [
    "p",
    "El proceso tiene dos canales. Por un lado, 2 vendedores que atienden por WhatsApp y teléfono de 8 a 14, y anotan los pedidos en una planilla de Excel. Por otro lado, un agente de inteligencia artificial que toma pedidos de lunes a sábado de 6:30 a 18 y responde consultas las 24 horas, conectado directamente al stock y a los precios del sistema."
   ],
   [
    "p",
    "Tengan presente esta diferencia: un canal manual y otro conectado. Va a ser clave en la auditoría."
   ]
  ]
 },
 {
  "t": "El proceso, paso a paso",
  "s": [
   [
    "p",
    "Documentamos el proceso en dos niveles. El primero es la ficha de proceso, PO-VTA-01, que define el qué."
   ],
   [
    "p",
    "El objetivo es tomar, validar y registrar los pedidos para facturarlos y distribuirlos al día siguiente sin errores. El alcance va desde el contacto con el cliente hasta la factura y la hoja de ruta de las 19 horas. El responsable es el Encargado de Ventas."
   ],
   [
    "p",
    "A la izquierda están las entradas: el pedido, las 6 listas de precios, el stock, el saldo del cliente y el calendario de zonas. A la derecha, las salidas: el pedido confirmado, la factura y la hoja de ruta para Logística."
   ],
   [
    "p",
    "Abajo están las variables que se controlan, como el corte de las 18 horas y el saldo en cero, y los 5 indicadores. El primero es el error de precio, con una meta de 2 % o menos."
   ]
  ]
 },
 {
  "t": "Procedimiento PR-VTA-01",
  "s": [
   [
    "p",
    "El segundo nivel es el procedimiento, PR-VTA-01, que define el cómo: 11 etapas, cada una con responsable, medio y plazo."
   ],
   [
    "n",
    "(No recorras las 11 etapas: hacé clic solo en estas tres)."
   ],
   [
    "b",
    "Etapa 2: \"Primero se verifica que sea el día de venta de la zona y antes de las 18."
   ],
   [
    "b",
    "Etapa 3: \"Si el cliente tiene saldo pendiente, no se le toma el pedido."
   ],
   [
    "b",
    "Etapa 7: \"Y esta es la clave de nuestro problema: la lista de precios se asigna según el total de cajones. Hoy el vendedor la elige a mano."
   ],
   [
    "p",
    "Las etapas 2 a 8 son lo que la norma llama revisión de los requisitos, el inciso 8.2.3: verificar que se puede cumplir antes de comprometerse con el cliente. Y abajo ven cuánto tiempo se conserva cada registro: por ejemplo, la factura, 10 años."
   ]
  ]
 },
 {
  "t": "BPMN",
  "s": [
   [
    "p",
    "Por último, modelamos el proceso en BPMN 2.0. Arriba está el cliente y abajo la empresa, con un carril por cada rol: vendedores y agente, propietarios y facturación."
   ],
   [
    "p",
    "El punto naranja recorre el camino normal del pedido. Los rombos son las decisiones: si no es el día de venta, si hay saldo pendiente o si el cliente no confirma, el pedido termina ahí. Si falta stock, el pedido baja al carril de los propietarios para que autoricen. Y a las 19 horas se factura y se arma la hoja de ruta."
   ],
   [
    "p",
    "Con esto queda documentado el proceso. Ahora, las personas que lo hacen funcionar."
   ]
  ]
 },
 {
  "t": "Las personas",
  "s": [
   [
    "p",
    "Un proceso lo ejecutan personas, y la norma lo trata en la cláusula 7, Apoyo."
   ],
   [
    "p",
    "La empresa tiene 20 personas en dos turnos, de lunes a sábado. En el organigrama ven la Dirección con los 2 socios, los encargados de cada área y, en la base, los vendedores, los choferes y los ayudantes."
   ],
   [
    "p",
    "Para el proceso de ventas armamos las fichas de puesto, que definen roles y responsabilidades, como pide el inciso 5.3. Por ejemplo, el vendedor toma pedidos, aplica el procedimiento y atiende la postventa."
   ],
   [
    "p",
    "En capacitación encontramos que solo hubo cursos de higiene y seguridad, y que los cambios se avisan de palabra, sin registro. Por eso diseñamos una encuesta de necesidades y un plan de 8 capacitaciones. Las dos principales son la CAP-01, uso de ChacraChat, que sale de la auditoría, y la CAP-03, registros y trazabilidad, que ataca el riesgo R1."
   ],
   [
    "p",
    "Y la norma pide evaluar si la capacitación fue eficaz, en el inciso 7.2. Lo medimos al terminar, a los 30 días y a los 3 meses con un indicador. Por ejemplo, la CAP-01 es eficaz si el error de precio queda en 2 % o menos durante 8 semanas."
   ]
  ]
 },
 {
  "t": "El proveedor crítico",
  "s": [
   [
    "p",
    "Para cerrar Hacer, la cláusula 8.4 pide controlar a los proveedores externos."
   ],
   [
    "p",
    "Mi Chacra tiene un solo proveedor de pollo: Eduardo Stertz e Hijos, de Viale, Entre Ríos. Es crítico porque cumple los cuatro criterios: de él depende la calidad, la continuidad del abastecimiento y la trazabilidad, y la empresa no tiene otro."
   ],
   [
    "p",
    "Se le exige pollo fresco, entre 0 y 4 grados y sin salmuera, trazabilidad con el romaneo y el DTE de SENASA, y abastecimiento diario."
   ],
   [
    "p",
    "Cada entrega se controla en la recepción: se compara con el romaneo, se mide la temperatura y se revisa el estado de las cajas. Si hay una falla, se registra en el REG-PRO-02."
   ],
   [
    "p",
    "Y cada seis meses lo evaluamos con cinco criterios ponderados, donde la calidad pesa un 30 %. Con 85 % o más, queda aprobado; si no, se le hace un reclamo formal y se buscan alternativas."
   ],
   [
    "p",
    "Con esto cerramos Hacer. Pasamos a Verificar."
   ]
  ]
 },
 {
  "t": "Satisfacción del cliente",
  "s": [
   [
    "p",
    "Pasamos a Verificar, y empezamos por el cliente. La cláusula 9.1.2 pide hacer el seguimiento de su satisfacción. Hoy la empresa solo conoce los reclamos que le llegan, y que no haya reclamos no quiere decir que el cliente esté satisfecho."
   ],
   [
    "p",
    "Por eso diseñamos una encuesta anual, la misma que ustedes respondieron con el QR. Evalúa cinco dimensiones, y cada una tiene un peso. La que más pesa es entrega y reparto, con 30 %, porque es lo que más valoran los clientes. La que menos pesa es el precio, con 10 %, porque la cartera fidelizada prioriza la calidad."
   ],
   [
    "p",
    "El cálculo es simple: el promedio de cada dimensión, de 1 a 5, se lleva a una escala de 0 a 100 y se pondera por su peso. Eso da el Índice de Satisfacción del Cliente, el ISC, y la meta es 85 o más."
   ],
   [
    "p",
    "Para que sea representativo, calculamos una muestra mínima de 76 respuestas, sobre unos 350 clientes activos."
   ],
   [
    "p",
    "Ahora veamos sus respuestas."
   ],
   [
    "n",
    "(Mientras hablás, cargá los promedios del formulario en los controles)"
   ],
   [
    "p",
    "Con lo que respondieron, el ISC da [número]. [Si llega:] Supera la meta de 85. [Si no llega:] No llega a 85, y eso activaría un análisis de causa raíz sobre la dimensión más baja, que en este caso es [dimensión]."
   ],
   [
    "p",
    "Aclaramos que es una demostración del método, no una medición de clientes reales. La primera encuesta real está prevista para marzo de 2027."
   ]
  ]
 },
 {
  "t": "Cómo auditamos",
  "s": [
   [
    "p",
    "La segunda herramienta de Verificar es la auditoría interna, de la cláusula 9.2. La diseñamos siguiendo la norma ISO 19011."
   ],
   [
    "p",
    "Arriba está el programa. Empezamos con una auditoría de diagnóstico, la A00, que hicimos como grupo el 10 de noviembre. Para 2027 quedan programadas una auditoría completa en abril y una de seguimiento en octubre."
   ],
   [
    "p",
    "La norma exige que el auditor sea objetivo e imparcial. Por eso el equipo auditor lo forman la Encargada General Administrativa, como auditora líder, y el Encargado de Recepción y Cámaras, como acompañante. Ninguno de los dos toma pedidos ni factura."
   ],
   [
    "p",
    "Armamos una lista de verificación de 28 preguntas basadas en el procedimiento, la norma y los requisitos legales y del cliente. La aplicamos sobre una muestra de 20 pedidos de una semana: 10 de los vendedores y 10 del agente de inteligencia artificial."
   ]
  ]
 },
 {
  "t": "Qué encontramos",
  "s": [
   [
    "p",
    "Esto es lo que encontramos."
   ],
   [
    "p",
    "De las 28 preguntas, 13 fueron conformes. Hubo 1 no conformidad mayor, 7 menores y 7 observaciones, que agrupamos en 11 hallazgos."
   ],
   [
    "p",
    "La no conformidad mayor es el número del principio: 3 de los 20 pedidos tenían el precio mal. Eso es un 15 %, cuando la meta es 2 % o menos."
   ],
   [
    "p",
    "Pero el dato más importante está abajo. La mitad de los pedidos de los vendedores tuvo algún error de precio, producto o cantidad. En los del agente de inteligencia artificial no hubo ninguno."
   ],
   [
    "p",
    "O sea, el problema no está en las personas sino en el método: los errores aparecen cuando el pedido se anota a mano en el Excel. Y el control de las 19 horas, que es visual, no los detecta."
   ],
   [
    "p",
    "Con esto cerramos Verificar. Pasamos a Actuar."
   ]
  ]
 },
 {
  "t": "Los 5 porqués",
  "s": [
   [
    "p",
    "Pasamos a Actuar. Antes de corregir hay que entender la causa, como pide la cláusula 10.2. Para eso aplicamos la técnica de los 5 porqués sobre la no conformidad mayor."
   ],
   [
    "p",
    "El problema: se facturaron pedidos con el precio incorrecto, el 15 %."
   ],
   [
    "p",
    "¿Por qué? Porque el vendedor suma los cajones y elige la lista de precios a mano."
   ],
   [
    "p",
    "¿Por qué lo hace a mano? Porque anota el pedido en un Excel que no está conectado a InfoManager, el sistema de la empresa."
   ],
   [
    "p",
    "¿Y por qué nadie lo detecta? Porque el control de las 19 horas es visual, sin criterio ni registro."
   ],
   [
    "p",
    "Así llegamos a la raíz: la empresa no tenía un sistema comercial integrado. Solo el agente de inteligencia artificial trabajaba conectado al sistema, y por eso no tuvo errores."
   ],
   [
    "p",
    "Si miramos los 11 hallazgos, todos responden a tres causas raíz: la falta de un sistema integrado, la documentación sin control y la falta de medición y registro. La primera es la más importante, porque explica la mayoría de los hallazgos."
   ]
  ]
 },
 {
  "t": "Hallazgo → causa → acción → eficacia (≈ 2 min)",
  "s": [
   [
    "l",
    "Sobre la franja PDCA de arriba:"
   ],
   [
    "p",
    "Para cada hallazgo de la auditoría seguimos el mismo camino, que es un PDCA en sí mismo. Planificar: identificamos el hallazgo y buscamos su causa raíz, por qué ocurrió. Hacer: definimos la acción correctiva que elimina esa causa. Verificar: comprobamos si fue eficaz. Y Actuar: si funcionó, se cierra y se actualiza el procedimiento; si no, se vuelve a analizar la causa."
   ],
   [
    "l",
    "Sobre el ejemplo completo (A00-01, resaltado):"
   ],
   [
    "p",
    "Veámoslo con el ejemplo del 15 %. El hallazgo: el 15 % de los pedidos tenía error de precio. Primero aplicamos una corrección inmediata para contenerlo: notas de crédito a los clientes y doble control de precios. Pero eso no evita que vuelva a pasar. La causa raíz, como vimos en los 5 porqués, es que no había un sistema integrado y los precios se cargaban a mano. La acción correctiva que elimina esa causa es ChacraChat. Y la eficacia la verificamos en marzo de 2027, con una nueva muestra de 20 pedidos: la meta es un error de 2 % o menos."
   ],
   [
    "l",
    "Sobre el resto de la tabla:"
   ],
   [
    "p",
    "Los otros 10 hallazgos siguen el mismo camino. El número de color de cada uno indica a cuál de las tres causas raíz responde. La causa 1, la falta de un sistema integrado, explica la mayoría, y por eso ChacraChat resuelve 8 de los 11 hallazgos. Las causas 2 y 3, la documentación sin control y la falta de medición y registro, tienen sus propias acciones: aprobar el procedimiento, actualizar los documentos y crear la planilla de reclamos."
   ],
   [
    "p",
    "Y lo más importante es la última columna: una acción no se cierra cuando se implementa, sino cuando se verifica que fue eficaz."
   ],
   [
    "p",
    "Ahora les mostramos la acción correctiva funcionando."
   ],
   [
    "n",
    "(Y pasás al video)."
   ]
  ]
 },
 {
  "t": "ChacraChat en funcionamiento",
  "s": [
   [
    "l",
    "Antes de darle play :"
   ],
   [
    "p",
    "Esta es la acción correctiva funcionando: ChacraChat. Fíjense en el momento en que la lista de precios se asigna sola. Es exactamente donde se originaba el 15 %."
   ],
   [
    "l",
    "Al terminar :"
   ],
   [
    "p",
    "Lo que vieron: la vendedora carga el pedido desde la conversación, el sistema asigna la lista según los bultos, le avisa cuánto falta para la lista siguiente y, al confirmar, el pedido pasa directo a InfoManager con el stock reservado. Ya no hay Excel ni carga manual, y todo queda registrado."
   ]
  ]
 },
 {
  "t": "Cierre",
  "s": [
   [
    "p",
    "Para cerrar, volvemos al mapa. Recorrimos el ciclo completo: en Planificar entendimos el contexto y los riesgos, y definimos la política y los objetivos; en Hacer documentamos el proceso, las personas y el proveedor; en Verificar medimos con la encuesta y la auditoría, y encontramos el 15 %; y en Actuar fuimos a la causa raíz y la atacamos con ChacraChat."
   ],
   [
    "p",
    "Empezamos con un 15 % de pedidos con error de precio. El objetivo es llegar a 2 % o menos, y eso lo vamos a verificar en marzo de 2027 con una nueva muestra y en la auditoría de abril."
   ],
   [
    "p",
    "Pero el ciclo no termina acá. Los resultados de las auditorías, la encuesta y la evaluación del proveedor entran en la revisión por la dirección, y de ahí sale el próximo ciclo. Eso es la mejora continua, la cláusula 10.3."
   ],
   [
    "p",
    "Muchas gracias. ¿Tienen alguna pregunta?"
   ]
  ]
 }
]
