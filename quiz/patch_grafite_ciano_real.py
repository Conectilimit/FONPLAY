from pathlib import Path
import re, shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
bak = arq.with_suffix(".html.bak_patch_gc")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

html = re.sub(
    r'<style\b[^>]*\bid=["\']vexa-tema-grafite-ciano-css["\'][^>]*>.*?</style>\s*',
    "\n",
    html,
    flags=re.S | re.I,
)

bloco = """
<style id="vexa-tema-grafite-ciano-css">
  /* Vidro grafite com fio de ciano - mirando seletores reais do quiz.html */
  #vexa-quiz-ref-wrap,
  main.grid-principal {
    background: linear-gradient(180deg, rgba(10, 15, 28, 0.84), rgba(6, 10, 19, 0.92)) !important;
    background-color: rgba(8, 12, 22, 0.88) !important;
    border-color: rgba(56, 189, 248, 0.42) !important;
    border-radius: 0 !important;
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.65) !important;
    backdrop-filter: blur(8px) !important;
    -webkit-backdrop-filter: blur(8px) !important;
    color: #f1f5f9 !important;
  }

  main.grid-principal .pergunta-box,
  #vexa-quiz-ref-wrap .pergunta-box,
  .pergunta-box,
  #vexa-ref-pergunta,
  .vexa-ref-pergunta,
  #perg-txt,
  .pergunta {
    background: transparent !important;
    background-color: transparent !important;
    background-image: none !important;
    border: none !important;
    border-radius: 0 !important;
    outline: none !important;
    box-shadow: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
    color: #f8fafc !important;
    font-weight: 700 !important;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.78) !important;
  }

  main.grid-principal .opcao,
  #vexa-quiz-ref-wrap .opcao,
  .opcao,
  #vexa-quiz-ref-wrap [class*="opcao"],
  #vexa-quiz-ref-wrap [class*="alternativa"],
  #vexa-quiz-ref-wrap button {
    background: rgba(11, 18, 33, 0.82) !important;
    background-color: rgba(11, 18, 33, 0.82) !important;
    border: 1px solid rgba(56, 189, 248, 0.28) !important;
    border-radius: 0 !important;
    color: #e2e8f0 !important;
    box-shadow: none !important;
  }

  .vexa-ref-tag,
  #vexa-ref-cat,
  .vexa-ref-cat,
  #cat-txt,
  .categoria,
  #vexa-premio-hud {
    background: rgba(10, 18, 34, 0.86) !important;
    border: 1px solid rgba(56, 189, 248, 0.35) !important;
    border-radius: 0 !important;
    color: #bae6fd !important;
  }

  #vexa-contador-quiz,
  #timer-txt {
    background: rgba(7, 13, 25, 0.94) !important;
    border: 1.5px solid rgba(34, 211, 238, 0.75) !important;
    box-shadow: 0 0 14px rgba(34, 211, 238, 0.24) !important;
    color: #f8fafc !important;
  }

  #vexa-quiz-ref-wrap [class*="letra"],
  #vexa-quiz-ref-wrap .badge,
  .letra-opcao {
    background: rgba(14, 165, 233, 0.22) !important;
    border: 1px solid rgba(56, 189, 248, 0.58) !important;
    border-radius: 0 !important;
    color: #e0f2fe !important;
    font-weight: 800 !important;
  }

  html #vexa-hud-cam-chip,
  body #vexa-hud-cam-chip,
  button#vexa-hud-cam-chip {
    background: rgba(8, 14, 26, 0.95) !important;
    border: 1px solid rgba(56, 189, 248, 0.68) !important;
    border-radius: 0 !important;
    color: #e0f2fe !important;
  }
</style>
"""

if "</body>" in html:
    html = html.replace("</body>", bloco + "\n</body>", 1)
else:
    html += bloco

arq.write_text(html, encoding="utf-8")
print("OK! Backup:", bak)
