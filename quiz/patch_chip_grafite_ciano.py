from pathlib import Path
import re, shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
bak = arq.with_suffix(".html.bak_chip_gc")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

html = re.sub(
    r'<style\b[^>]*\bid=["\']vexa-chip-grafite-ciano-css["\'][^>]*>.*?</style>\s*',
    "\n",
    html,
    flags=re.S | re.I,
)

bloco = """
<style id="vexa-chip-grafite-ciano-css">
  /* Chip e HUD em grafite neutro com fio de ciano (preserva overlay video e calibracao) */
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
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    border-radius: 0 !important;
    border: 1px solid rgba(34, 211, 238, 0.72) !important;
    background: rgba(24, 27, 33, 0.94) !important;
    background-image: none !important;
    box-shadow: none !important;
    color: #ecfeff !important;
    font-family: system-ui, sans-serif !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    letter-spacing: 0.04em !important;
    cursor: pointer !important;
    z-index: 2147483645 !important;
  }

  html body #vexa-quiz-ref-wrap .vexa-ref-tag,
  html body #vexa-quiz-ref-wrap #vexa-premio-hud,
  html body #vexa-quiz-ref-wrap #vexa-contador-quiz,
  html body #vexa-quiz-ref-wrap #timer-txt,
  html body #vexa-quiz-ref-wrap [id*="timer"],
  html body #vexa-quiz-ref-wrap [class*="timer"],
  html body .vexa-ref-header .badge,
  html body .vexa-ref-header [class*="chip"],
  html body .vexa-ref-header [class*="pill"] {
    background: rgba(24, 27, 33, 0.90) !important;
    background-image: none !important;
    border: 1px solid rgba(34, 211, 238, 0.58) !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    color: #ecfeff !important;
  }

  html body main.grid-principal .opcao,
  html body #vexa-quiz-ref-wrap .opcao,
  html body .opcao,
  html body #vexa-quiz-ref-wrap button {
    background: rgba(28, 31, 38, 0.80) !important;
    background-image: none !important;
    border: 1px solid rgba(34, 211, 238, 0.36) !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    color: #f4f4f5 !important;
  }

  html body main.grid-principal .pergunta-box,
  html body #vexa-quiz-ref-wrap .pergunta-box,
  html body .pergunta-box,
  html body #vexa-ref-pergunta,
  html body .vexa-ref-pergunta,
  html body #perg-txt,
  html body .pergunta {
    background: transparent !important;
    background-image: none !important;
    border: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    color: #fafafa !important;
  }

  /* Mantem o painel de calibracao intacto */
  html #vexa-cal-toggle, body #vexa-cal-toggle { border-radius: 10px 10px 0 0 !important; }
  html #vexa-cal-pad button, body #vexa-cal-pad button { border-radius: 7px !important; }
</style>
"""

if "</body>" in html:
    html = html.replace("</body>", bloco + "\n</body>", 1)
else:
    html += bloco

arq.write_text(html, encoding="utf-8")
print("OK! Backup:", bak)
