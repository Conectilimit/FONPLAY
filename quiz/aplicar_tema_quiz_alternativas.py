from pathlib import Path
import re, shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
if not arq.exists():
    raise SystemExit(f"Arquivo nao encontrado: {arq}")

bak = arq.with_suffix(".html.bak_tema_alt")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

bid = "vexa-tema-quiz-alternativas-css"
html = re.sub(
    rf'<style\b[^>]*\bid=["\']{re.escape(bid)}["\'][^>]*>.*?</style>\s*',
    "\n",
    html,
    flags=re.S | re.I,
)

estilo = """
<style id="vexa-tema-quiz-alternativas-css">
  /* Tema visual da caixa de pergunta e alternativas A/B/C/D (sem tocar em posicao, escala ou z-index) */
  #vexa-quiz-ref-wrap,
  #vexa-ref-pergunta,
  .vexa-ref-pergunta,
  .pergunta {
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif !important;
    background: linear-gradient(180deg, rgba(10, 20, 42, 0.84), rgba(6, 12, 26, 0.88)) !important;
    border: 1px solid rgba(56, 189, 248, 0.48) !important;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(186, 230, 253, 0.16) !important;
    backdrop-filter: blur(10px) !important;
    -webkit-backdrop-filter: blur(10px) !important;
    color: #f8fafc !important;
  }

  /* Alternativas A, B, C, D e badges de letra */
  #vexa-quiz-ref-wrap [class*="opcao"],
  #vexa-quiz-ref-wrap [class*="alternativa"],
  #vexa-quiz-ref-wrap [data-opcao],
  #vexa-quiz-ref-wrap button,
  .opcao,
  .alternativa {
    font-family: inherit !important;
    background: rgba(12, 24, 48, 0.78) !important;
    border: 1px solid rgba(56, 189, 248, 0.34) !important;
    color: #e2e8f0 !important;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.04) !important;
  }

  #vexa-quiz-ref-wrap [class*="letra"],
  #vexa-quiz-ref-wrap .badge,
  .letra-opcao {
    background: rgba(14, 165, 233, 0.22) !important;
    border: 1px solid rgba(125, 211, 252, 0.55) !important;
    color: #e0f2fe !important;
    font-weight: 800 !important;
  }
</style>
"""

if "</body>" in html:
    html = html.replace("</body>", estilo + "\n</body>", 1)
else:
    html += estilo

arq.write_text(html, encoding="utf-8")
print("OK! Backup:", bak)
