from pathlib import Path
import re, shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
if not arq.exists():
    raise SystemExit(f"Arquivo nao encontrado: {arq}")

bak = arq.with_suffix(".html.bak_hud_uniforme")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

for bid in [
    "vexa-video-fs-lock",
    "vexa-cal-export-css",
    "vexa-cal-pos-final",
    "vexa-cal-pos-final-js",
    "vexa-cam-quina-leve-css",
    "vexa-cam-quina-leve-js",
    "vexa-hud-fundo-sync-css",
    "vexa-hud-fundo-sync-js",
    "vexa-hud-uniforme-css",
    "vexa-hud-uniforme-js",
]:
    html = re.sub(
        rf'<(style|script)\b[^>]*\bid=["\']{re.escape(bid)}["\'][^>]*>.*?</\1>\s*',
        "\n",
        html,
        flags=re.S | re.I,
    )

bloco = """
<style id="vexa-hud-uniforme-css">
  /* Fundo preenche uniforme (cover) no fullscreen: sem achatar, corta so o excesso lateral */
  #vexa-overlay-video,
  html:fullscreen #vexa-overlay-video,
  html:-webkit-full-screen #vexa-overlay-video,
  html.vexa-pseudo-fs #vexa-overlay-video,
  :fullscreen #vexa-overlay-video,
  :-webkit-full-screen #vexa-overlay-video {
    position: fixed !important;
    inset: 0 !important;
    width: 100vw !important;
    height: 100dvh !important;
    min-width: 100vw !important;
    min-height: 100dvh !important;
    max-width: none !important;
    max-height: none !important;
    transform: none !important;
    object-fit: cover !important;
    zoom: 1 !important;
    pointer-events: none !important;
    z-index: 20 !important;
  }

  /* Mantem o HUD acima do fundo sem bloquear os controles */
  #vexa-quiz-ref-wrap {
    z-index: 25 !important;
  }
  #vexa-contador-quiz,
  #timer-txt {
    z-index: 30 !important;
  }
  #vexa-barra-presentes {
    z-index: 9995 !important;
  }
  #vexa-hamburguer-wrap {
    z-index: 9998 !important;
  }
</style>
<script id="vexa-hud-uniforme-js">
(function () {
  if (window.__vexaHudUniforme) return;
  window.__vexaHudUniforme = true;

  const KEY = "vexa_cal_state_v2";
  const BASE = {
    hud:      { x: -187, y: 221, scale: 1.00 },
    cam:      { x: -1,   y: -23, scale: 0.80 },
    timer:    { x: 7,    y: 40,  scale: 0.80 },
    tag:      { x: -42,  y: 23,  scale: 0.95 },
    tema:     { x: 6,    y: 33,  scale: 1.00 },
    pergunta: { x: -3,   y: 15,  scale: 0.95 },
    premio:   { x: -10,  y: 22,  scale: 1.00 }
  };

  let baseViewport = null;

  try {
    const raw = localStorage.getItem(KEY);
    const atual = raw ? JSON.parse(raw) : {};
    const mesclado = Object.assign({}, atual);
    Object.keys(BASE).forEach((k) => {
      mesclado[k] = Object.assign({}, atual[k] || {}, BASE[k]);
    });
    localStorage.setItem(KEY, JSON.stringify(mesclado));
  } catch (_) {}

  function viewportAtual() {
    const vv = window.visualViewport;
    const w = Math.round((vv && vv.width) || window.innerWidth || document.documentElement.clientWidth || 1);
    const h = Math.round((vv && vv.height) || window.innerHeight || document.documentElement.clientHeight || 1);
    return { w, h };
  }

  function isFullscreenAtivo() {
    return Boolean(
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.documentElement.classList.contains("vexa-pseudo-fs")
    );
  }

  function aplicarUniforme() {
    const vp = viewportAtual();
    if (!baseViewport && !isFullscreenAtivo()) {
      baseViewport = vp;
    }
    const ref = baseViewport || vp;

    // Fator unico uniforme (mesmo valor em X e Y para nao distorcer os blocos)
    let k = 1;
    if (isFullscreenAtivo() && ref.w > 0 && ref.h > 0) {
      const rx = vp.w / ref.w;
      const ry = vp.h / ref.h;
      k = Math.min(1.30, Math.max(0.80, Math.max(rx, ry)));
    }

    const hud = document.getElementById("vexa-quiz-ref-wrap");
    if (hud) {
      hud.style.setProperty("transform-origin", "top center", "important");
      hud.style.setProperty(
        "transform",
        `translate(${(BASE.hud.x * k).toFixed(1)}px, ${(BASE.hud.y * k).toFixed(1)}px) scale(${(BASE.hud.scale * k).toFixed(3)})`,
        "important"
      );
    }

    const camTx = `translate(calc(-50% + ${(BASE.cam.x * k).toFixed(1)}px), ${(BASE.cam.y * k).toFixed(1)}px) scale(${(BASE.cam.scale * k).toFixed(3)})`;
    ["vexa-nova-cam", "vexa-cam-banner-off", "vexa-banner-cam-off"].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.style.setProperty("transform-origin", "top center", "important");
      el.style.setProperty("transform", camTx, "important");
    });

    const timer = document.getElementById("vexa-contador-quiz") || document.getElementById("timer-txt");
    if (timer) {
      timer.style.setProperty("transform-origin", "top center", "important");
      timer.style.setProperty(
        "transform",
        `translate(calc(-50% + ${(BASE.timer.x * k).toFixed(1)}px), ${(BASE.timer.y * k).toFixed(1)}px) scale(${(BASE.timer.scale * k).toFixed(3)})`,
        "important"
      );
    }

    const pares = [
      [document.querySelector(".vexa-ref-tag"), BASE.tag],
      [document.getElementById("vexa-ref-cat") || document.querySelector(".categoria"), BASE.tema],
      [document.getElementById("vexa-ref-pergunta") || document.querySelector(".pergunta"), BASE.pergunta],
      [document.getElementById("vexa-premio-hud"), BASE.premio]
    ];
    pares.forEach(([el, cfg]) => {
      if (!el) return;
      el.style.setProperty("transform-origin", "top center", "important");
      el.style.setProperty(
        "transform",
        `translate(${(cfg.x * k).toFixed(1)}px, ${(cfg.y * k).toFixed(1)}px) scale(${(cfg.scale * k).toFixed(3)})`,
        "important"
      );
    });
  }

  let deb = null;
  function agendar() {
    clearTimeout(deb);
    deb = setTimeout(aplicarUniforme, 80);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", aplicarUniforme, { once: true });
  } else {
    aplicarUniforme();
  }
  ["resize", "orientationchange"].forEach((ev) => window.addEventListener(ev, agendar));
  ["fullscreenchange", "webkitfullscreenchange"].forEach((ev) => document.addEventListener(ev, agendar));
  if (window.visualViewport) window.visualViewport.addEventListener("resize", agendar);
})();
</script>
"""

if "</body>" in html:
    html = html.replace("</body>", bloco + "\n</body>", 1)
else:
    html += bloco

arq.write_text(html, encoding="utf-8")
print("OK! Backup:", bak)
