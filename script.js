// Hora de la misa (Durango, UTC-6).
const FECHA_BODA = new Date("2026-12-26T16:00:00-06:00");

const $ = (id) => document.getElementById(id);
const cancion = $("cancion");

/* ---------- Letra grande del teléfono ---------- */
// Algunos Android agrandan el texto según los ajustes del sistema y enciman el diseño: se compensa.
(function () {
  const sonda = document.createElement("div");
  sonda.style.cssText = "position:absolute;visibility:hidden;font-size:100px;line-height:1";
  sonda.textContent = "M";
  document.body.appendChild(sonda);
  const escala = sonda.offsetHeight / 100;
  sonda.remove();
  if (escala > 0 && Math.abs(escala - 1) > 0.02) {
    document.documentElement.style.setProperty("--tz", 1 / escala);
  }
})();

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
