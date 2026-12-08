# Radar de Opinión — muestra

Demostración pública de Radar de Opinión: una portada que explica la herramienta y una prueba en vivo
con mensajes de ejemplo.

**Las personas, cargos y mensajes son inventados.** No representan opiniones reales.

Publicación: Vercel (proyecto radar-de-opinion-muestra, sin comando de build) en radardeopinion.hostup.uy.
La carpeta `api/` es la función que manda la tanda de avisos de prueba (3 en 2 minutos, y se corta); necesita en
Vercel las variables MUESTRA_VAPID_PUBLICA y MUESTRA_VAPID_PRIVADA. No guarda datos de nadie.

Estos archivos se generan automáticamente desde el repositorio principal (privado) con
`npm run exportar-muestra`. No editarlos acá a mano: los cambios se pierden en la próxima exportación.

Un desarrollo de LAB.
