# TFI · Avícola Mi Chacra · Sistema de Gestión de la Calidad (ISO 9001:2015)

Presentación interactiva (React + Vite + Framer Motion) del TFI, organizada por el ciclo PHVA en 19 diapositivas.

## Uso
```bash
npm install
npm run dev      # desarrollo
npm run build    # genera dist/index.html (archivo único) + dist/chacrachat.mp4
```
Para presentar sin instalar nada: abrir `dist/index.html` en Chrome (dejar `chacrachat.mp4` en la misma carpeta).

## Controles
`←` `→` / espacio: navegar · `M`: mapa PHVA · `F`: pantalla completa · deslizar en celular.

## Contenido editable
- `src/content.js`: integrantes, link de la encuesta (`SURVEY_URL`, genera el QR), video, FODA, riesgos, objetivos, hallazgos, dimensiones del ISC.
- `src/App.jsx`: textos de cada diapositiva.
- `public/chacrachat.mp4`: video de ChacraChat.

## Integrantes
Arnedo Mateo · Alderete Geronimo · Garcia Matar Francisco · Redel Tadeo · Soto Juan Ignacio

## Control desde el celular
1. Abrí la presentación desde su dirección publicada (Vercel) en la computadora.
2. Tocá **Celular** (abajo) o la tecla `R`: aparece un QR.
3. Escaneálo con el celular: se abre el control remoto (siguiente/atrás, ir a una diapositiva, pestañas y ejes de la diapositiva de contexto, mapa PHVA, play/pausa del video).
Todo se refleja en vivo en la computadora y viceversa. Usa conexión directa (WebRTC con PeerJS): ambos dispositivos necesitan internet.
