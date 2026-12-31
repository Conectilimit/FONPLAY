from pathlib import Path
import re, shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
if not arq.exists():
    raise SystemExit(f"Arquivo nao encontrado: {arq}")

bak = arq.with_suffix(".html.bak_sem_loop")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

# 1) Remove patches anteriores que criaram listeners duplicados em capture
ids_antigos = [
    "vexa-chip-cam-fix-final",
    "vexa-chip-cam-fix-final-js",
    "vexa-so-hud-cam-chip",
    "vexa-so-hud-cam-chip-js",
    "vexa-cam-lock-final-css",
    "vexa-cam-lock-final-js",
]
for bid in ids_antigos:
    html = re.sub(
        rf'<(style|script)\b[^>]*\bid=["\']{re.escape(bid)}["\'][^>]*>.*?</\1>\s*',
        "\n",
        html,
        flags=re.S | re.I,
    )

# 2) Destrava renderTransform() da camera para obedecer X/Y/scale do calibrador sem conflito
html = html.replace(
    "// [VEXA-LOCK] wrap.style.setProperty('transform-origin', 'top center', 'important');",
    "wrap.style.setProperty('transform-origin', 'top center', 'important');",
)
html = html.replace(
    "// [VEXA-LOCK] wrap.style.setProperty('transform', `translate(calc(-50% + ${calOffset.x}px), ${calOffset.y}px) scale(${s})`, 'important');",
    "wrap.style.setProperty('transform', `translate(calc(-50% + ${calOffset.x}px), ${calOffset.y}px) scale(${s})`, 'important');",
)

# 3) Controlador unico: salva estado por alvo, aplica so o alvo selecionado ao clicar, e trava reentrada da camera
bloco_unico = """
<style id="vexa-unico-css">
  #vexa-cal-toggle,
  #vexa-cal-emerg-btn {
    display: none !important;
    visibility: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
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
  }
  #vexa-nova-cam {
    transform-origin: top center !important;
  }
</style>
<script id="vexa-unico-js">
(function () {
  if (window.__vexaUnicoAtivo) return;
  window.__vexaUnicoAtivo = true;

  const STORAGE_KEY = "vexa_cal_state_v2";
  let camOcupada = false;
  let camBloqueadaAte = 0;
  let ultimoEstadoDesejado = null; // true = ligada, false = desligada

  function lerEstadoSalvo() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function salvarAlvo(alvo, cfg) {
    if (!alvo || !cfg) return;
    try {
      const st = lerEstadoSalvo();
      st[alvo] = Object.assign({}, st[alvo] || {}, cfg);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (_) {}
  }

  function getElPorAlvo(alvo) {
    const mapa = {
      hud: () => document.getElementById("vexa-quiz-ref-wrap"),
      cam: () => document.getElementById("vexa-nova-cam"),
      timer: () => document.getElementById("vexa-contador-quiz") || document.getElementById("timer-txt"),
      tag: () => document.querySelector(".vexa-ref-tag"),
      tema: () => document.getElementById("vexa-ref-cat") || document.querySelector(".categoria"),
      pergunta: () => document.getElementById("vexa-ref-pergunta") || document.querySelector(".pergunta"),
      premio: () => document.getElementById("vexa-premio-hud"),
      presentes: () => document.getElementById("vexa-barra-presentes"),
      banner: () => document.getElementById("vexa-cam-banner-off") || document.getElementById("vexa-banner-cam-off")
    };
    return mapa[alvo] ? mapa[alvo]() : null;
  }

  function aplicarTransformAlvo(alvo, cfg) {
    const el = getElPorAlvo(alvo);
    if (!el || !cfg) return;
    const x = Number(cfg.x) || 0;
    const y = Number(cfg.y) || 0;
    const s = Number(cfg.scale || 1).toFixed(2);

    if (alvo === "cam") {
      el.style.setProperty("position", "fixed", "important");
      el.style.setProperty("left", "50%", "important");
      el.style.setProperty("transform-origin", "top center", "important");
      el.style.setProperty("transform", `translate(calc(-50% + ${x}px), ${y}px) scale(${s})`, "important");
      salvarAlvo("cam", { x, y, scale: Number(s) });
      return;
    }
    if (alvo === "presentes") {
      el.style.setProperty("position", "fixed", "important");
      el.style.setProperty("left", "50%", "important");
      el.style.setProperty("transform-origin", "center bottom", "important");
      el.style.setProperty("transform", `translate(calc(-50% + ${x}px), ${y}px) scale(${s})`, "important");
      salvarAlvo("presentes", { x, y, scale: Number(s) });
      return;
    }
    const isFixed = getComputedStyle(el).position === "fixed";
    const baseTx = (el.id === "vexa-contador-quiz" && isFixed) ? "translateX(-50%) " : "";
    el.style.setProperty("transform-origin", "top center", "important");
    el.style.setProperty("transform", `${baseTx}translate(${x}px, ${y}px) scale(${s})`, "important");
    salvarAlvo(alvo, { x, y, scale: Number(s) });
  }

  // Ao carregar a pagina, restaura apenas os offsets salvos sem resetar ao trocar botao
  function restaurarSalvos() {
    const st = lerEstadoSalvo();
    Object.keys(st).forEach((alvo) => {
      if (st[alvo]) aplicarTransformAlvo(alvo, st[alvo]);
    });
  }

  // Intercepta cliques no painel do calibrador para ler o readout atual e salvar so o alvo ativo
  document.addEventListener("click", (e) => {
    const pad = document.getElementById("vexa-cal-pad");
    if (!pad || !pad.contains(e.target)) return;
    const btn = e.target.closest("button");
    if (!btn) return;
    setTimeout(() => {
      const ro = document.getElementById("vexa-cal-readout");
      if (!ro) return;
      const m = (ro.textContent || "").match(/^(HUD|CAM|TIMER|TAG|TEMA|PERG|PRÊMIO|PRESENTES|BANNER)\s+X:(-?\d+)\s+Y:(-?\d+)\s+Z:([0-9.]+)x$/);
      if (!m) return;
      const rotuloParaAlvo = {
        HUD: "hud", CAM: "cam", TIMER: "timer", TAG: "tag",
        TEMA: "tema", PERG: "pergunta", "PRÊMIO": "premio",
        PRESENTES: "presentes", BANNER: "banner"
      };
      const alvo = rotuloParaAlvo[m[1]];
      if (!alvo) return;
      aplicarTransformAlvo(alvo, { x: Number(m[2]), y: Number(m[3]), scale: Number(m[4]) });
    }, 30);
  }, true);

  // Controle unico de ligar/desligar camera sem loop
  function temTrackAtiva() {
    const wrap = document.getElementById("vexa-nova-cam");
    const vid = document.getElementById("vexa-nova-cam-video") || (wrap && wrap.querySelector("video"));
    const tracks = vid && vid.srcObject && vid.srcObject.getVideoTracks ? vid.srcObject.getVideoTracks() : [];
    return tracks.some((t) => t.readyState === "live");
  }

  function setarEstadoVisualCam(ligada) {
    const wrap = document.getElementById("vexa-nova-cam");
    const banner = document.getElementById("vexa-cam-banner-off") || document.getElementById("vexa-banner-cam-off");
    const btn = document.getElementById("vexa-cam-btn-flutuante");
    if (wrap) wrap.classList.toggle("ativa", ligada);
    document.body.classList.toggle("vexa-cam-ativa", ligada);
    document.body.classList.toggle("vexa-cam-desligada", !ligada);
    if (btn) btn.classList.toggle("on", ligada);
    if (banner) {
      banner.style.setProperty("display", ligada ? "none" : "", "important");
      banner.style.setProperty("opacity", ligada ? "0" : "1", "important");
      if (ligada && !banner.paused) banner.pause();
      if (!ligada && banner.paused) banner.play().catch(() => {});
    }
  }

  async function alternarCameraUnico() {
    const agora = Date.now();
    if (camOcupada || agora < camBloqueadaAte) return;
    camOcupada = true;
    camBloqueadaAte = agora + 700;

    try {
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

      const estaLigada = temTrackAtiva() || ultimoEstadoDesejado === true;
      if (estaLigada) {
        ultimoEstadoDesejado = false;
        if (vid.srcObject) {
          vid.srcObject.getTracks().forEach((t) => {
            t.enabled = false;
            t.stop();
          });
          vid.srcObject = null;
        }
        setarEstadoVisualCam(false);
      } else {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
        ultimoEstadoDesejado = true;
        vid.srcObject = stream;
        await vid.play().catch(() => {});
        setarEstadoVisualCam(true);
      }
    } finally {
      setTimeout(() => { camOcupada = false; }, 350);
    }
  }

  // Substitui o metodo alternar do __vexaNovaCam para nao haver chamada dupla
  if (window.__vexaNovaCam) {
    window.__vexaNovaCam.alternar = alternarCameraUnico;
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("#vexa-cam-btn-flutuante");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
    alternarCameraUnico().catch(() => {});
  }, true);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", restaurarSalvos, { once: true });
  } else {
    restaurarSalvos();
  }
  setTimeout(restaurarSalvos, 900);
})();
</script>
"""

if "</body>" in html:
    html = html.replace("</body>", bloco_unico + "\n</body>", 1)
else:
    html += bloco_unico

arq.write_text(html, encoding="utf-8")
print("OK! Backup:", bak)
