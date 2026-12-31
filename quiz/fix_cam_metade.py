from pathlib import Path
import shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
if not arq.exists():
    raise SystemExit(f"Arquivo nao encontrado: {arq}")

bak = arq.with_suffix(".html.bak_cam_metade")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

patch = """
<style id="vexa-cam-metade-css">
  /* Reduz camera e banner 16:9 quase pela metade mantendo proporcao e camada */
  #vexa-nova-cam,
  #vexa-cam-banner-off,
  body.vexa-cam-desligada #vexa-cam-banner-off,
  body.vexa-cam-ativa #vexa-cam-banner-off {
    width: min(calc(100vw - 24px), 200px) !important;
    max-width: 200px !important;
    max-height: 113px !important;
    aspect-ratio: 16 / 9 !important;
    height: auto !important;
    z-index: 1 !important;
  }
  #vexa-nova-cam video,
  #vexa-nova-cam-video,
  #vexa-cam-banner-off video,
  #vexa-cam-banner-off img,
  #vexa-cam-banner-off canvas {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
  }
</style>
<script id="vexa-cam-metade-js">
(function () {
  if (window.__vexaCamMetade) return;
  window.__vexaCamMetade = true;

  function ajustarRetangulo() {
    const w = Math.min(window.innerWidth - 24, 200);
    const h = Math.round((w * 9) / 16);
    ["vexa-nova-cam", "vexa-cam-banner-off", "vexa-banner-cam-off"].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.style.setProperty("width", w + "px", "important");
      el.style.setProperty("max-width", w + "px", "important");
      el.style.setProperty("height", h + "px", "important");
      el.style.setProperty("max-height", h + "px", "important");
    });
  }

  ajustarRetangulo();
  window.addEventListener("resize", ajustarRetangulo);
})();
</script>
"""

if "</body>" in html:
    html = html.replace("</body>", patch + "\n</body>", 1)
else:
    html += patch

arq.write_text(html, encoding="utf-8")
print("OK! Backup:", bak)
