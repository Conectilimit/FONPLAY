from pathlib import Path
import shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
if not arq.exists():
    raise SystemExit(f"Arquivo nao encontrado: {arq}")

bak = arq.with_suffix(".html.bak_chip_cam")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

patch = """
<style id="vexa-chip-cam-fix-final">
  #vexa-hud-cam-chip {
    position: fixed !important;
    left: 10px !important;
    bottom: 10px !important;
    top: auto !important;
    right: auto !important;
    width: auto !important;
    min-width: 0 !important;
    max-width: 110px !important;
    height: 28px !important;
    padding: 0 10px !important;
    border-radius: 999px !important;
    border: 1px solid rgba(56, 189, 248, 0.7) !important;
    background: rgba(9, 18, 36, 0.95) !important;
    color: #e0f2fe !important;
    font: 700 11px/26px system-ui, sans-serif !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    white-space: nowrap !important;
    z-index: 2147483647 !important;
    visibility: visible !important;
    opacity: 1 !important;
    pointer-events: auto !important;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.6) !important;
  }
</style>
<script id="vexa-chip-cam-fix-final-js">
(function () {
  function garantirChip() {
    let chip = document.getElementById("vexa-hud-cam-chip");
    const pad = document.getElementById("vexa-cal-pad");
    if (!chip) {
      chip = document.createElement("button");
      chip.id = "vexa-hud-cam-chip";
      chip.type = "button";
      document.body.appendChild(chip);
    }
    const aberto = Boolean(pad && pad.classList.contains("open"));
    chip.textContent = aberto ? "FECHAR" : "HUD/CAM";
    chip.style.setProperty("display", "inline-flex", "important");
    chip.style.setProperty("visibility", "visible", "important");
    chip.style.setProperty("opacity", "1", "important");
    chip.style.setProperty("width", "auto", "important");
  }

  async function forcarCamera() {
    const cam = window.__vexaNovaCam;
    if (cam && typeof cam.alternar === "function") {
      try {
        await cam.alternar();
        return;
      } catch (_) {}
    }
    const wrap = document.getElementById("vexa-nova-cam");
    const vid = document.getElementById("vexa-nova-cam-video");
    if (!wrap || !vid) return;
    if (vid.srcObject) {
      vid.srcObject.getTracks().forEach((t) => t.stop());
      vid.srcObject = null;
      wrap.classList.remove("ativa");
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user" },
      audio: false
    });
    vid.srcObject = stream;
    wrap.classList.add("ativa");
    await vid.play().catch(() => {});
  }

  document.addEventListener("click", (e) => {
    const chip = e.target.closest("#vexa-hud-cam-chip");
    if (chip) {
      e.preventDefault();
      e.stopPropagation();
      const pad = document.getElementById("vexa-cal-pad");
      if (pad) {
        const vaiAbrir = !pad.classList.contains("open");
        pad.classList.toggle("open", vaiAbrir);
        pad.style.setProperty("display", vaiAbrir ? "block" : "none", "important");
        pad.style.setProperty("visibility", vaiAbrir ? "visible" : "hidden", "important");
        pad.style.setProperty("opacity", vaiAbrir ? "1" : "0", "important");
        document.body.classList.toggle("vexa-cal-open", vaiAbrir);
      }
      setTimeout(garantirChip, 40);
      return;
    }
    const btnCam = e.target.closest("#vexa-cam-btn-flutuante");
    if (btnCam) {
      e.preventDefault();
      e.stopPropagation();
      forcarCamera().catch((err) => console.warn("[VEXA-CAM]", err));
    }
  }, true);

  setInterval(garantirChip, 700);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", garantirChip, { once: true });
  } else {
    garantirChip();
  }
})();
</script>
"""

if "</body>" in html:
    html = html.replace("</body>", patch + "\n</body>", 1)
else:
    html += patch

arq.write_text(html, encoding="utf-8")
print("OK! Backup:", bak)
