from pathlib import Path
import shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
if not arq.exists():
    raise SystemExit(f"Arquivo nao encontrado: {arq}")

bak = arq.with_suffix(".html.bak_cam_quina")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

patch = """
<style id="vexa-cam-quina-leve-css">
  /* Mantem 16:9 original (380px) e reduz so um pouco pela quina via scale */
  #vexa-nova-cam,
  #vexa-cam-banner-off,
  #vexa-banner-cam-off,
  body.vexa-cam-desligada #vexa-cam-banner-off,
  body.vexa-cam-ativa #vexa-cam-banner-off {
    width: min(calc(100vw - 24px), 380px) !important;
    max-width: 380px !important;
    aspect-ratio: 16 / 9 !important;
    height: auto !important;
    max-height: none !important;
    transform-origin: top center !important;
  }
</style>
<script id="vexa-cam-quina-leve-js">
(function () {
  if (window.__vexaCamQuinaLeve) return;
  window.__vexaCamQuinaLeve = true;

  const FATOR_LEVE = 0.85; // ~15% menor que o tamanho original (ajuste ex.: 0.88 ou 0.82)
  const BASE_W = 380;
  const BASE_H = Math.round((BASE_W * 9) / 16); // ~214px

  function lerCamSalva() {
    try {
      const raw = localStorage.getItem("vexa_cal_state_v2");
      const st = raw ? JSON.parse(raw) : {};
      const c = (st && (st.cam || st.camera)) || {};
      return {
        x: Number(c.x) || 0,
        y: Number(c.y) || 0,
        scale: Number(c.scale) || 1
      };
    } catch (_) {
      return { x: 0, y: 0, scale: 1 };
    }
  }

  function aplicarEscalaQuina() {
    const c = lerCamSalva();
    const s = Number((c.scale * FATOR_LEVE).toFixed(3));
    // Compensacao leve para o topo nao "subir" demais ao reduzir pelo top center
    const deltaH = BASE_H * (1 - FATOR_LEVE);
    const yComp = c.y + Math.round(deltaH * 0.15);
    const tx = `translate(calc(-50% + ${c.x}px), ${yComp}px) scale(${s})`;

    ["vexa-nova-cam", "vexa-cam-banner-off", "vexa-banner-cam-off"].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.style.setProperty("transform-origin", "top center", "important");
      el.style.setProperty("transform", tx, "important");
    });
  }

  aplicarEscalaQuina();
  document.addEventListener("click", (e) => {
    if (e.target && e.target.closest && e.target.closest("#vexa-cal-pad")) {
      setTimeout(aplicarEscalaQuina, 60);
    }
  }, true);
  window.addEventListener("resize", aplicarEscalaQuina);
})();
</script>
"""

if "</body>" in html:
    html = html.replace("</body>", patch + "\n</body>", 1)
else:
    html += patch

arq.write_text(html, encoding="utf-8")
print("OK! Backup:", bak)
