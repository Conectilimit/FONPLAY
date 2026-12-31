from pathlib import Path
import re, shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
if not arq.exists():
    raise SystemExit(f"Arquivo nao encontrado: {arq}")

bak = arq.with_suffix(".html.bak_vexa")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

# 1) Remove </html> solto no meio do documento e trechos legados conflitantes
html = re.sub(r"</html\s*>\s*(?=<(style|script)\b)", "\n", html, flags=re.I)

ids_remover = [
    "vexa-final-lock",
    "vexa-cal-export-css",
    "vexa-cam-retangulo-final",
    "vexa-cam-retangulo-final-js",
    "vexa-cam-toast-debug",
    "vexa-hud-chip-override",
]
for block_id in ids_remover:
    html = re.sub(
        rf'<(style|script)\b[^>]*\bid=["\']{re.escape(block_id)}["\'][^>]*>.*?</\1>\s*',
        "\n",
        html,
        flags=re.S | re.I,
    )

# Deduplica blocos com mesmo id (mantem o ultimo)
vistos = {}
for m in re.finditer(r'<(style|script)\b([^>]*\bid=["\']([^"\']+)["\'][^>]*)>.*?</\1>', html, flags=re.S | re.I):
    vistos[m.group(3)] = (m.start(), m.end())

if vistos:
    # Remove ocorrencias antigas duplicadas
    contagem = {}
    for m in re.finditer(r'\bid=["\']([^"\']+)["\']', html):
        k = m.group(1)
        contagem[k] = contagem.get(k, 0) + 1
    for k, qtd in contagem.items():
        if qtd > 1 and k in ("vexa-hud-chip-fix",):
            matches = list(re.finditer(r'<(style|script)\b[^>]*\bid=["\']' + re.escape(k) + r'["\'][^>]*>.*?</\1>\s*', html, flags=re.S | re.I))
            for old in matches[:-1]:
                html = html[:old.start()] + html[old.end():]

# 2) Corrige o fechamento quebrado em vexa-nova-cam-js e remove o toast interno
html = re.sub(
    r"(\n\s*if \(id\.includes\('cam'\) && el\.dataset\.vexaSyncTexto === '1'\) \{\s*el\.textContent = ligada \? 'Desligar câmera' : 'Câmera';\s*\}\s*\n\s*\}\s*\n\s*\}\);\s*\n\s*\}\s*\n)",
    "\n      }\n    });\n  }\n\n",
    html,
)

# 3) Corrige buildCSS truncado dentro de vexa-cal-js
html = re.sub(
    r"function buildCSS\(\) \{.*?\n  \}",
    """function buildCSS() {
    const h = state.hud || { x: 0, y: 0, scale: 1 };
    const c = state.cam || { x: 0, y: 0, scale: 1 };
    const t = state.timer || { x: 0, y: 0, scale: 1 };
    const g = state.tag || { x: 0, y: 0, scale: 1 };
    const tm = state.tema || { x: 0, y: 0, scale: 1 };
    const pg = state.pergunta || { x: 0, y: 0, scale: 1 };
    const pr = state.premio || { x: 0, y: 0, scale: 1 };
    return `/* Gerado pelo calibrador VEXA */
#vexa-quiz-ref-wrap { transform-origin: top center !important; transform: translate(${h.x}px, ${h.y}px) scale(${Number(h.scale).toFixed(2)}) !important; }
#vexa-nova-cam { transform-origin: top center !important; transform: translate(calc(-50% + ${c.x}px), ${c.y}px) scale(${Number(c.scale).toFixed(2)}) !important; }
#vexa-contador-quiz, #timer-txt { transform-origin: top center !important; transform: translate(calc(-50% + ${t.x}px), ${t.y}px) scale(${Number(t.scale).toFixed(2)}) !important; }
.vexa-ref-tag { transform-origin: top center !important; transform: translate(${g.x}px, ${g.y}px) scale(${Number(g.scale).toFixed(2)}) !important; }
#vexa-ref-cat, .vexa-ref-cat, #cat-txt, .categoria { transform-origin: top center !important; transform: translate(${tm.x}px, ${tm.y}px) scale(${Number(tm.scale).toFixed(2)}) !important; }
#vexa-ref-pergunta, .vexa-ref-pergunta, #perg-txt, .pergunta { transform-origin: top center !important; transform: translate(${pg.x}px, ${pg.y}px) scale(${Number(pg.scale).toFixed(2)}) !important; }
#vexa-premio-hud { transform-origin: top center !important; transform: translate(${pr.x}px, ${pr.y}px) scale(${Number(pr.scale).toFixed(2)}) !important; }
`;
  }""",
    html,
    flags=re.S,
)

# 4) Bloco consolidado final (sem toast, sem borda verde, banner oculto quando cam ativa)
bloco_final = """
<style id="vexa-consolidado-css">
  #vexa-cam-status-toast,
  #vexa-cam-fallback-video,
  #vexa-cal-toggle,
  #vexa-cal-emerg-btn {
    display: none !important;
  }
  #vexa-nova-cam {
    border: none !important;
    outline: none !important;
    box-shadow: none !important;
    border-radius: 0 !important;
    width: min(calc(100vw - 24px), 380px) !important;
    aspect-ratio: 16 / 9 !important;
    height: auto !important;
    overflow: hidden !important;
    z-index: 3 !important;
  }
  #vexa-cam-banner-off {
    width: min(calc(100vw - 24px), 380px) !important;
    aspect-ratio: 16 / 9 !important;
    height: auto !important;
    z-index: 4 !important;
  }
  body.vexa-cam-ativa #vexa-cam-banner-off {
    display: none !important;
    opacity: 0 !important;
  }
  .vexa-gift-lbl {
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.95) !important;
  }
</style>
<script id="vexa-consolidado-js">
(function () {
  function syncCamBanner() {
    const wrap = document.getElementById("vexa-nova-cam");
    const vid = document.getElementById("vexa-nova-cam-video") || (wrap && wrap.querySelector("video"));
    const banner = document.getElementById("vexa-cam-banner-off");
    const btn = document.getElementById("vexa-cam-btn-flutuante");
    const ligada = Boolean(
      (wrap && wrap.classList.contains("ativa")) ||
      (vid && vid.srcObject && vid.srcObject.getVideoTracks && vid.srcObject.getVideoTracks().some((t) => t.readyState === "live" && t.enabled))
    );
    document.body.classList.toggle("vexa-cam-ativa", ligada);
    document.body.classList.toggle("vexa-cam-desligada", !ligada);
    if (btn) btn.classList.toggle("on", ligada);
    if (banner) {
      if (ligada) {
        banner.style.setProperty("display", "none", "important");
        banner.style.setProperty("opacity", "0", "important");
        if (!banner.paused) banner.pause();
      } else {
        banner.style.setProperty("display", "", "important");
        banner.style.setProperty("opacity", "1", "important");
        if (banner.paused) banner.play().catch(() => {});
      }
    }
  }
  setInterval(syncCamBanner, 600);
  document.addEventListener("click", () => setTimeout(syncCamBanner, 120), true);
})();
</script>
"""

if "</body>" in html:
    html = html.replace("</body>", bloco_final + "\n</body>", 1)
else:
    html += bloco_final

if "</html>" not in html.lower():
    html += "\n</html>\n"

arq.write_text(html, encoding="utf-8")
print("OK! Backup em:", bak)
