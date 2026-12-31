from pathlib import Path
import re, shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
bak = arq.with_suffix(".html.bak_gc_final")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

html = re.sub(
    r'<style\b[^>]*\bid=["\']vexa-pos-cal-grafite-css["\'][^>]*>.*?</style>\s*',
    "\n",
    html,
    flags=re.S | re.I,
)

bloco = """
<style id="vexa-pos-cal-grafite-css">
  /* Vidro Grafite com Fio de Ciano - sem alterar transform, scale, position ou z-index */
  html body #vexa-quiz-ref-wrap,
  html body main.grid-principal {
    background: linear-gradient(180deg, rgba(10, 15, 28, 0.86), rgba(6, 10, 19, 0.93)) !important;
    background-image: linear-gradient(180deg, rgba(10, 15, 28, 0.86), rgba(6, 10, 19, 0.93)) !important;
    border-color: rgba(56, 189, 248, 0.45) !important;
    border-radius: 0 !important;
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.65) !important;
    color: #f1f5f9 !important;
  }

  html body main.grid-principal .pergunta-box,
  html body #vexa-quiz-ref-wrap .pergunta-box,
  html body .pergunta-box,
  html body #vexa-ref-pergunta,
  html body .vexa-ref-pergunta,
  html body #perg-txt,
  html body .pergunta {
    background: transparent !important;
    background-color: transparent !important;
    background-image: none !important;
    border: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    color: #f8fafc !important;
  }

  html body main.grid-principal .opcao,
  html body #vexa-quiz-ref-wrap .opcao,
  html body .opcao,
  html body #vexa-quiz-ref-wrap button {
    background: rgba(11, 18, 33, 0.84) !important;
    background-image: none !important;
    border: 1px solid rgba(56, 189, 248, 0.34) !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    color: #e2e8f0 !important;
  }

  html body #vexa-quiz-ref-wrap .vexa-ref-tag,
  html body #vexa-quiz-ref-wrap #vexa-premio-hud,
  html body #vexa-quiz-ref-wrap #vexa-contador-quiz,
  html body #vexa-quiz-ref-wrap #vexa-hud-cam-chip,
  html body .vexa-ref-header .badge,
  html body .vexa-ref-header [class*="chip"],
  html body .vexa-ref-header [class*="pill"] {
    background: rgba(9, 16, 30, 0.92) !important;
    background-image: none !important;
    border: 1px solid rgba(56, 189, 248, 0.55) !important;
    border-radius: 0 !important;
    color: #e0f2fe !important;
  }

  /* Mantem o painel de calibracao intacto */
  html #vexa-cal-toggle,
  body #vexa-cal-toggle {
    border-radius: 10px 10px 0 0 !important;
  }
  html #vexa-cal-pad button,
  body #vexa-cal-pad button {
    border-radius: 7px !important;
  }
</style>
"""

if "</body>" in html:
    html = html.replace("</body>", bloco + "\n</body>", 1)
else:
    html += bloco

arq.write_text(html, encoding="utf-8")
print("OK! Backup:", bak)
