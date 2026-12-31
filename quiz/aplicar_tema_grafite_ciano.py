from pathlib import Path
import re, shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
if not arq.exists():
    raise SystemExit(f"Arquivo nao encontrado: {arq}")

bak = arq.with_suffix(".html.bak_grafite_ciano")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

for bid in [
    "vexa-tema-caixa-pergunta-css",
    "vexa-tema-quiz-alternativas-css",
    "vexa-tema-roxo-sem-caixa-css",
    "vexa-tema-referencia-css",
    "vexa-tema-azul-quadrado-css",
    "vexa-tema-grafite-ciano-css",
]:
    html = re.sub(
        rf'<style\b[^>]*\bid=["\']{re.escape(bid)}["\'][^>]*>.*?</style>\s*',
        "\n",
        html,
        flags=re.S | re.I,
    )

estilo = """
<style id="vexa-tema-grafite-ciano-css">
  /* Vidro grafite com fio de ciano (sem alterar transform, position, scale ou z-index) */
  #vexa-quiz-ref-wrap {
    background: linear-gradient(180deg, rgba(10, 15, 28, 0.80), rgba(6, 10, 19, 0.88)) !important;
    border: 1px solid rgba(56, 189, 248, 0.36) !important;
    border-radius: 14px !important;
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.62) !important;
    backdrop-filter: blur(8px) !important;
    -webkit-backdrop-filter: blur(8px) !important;
    color: #f1f5f9 !important;
  }

  #vexa-ref-pergunta,
  .vexa-ref-pergunta,
  #perg-txt,
  .pergunta {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
    color: #f8fafc !important;
    font-weight: 700 !important;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.72) !important;
  }

  .vexa-ref-tag,
  #vexa-ref-cat,
  .vexa-ref-cat,
  #cat-txt,
  .categoria,
  #vexa-premio-hud {
    background: rgba(10, 18, 34, 0.82) !important;
    border: 1px solid rgba(56, 189, 248, 0.32) !important;
    color: #bae6fd !important;
  }

  #vexa-contador-quiz,
  #timer-txt {
    background: rgba(7, 13, 25, 0.92) !important;
    border: 1.5px solid rgba(34, 211, 238, 0.72) !important;
    box-shadow: 0 0 14px rgba(34, 211, 238, 0.22) !important;
    color: #f8fafc !important;
  }

  #vexa-quiz-ref-wrap [class*="opcao"],
  #vexa-quiz-ref-wrap [class*="alternativa"],
  #vexa-quiz-ref-wrap [data-opcao],
  #vexa-quiz-ref-wrap button,
  .opcao,
  .alternativa {
    background: rgba(11, 18, 33, 0.78) !important;
    border: 1px solid rgba(148, 163, 184, 0.22) !important;
    border-radius: 10px !important;
    color: #e2e8f0 !important;
    box-shadow: none !important;
  }

  #vexa-quiz-ref-wrap [class*="letra"],
  #vexa-quiz-ref-wrap .badge,
  .letra-opcao {
    background: rgba(14, 165, 233, 0.20) !important;
    border: 1px solid rgba(56, 189, 248, 0.55) !important;
    color: #e0f2fe !important;
    font-weight: 800 !important;
  }

  html #vexa-hud-cam-chip,
  body #vexa-hud-cam-chip,
  button#vexa-hud-cam-chip {
    background: rgba(8, 14, 26, 0.94) !important;
    border: 1px solid rgba(56, 189, 248, 0.65) !important;
    color: #e0f2fe !important;
  }
</style>
"""

if "</body>" in html:
    html = html.replace("</body>", estilo + "\n</body>", 1)
else:
    html += estilo

arq.write_text(html, encoding="utf-8")
print("OK! Backup:", bak)
