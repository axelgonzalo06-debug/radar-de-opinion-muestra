# Radar de Opinión — muestra

Demostración pública de Radar de Opinión: una portada que explica la herramienta y una prueba en vivo
con mensajes de ejemplo.

**Las personas, cargos y mensajes son inventados.** No representan opiniones reales.

Publicación: Vercel (proyecto conectado a este repo, sin comando de build). La carpeta `api/` es la función
que manda los WhatsApp de la prueba; necesita en Vercel las variables TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN,
TWILIO_WHATSAPP_FROM y TWILIO_SANDBOX_CODIGO. Sin ellas, la prueba funciona igual pero sin WhatsApp.

Estos archivos se generan automáticamente desde el repositorio principal (privado) con
`npm run exportar-muestra`. No editarlos acá a mano: los cambios se pierden en la próxima exportación.

Un desarrollo de LAB.
