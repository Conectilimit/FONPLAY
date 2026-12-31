from pathlib import Path
import re, shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
bak = arq.with_suffix(".html.bak_limpo_gc")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

# Remove blocos de tema/forca anteriores para nao ficar empilhado
for bid in [
    "vexa-tema-caixa-pergunta-css",
    "vexa-tema-quiz-alternativas-css",
    "vexa-tema-roxo-sem-caixa-css",
    "vexa-tema-referencia-css",
    "vexa-tema-azul-quadrado-css",
    "vexa-tema-grafite-ciano-css",
    "vexa-forcar-tema-real",
    "vexa-forcar-tema-real-js",
]:
    html = re.sub(
        rf'<(style|script)\b[^>]*\bid=["\']{re.escape(bid)}["\'][^>]*>.*?</\1>\s*',
        "\n",
        html,
        flags=re.S | re.I,
    )

bloco_final = """
<style id="vexa-tema-grafite-ciano-css">
  /* Vidro grafite com fio de ciano - camada final limpa (sem tocar em transform/scale/z-index) */
  #vexa-quiz-ref-wrap {
    background: linear-gradient(180deg, rgba(10, 15, 28, 0.82), rgba(6, 10, 19, 0.90)) !important;
    border: 1px solid rgba(56, 189, 248, 0.36) !important;
    border-radius: 0 !important;
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.62) !important;
    backdrop-filter: blur(8px) !important;
    -webkit-backdrop-filter: blur(8px) !important;
    color: #f1f5f9 !important;
  }

  /* Tira a caixa/moldura de dentro da pergunta */
  #vexa-quiz-ref-wrap .pergunta-box,
  #vexa-ref-pergunta,
  .vexa-ref-pergunta,
  #perg-txt,
  .pergunta {
    background: transparent !important;
    border: none !important;
    outline: none !important;
    box-shadow: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
    color: #f8fafc !important;
    font-weight: 700 !important;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.75) !important;
  }

  .vexa-ref-tag,
  #vexa-ref-cat,
  .vexa-ref-cat,
  #cat-txt,
  .categoria,
  #vexa-premio-hud {
    background: rgba(10, 18, 34, 0.84) !important;
    border: 1px solid rgba(56, 189, 248, 0.32) !important;
    border-radius: 0 !important;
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
    background: rgba(11, 18, 33, 0.80) !important;
    border: 1px solid rgba(148, 163, 184, 0.24) !important;
    border-radius: 0 !important;
    color: #e2e8f0 !important;
    box-shadow: none !important;
  }

  #vexa-quiz-ref-wrap [class*="letra"],
  #vexa-quiz-ref-wrap .badge,
  .letra-opcao {
    background: rgba(14, 165, 233, 0.20) !important;
    border: 1px solid rgba(56, 189, 248, 0.55) !important;
    border-radius: 0 !important;
    color: #e0f2fe !important;
    font-weight: 800 !important;
  }

  html #vexa-hud-cam-chip,
  body #vexa-hud-cam-chip,
  button#vexa-hud-cam-chip {
    background: rgba(8, 14, 26, 0.94) !important;
    border: 1px solid rgba(56, 189, 248, 0.65) !important;
    border-radius: 0 !important;
    color: #e0f2fe !important;
  }
</style>
"""

if "</body>" in html:
    html = html.replace("</body>", bloco_final + "\n</body>", 1)
else:
    html += bloco_final

arq.write_text(html, encoding="utf-8")
print("OK! Backup:", bak)
