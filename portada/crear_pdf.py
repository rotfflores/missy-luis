"""Genera el PDF del sobre.

Uso:
    python portada/crear_pdf.py                      (sin enlace)
    python portada/crear_pdf.py https://tu-enlace    (con enlace en toda la portada)
"""
import html
import subprocess
import sys
import tempfile
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SALIDA = RAIZ / "Invitacion Missy y Alonso.pdf"
ASSETS = (RAIZ / "assets").as_uri()
NAVEGADORES = [
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
]

enlace = sys.argv[1] if len(sys.argv) > 1 else ""
if enlace and not enlace.startswith(("https://", "http://")):
    sys.exit("El enlace debe empezar con https://")

capa = f'<a href="{html.escape(enlace)}"></a>' if enlace else ""

pagina = f"""<!doctype html>
<html lang="es"><head><meta charset="utf-8"><title>Missy &amp; Alonso</title>
<link href="https://fonts.googleapis.com/css2?family=Cinzel&display=block" rel="stylesheet">
<style>
@page {{ size: 810pt 1440pt; margin: 0; }}
* {{ margin: 0; padding: 0; }}
body {{ width: 810pt; height: 1439pt; position: relative; overflow: hidden; background: #efefef;
       font-family: Cinzel, serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
img, p, a {{ position: absolute; }}
p {{ left: 0; width: 810pt; text-align: center; white-space: nowrap; }}
.gris {{ color: #afa8a2; letter-spacing: .17em; text-indent: .17em; }}
a {{ inset: 0; }}
</style></head><body>
<img src="{ASSETS}/monograma.png" style="left:199pt; top:115pt; width:383pt">
<p class="gris" style="top:497pt; font-size:40pt; line-height:50pt">MISSY &amp; ALONSO</p>
<p style="top:620pt; font-size:29pt; line-height:37pt; letter-spacing:.1em; text-indent:.1em">“TOCA EL SOBRE PARA VER LA<br>INVITACIÓN DIGITAL”</p>
<img src="{ASSETS}/sobre.png" style="left:-4.7pt; top:666.8pt; width:849.8pt">
<img src="{ASSETS}/sello.png" style="left:324.8pt; top:1004.2pt; width:167.5pt">
<p class="gris" style="top:1306pt; font-size:42pt; line-height:52pt">DICIEMBRE 26</p>
{capa}
</body></html>"""

navegador = next((n for n in NAVEGADORES if Path(n).exists()), None)
if not navegador:
    sys.exit("No se encontró Edge ni Chrome.")

with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
    fuente = Path(tmp) / "portada.html"
    fuente.write_text(pagina, encoding="utf-8")
    subprocess.run(
        [
            navegador, "--headless", "--disable-gpu", "--no-pdf-header-footer",
            f"--user-data-dir={Path(tmp) / 'perfil'}", "--allow-file-access-from-files",
            "--virtual-time-budget=15000", f"--print-to-pdf={SALIDA}", fuente.as_uri(),
        ],
        check=True, capture_output=True, timeout=90,
    )

print(f"PDF creado: {SALIDA}")
print(f"Enlace: {enlace or '(pendiente)'}")
