from pathlib import Path
import re, shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
if not arq.exists():
    raise SystemExit(f"Arquivo nao encontrado: {arq}")

bak = arq.with_suffix(".html.bak_ref_css")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

for bid in [
    "vexa-tema-caixa-pergunta-css",
    "vexa-tema-quiz-alternativas-css",
    "vexa-tema-roxo-sem-caixa-css",
    "vexa-tema-referencia-css",
]:
    html = re.sub(
        rf'<style\b[^>]*\bid=["\']{re.escape(bid)}["\'][^>]*>.*?</style>\s*',
        "\n",
        html,
        flags=re.S | re.I,
    )

estilo = """
<style id="vexa-tema-referencia-css">
  /* Visual alinhado a referencia (sem alterar transform, position, scale ou z-index) */
  #vexa-quiz-ref-wrap {
    background: linear-gradient(180deg, rgba(16, 27, 52, 0.88), rgba(11, 19, 38, 0.92)) !important;
    border: 1px solid rgba(56, 189, 248, 0.34) !important;
    border-radius: 18px !important;
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(186, 230, 253, 0.10) !important;
    backdrop-filter: blur(10px) !important;
    -webkit-backdrop-filter: blur(10px) !important;
    color: #f1f5f9 !important;
  }

  /* Pergunta sem caixa/borda interna */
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
    letter-spacing: -0.01em !important;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.55) !important;
  }

  /* Categoria e tag no estilo azul/ciano da referencia */
  .vexa-ref-tag {
    background: rgba(14, 116, 144, 0.45) !important;
    border: 1px solid rgba(56, 189, 248, 0.55) !important;
    color: #e0f2fe !important;
    font-weight: 700 !important;
  }
  #vexa-ref-cat,
  .vexa-ref-cat,
  #cat-txt,
  .categoria {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    color: #38bdf8 !important;
    font-weight: 700 !important;
    letter-spacing: 0.04em !important;
  }

  /* Premio no canto superior direito do card */
  #vexa-premio-hud {
    background: rgba(15, 23, 42, 0.85) !important;
    border: 1px solid rgba(148, 163, 184, 0.35) !important;
    color: #f8fafc !important;
  }

  /* Timer com borda ciano e glow suave */
  #vexa-contador-quiz,
  #timer-txt {
    background: linear-gradient(180deg, rgba(13, 25, 48, 0.94), rgba(8, 16, 32, 0.96)) !important;
    border: 2px solid rgba(34, 211, 238, 0.85) !important;
    box-shadow: 0 0 20px rgba(34, 211, 238, 0.28), inset 0 0 12px rgba(34, 211, 238, 0.14) !important;
    color: #f8fafc !important;
    font-weight: 800 !important;
  }

  /* Alternativas A, B, C, D */
  #vexa-quiz-ref-wrap [class*="opcao"],
  #vexa-quiz-ref-wrap [class*="alternativa"],
  #vexa-quiz-ref-wrap [data-opcao],
  #vexa-quiz-ref-wrap button,
  .opcao,
  .alternativa {
    background: rgba(17, 29, 56, 0.82) !important;
    border: 1px solid rgba(125, 211, 252, 0.24) !important;
    border-radius: 12px !important;
    color: #e2e8f0 !important;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04) !important;
  }

  #vexa-quiz-ref-wrap [class*="letra"],
  #vexa-quiz-ref-wrap .badge,
  .letra-opcao {
    background: rgba(30, 58, 138, 0.55) !important;
    border: 1px solid rgba(125, 211, 252, 0.45) !important;
    color: #e0f2fe !important;
    font-weight: 800 !important;
  }

  /* Chip HUD/CAM coerente com a referencia */
  html #vexa-hud-cam-chip,
  body #vexa-hud-cam-chip,
  button#vexa-hud-cam-chip {
    border: 1px solid rgba(56, 189, 248, 0.72) !important;
    background: rgba(10, 20, 40, 0.94) !important;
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
