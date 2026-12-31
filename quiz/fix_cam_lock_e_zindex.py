from pathlib import Path
import shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
if not arq.exists():
    raise SystemExit(f"Arquivo nao encontrado: {arq}")

bak = arq.with_suffix(".html.bak_cam_lock")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

patch = """
<style id="vexa-cam-lock-final-css">
  /* Fundo principal sempre atras; camera e banner abaixo dele */
  #vexa-overlay-video {
    z-index: 2 !important;
  }
  #vexa-nova-cam,
  #vexa-cam-banner-off,
  body.vexa-cam-desligada #vexa-cam-banner-off {
    z-index: 1 !important;
  }
  /* Evita transicao fantasma de transform em botoes/alvos ao trocar selecao */
  #vexa-cal-pad button {
    transition: none !important;
  }
</style>
<script id="vexa-cam-lock-final-js">
(function () {
  if (window.__vexaCamLockFinal) return;
  window.__vexaCamLockFinal = true;

  let desligadaManual = false;
  let bloqueioCliqueAte = 0;

  // Trava estado manual para impedir religamento automatico apos desligar
  window.__vexaCamManualOff = function (val) {
    desligadaManual = Boolean(val);
    if (desligadaManual) {
      document.body.classList.remove("vexa-cam-ativa");
      document.body.classList.add("vexa-cam-desligada");
      const wrap = document.getElementById("vexa-nova-cam");
      const vid = document.getElementById("vexa-nova-cam-video") || (wrap && wrap.querySelector("video"));
      if (vid && vid.srcObject) {
        try { vid.srcObject.getTracks().forEach((t) => t.stop()); } catch (_) {}
        vid.srcObject = null;
      }
      if (wrap) wrap.classList.remove("ativa");
      const btn = document.getElementById("vexa-cam-btn-flutuante");
      if (btn) btn.classList.remove("on");
    }
  };

  // Intercepta cliques no botao da camera com debounce para nao disparar 2x
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("#vexa-cam-btn-flutuante");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();

    const agora = Date.now();
    if (agora < bloqueioCliqueAte) return;
    bloqueioCliqueAte = agora + 450;

    const wrap = document.getElementById("vexa-nova-cam");
    const vid = document.getElementById("vexa-nova-cam-video") || (wrap && wrap.querySelector("video"));
    const temStream = Boolean(vid && vid.srcObject && vid.srcObject.getVideoTracks &&
      vid.srcObject.getVideoTracks().some((t) => t.readyState === "live"));

    if (temStream || (wrap && wrap.classList.contains("ativa"))) {
      window.__vexaCamManualOff(true);
      if (window.__vexaNovaCam && typeof window.__vexaNovaCam.desligar === "function") {
        try { window.__vexaNovaCam.desligar(); } catch (_) {}
      }
    } else {
      desligadaManual = false;
      if (window.__vexaNovaCam && typeof window.__vexaNovaCam.ligar === "function") {
        window.__vexaNovaCam.ligar().catch(() => {});
      }
    }
  }, true);

  // Impede que setCal da camera mude X/Y sozinho quando o usuario clica em alvos do HUD
  const origNovaCam = window.__vexaNovaCam;
  if (origNovaCam && typeof origNovaCam.setCal === "function" && !origNovaCam.__lockWrapped) {
    const origSetCal = origNovaCam.setCal.bind(origNovaCam);
    origNovaCam.setCal = function (cfg) {
      if (desligadaManual) return;
      return origSetCal(cfg);
    };
    origNovaCam.__lockWrapped = true;
  }

  // Garante z-index do fundo acima da camera/banner mesmo apos scripts tardios
  setInterval(() => {
    const bg = document.getElementById("vexa-overlay-video");
    const cam = document.getElementById("vexa-nova-cam");
    const ban = document.getElementById("vexa-cam-banner-off");
    if (bg) bg.style.setProperty("z-index", "2", "important");
    if (cam) cam.style.setProperty("z-index", "1", "important");
    if (ban) ban.style.setProperty("z-index", "1", "important");
    if (desligadaManual) {
      const vid = document.getElementById("vexa-nova-cam-video");
      if (vid && vid.srcObject) {
        try { vid.srcObject.getTracks().forEach((t) => t.stop()); } catch (_) {}
        vid.srcObject = null;
      }
      if (cam) cam.classList.remove("ativa");
      document.body.classList.remove("vexa-cam-ativa");
      document.body.classList.add("vexa-cam-desligada");
    }
  }, 400);
})();
</script>
"""

if "</body>" in html:
    html = html.replace("</body>", patch + "\n</body>", 1)
else:
    html += patch

arq.write_text(html, encoding="utf-8")
print("OK! Backup:", bak)
