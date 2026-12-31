from pathlib import Path
import re, shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
if not arq.exists():
    raise SystemExit(f"Arquivo nao encontrado: {arq}")

bak = arq.with_suffix(".html.bak_hud_cam_final")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

# 1) Remove o botao #vexa-cal-toggle do DOM via JS de limpeza (sem apagar o #vexa-cal-pad nem o #vexa-hud-cam-chip)
patch = """
<style id="vexa-so-hud-cam-chip">
  #vexa-cal-toggle,
  #vexa-cal-emerg-btn,
  button[id="vexa-cal-toggle"] {
    display: none !important;
    visibility: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
    width: 0 !important;
    height: 0 !important;
    position: fixed !important;
    left: -9999px !important;
  }
  #vexa-hud-cam-chip {
    position: fixed !important;
    left: 10px !important;
    bottom: 10px !important;
    top: auto !important;
    right: auto !important;
    z-index: 2147483647 !important;
    display: inline-flex !important;
    visibility: visible !important;
    opacity: 1 !important;
    pointer-events: auto !important;
    -webkit-tap-highlight-color: transparent !important;
  }
  #vexa-cam-btn-flutuante {
    -webkit-tap-highlight-color: transparent !important;
  }
</style>
<script id="vexa-so-hud-cam-chip-js">
(function () {
  function limparToggleDuplicado() {
    document.querySelectorAll("#vexa-cal-toggle, #vexa-cal-emerg-btn").forEach((el) => {
      if (el && el.parentNode) el.remove();
    });
  }

  function mostrarErroCam(msg) {
    const wrap = document.getElementById("vexa-nova-cam");
    if (!wrap) return;
    let box = document.getElementById("vexa-cam-err-inline");
    if (!box) {
      box = document.createElement("div");
      box.id = "vexa-cam-err-inline";
      box.style.cssText = "position:absolute;inset:6px;display:flex;align-items:center;justify-content:center;text-align:center;padding:8px;background:rgba(2,6,23,.82);color:#fca5a5;font:700 11px/1.3 system-ui,sans-serif;z-index:10;pointer-events:none;";
      wrap.appendChild(box);
    }
    box.textContent = msg;
    clearTimeout(box._t);
    box._t = setTimeout(() => { if (box.parentNode) box.remove(); }, 3500);
  }

  async function ligarCamComDiagnostico() {
    const cam = window.__vexaNovaCam;
    if (cam && typeof cam.alternar === "function") {
      try {
        await cam.alternar();
        const vid = document.getElementById("vexa-nova-cam-video");
        const ok = Boolean(vid && vid.srcObject && vid.srcObject.getVideoTracks && vid.srcObject.getVideoTracks().some((t) => t.readyState === "live"));
        if (ok) return;
      } catch (e) {
        mostrarErroCam("Cam: " + (e && (e.name || e.message) || "bloqueada"));
      }
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      mostrarErroCam("Sem getUserMedia (use HTTPS ou localhost)");
      return;
    }
    const wrap = document.getElementById("vexa-nova-cam") || (() => {
      const d = document.createElement("div");
      d.id = "vexa-nova-cam";
      document.body.appendChild(d);
      return d;
    })();
    let vid = document.getElementById("vexa-nova-cam-video") || wrap.querySelector("video");
    if (!vid) {
      vid = document.createElement("video");
      vid.id = "vexa-nova-cam-video";
      vid.autoplay = true;
      vid.playsInline = true;
      vid.muted = true;
      wrap.appendChild(vid);
    }
    if (vid.srcObject) {
      vid.srcObject.getTracks().forEach((t) => t.stop());
      vid.srcObject = null;
      wrap.classList.remove("ativa");
      document.body.classList.remove("vexa-cam-ativa");
      document.body.classList.add("vexa-cam-desligada");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      vid.srcObject = stream;
      wrap.classList.add("ativa");
      document.body.classList.add("vexa-cam-ativa");
      document.body.classList.remove("vexa-cam-desligada");
      await vid.play().catch(() => {});
    } catch (err) {
      mostrarErroCam("Cam: " + (err && (err.name || err.message) || "erro"));
    }
  }

  document.addEventListener("click", (e) => {
    const btnCam = e.target.closest("#vexa-cam-btn-flutuante");
    if (btnCam) {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      ligarCamComDiagnostico();
    }
  }, true);

  limparToggleDuplicado();
  setInterval(limparToggleDuplicado, 800);
})();
</script>
"""

if "</body>" in html:
    html = html.replace("</body>", patch + "\n</body>", 1)
else:
    html += patch

arq.write_text(html, encoding="utf-8")
print("OK! Backup:", bak)
