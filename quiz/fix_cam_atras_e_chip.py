from pathlib import Path
import shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
if not arq.exists():
    raise SystemExit(f"Arquivo nao encontrado: {arq}")

bak = arq.with_suffix(".html.bak_cam_atras_chip")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

patch = """
<style id="vexa-cam-atras-e-chip-css">
  /* Video de fundo sempre na frente da camera/banner, sem piscar em transform/z-index */
  #vexa-overlay-video {
    z-index: 20 !important;
    pointer-events: none !important;
  }
  #vexa-nova-cam,
  #vexa-nova-cam-video,
  #vexa-cam-banner-off,
  body.vexa-cam-desligada #vexa-cam-banner-off,
  body.vexa-cam-ativa #vexa-cam-banner-off {
    z-index: 1 !important;
    transition: none !important;
  }

  /* Chip HUD/CAM: pilula escura com borda ciano (nunca caixa branca) */
  html #vexa-hud-cam-chip,
  body #vexa-hud-cam-chip,
  button#vexa-hud-cam-chip {
    all: unset !important;
    position: fixed !important;
    left: 10px !important;
    bottom: 10px !important;
    top: auto !important;
    right: auto !important;
    height: 28px !important;
    padding: 0 12px !important;
    border-radius: 999px !important;
    border: 1px solid rgba(56, 189, 248, 0.78) !important;
    background: rgba(9, 18, 36, 0.96) !important;
    color: #e0f2fe !important;
    font: 700 11px/1 system-ui, -apple-system, sans-serif !important;
    letter-spacing: 0.05em !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    white-space: nowrap !important;
    cursor: pointer !important;
    z-index: 2147483647 !important;
    visibility: visible !important;
    opacity: 1 !important;
    pointer-events: auto !important;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.65) !important;
    -webkit-tap-highlight-color: transparent !important;
  }
</style>
<script id="vexa-cam-atras-e-chip-js">
(function () {
  if (window.__vexaCamAtrasChip) return;
  window.__vexaCamAtrasChip = true;

  function travarCamadas() {
    const bg = document.getElementById("vexa-overlay-video");
    const cam = document.getElementById("vexa-nova-cam");
    const ban = document.getElementById("vexa-cam-banner-off");
    if (bg) bg.style.setProperty("z-index", "20", "important");
    if (cam) {
      cam.style.setProperty("z-index", "1", "important");
      cam.style.setProperty("transition", "none", "important");
    }
    if (ban) {
      ban.style.setProperty("z-index", "1", "important");
      ban.style.setProperty("transition", "none", "important");
    }
  }

  travarCamadas();
  document.addEventListener("click", (e) => {
    if (e.target && e.target.closest && e.target.closest("#vexa-cal-pad")) {
      requestAnimationFrame(travarCamadas);
      setTimeout(travarCamadas, 50);
    }
  }, true);
})();
</script>
"""

if "</body>" in html:
    html = html.replace("</body>", patch + "\n</body>", 1)
else:
    html += patch

arq.write_text(html, encoding="utf-8")
print("OK! Backup:", bak)
