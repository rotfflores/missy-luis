// Pega aquí el enlace de Google Maps de la recepción cuando lo tengas.
const UBICACION_RECEPCION = "";

// Hora de la misa (Durango, UTC-6).
const FECHA_BODA = new Date("2026-12-26T16:00:00-06:00");

const $ = (id) => document.getElementById(id);
const cancion = $("cancion");

if (UBICACION_RECEPCION) {
  const boton = $("ubicacion-recepcion");
  boton.href = UBICACION_RECEPCION;
  boton.target = "_blank";
  boton.rel = "noopener";
  boton.setAttribute("aria-label", "Ubicación de la recepción");
  const texto = $("ubicacion-recepcion-texto");
  texto.textContent = "UBICACIÓN";
  texto.style.setProperty("--f", 13.14);
}

/* ---------- Música ---------- */
function reproducir() {
  cancion.play().catch(() => {});
}
const marcar = () => document.body.classList.toggle("sonando", !cancion.paused);
cancion.addEventListener("play", marcar);
cancion.addEventListener("pause", marcar);
$("btn-play").addEventListener("click", () => (cancion.paused ? reproducir() : cancion.pause()));
$("btn-inicio-cancion").addEventListener("click", () => { cancion.currentTime = 0; reproducir(); });
$("btn-atras").addEventListener("click", () => { cancion.currentTime = Math.max(0, cancion.currentTime - 10); });
$("btn-adelante").addEventListener("click", () => {
  if (cancion.duration) cancion.currentTime = Math.min(cancion.duration - 1, cancion.currentTime + 10);
});

/* ---------- Abrir invitación ---------- */
$("btn-iniciar").addEventListener("click", () => {
  reproducir();
  window.scrollTo(0, 0);
  document.body.classList.remove("cerrada");
  $("inicio").classList.add("fuera");
});

/* ---------- Cuenta regresiva ---------- */
function contar() {
  const resta = FECHA_BODA - Date.now();
  if (resta <= 0) {
    $("cuenta-titulo").textContent = "¡Llegó el día!";
    $("reloj").hidden = true;
    return;
  }
  const s = Math.floor(resta / 1000);
  const dos = (n) => String(n).padStart(2, "0");
  $("c-dias").textContent = dos(Math.floor(s / 86400));
  $("c-horas").textContent = dos(Math.floor(s / 3600) % 24);
  $("c-min").textContent = dos(Math.floor(s / 60) % 60);
  $("c-seg").textContent = dos(s % 60);
}
contar();
setInterval(contar, 1000);
