from pathlib import Path
import re, shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
if not arq.exists():
    raise SystemExit(f"Arquivo nao encontrado: {arq}")

bak = arq.with_suffix(".html.bak_azul_quadrado")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

for bid in [
    "vexa-tema-caixa-pergunta-css",
    "vexa-tema-quiz-alternativas-css",
    "vexa-tema-roxo-sem-caixa-css",
    "vexa-tema-referencia-css",
    "vexa-tema-azul-quadrado-css",
]:
    html = re.sub(
        rf'<style\b[^>]*\bid=["\']{re.escape(bid)}["\'][^>]*>.*?</style>\s*',
        "\n",
        html,
        flags=re.S | re.I,
    )

estilo = """
<style id="vexa-tema-azul-quadrado-css">
  /* Azul escuro do fundo inferior + cantos quadrados, sem borda neon acesa */
  #vexa-quiz-ref-wrap {
    background: linear-gradient(180deg, rgba(13, 24, 46, 0.88), rgba(7, 13, 27, 0.94)) !important;
    border: none !important;
    outline: none !important;
    border-radius: 0 !important;
    box-shadow: 0 10px 24px rgba(2, 6, 16, 0.65) !important;
    backdrop-filter: blur(8px) !important;
    -webkit-backdrop-filter: blur(8px) !important;
    color: #e6eef8 !important;
  }

  /* Pergunta limpa sem caixa nem borda */
  #vexa-ref-pergunta,
  .vexa-ref-pergunta,
  #perg-txt,
  .pergunta {
    background: transparent !important;
    border: none !important;
    outline: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
    color: #f1f5f9 !important;
  }

  /* Chips superiores e premio no mesmo azul-aco fechado */
  .vexa-ref-tag,
  #vexa-ref-cat,
  .vexa-ref-cat,
  #cat-txt,
  .categoria,
  #vexa-premio-hud {
    background: rgba(12, 24, 48, 0.86) !important;
    border: none !important;
    outline: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    color: #cbd5e1 !important;
  }

  /* Timer sem glow forte, alinhado ao azul fechado */
  #vexa-contador-quiz,
  #timer-txt {
    background: rgba(10, 20, 40, 0.92) !important;
    border: none !important;
    outline: none !important;
    border-radius: 0 !important;
    box-shadow: 0 4px 14px rgba(2, 6, 16, 0.55) !important;
    color: #e2e8f0 !important;
  }

  /* Alternativas A, B, C, D quadradas e sem borda acesa */
  #vexa-quiz-ref-wrap [class*="opcao"],
  #vexa-quiz-ref-wrap [class*="alternativa"],
  #vexa-quiz-ref-wrap [data-opcao],
  #vexa-quiz-ref-wrap button,
  .opcao,
  .alternativa {
    background: rgba(14, 27, 52, 0.84) !important;
    border: none !important;
    outline: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    color: #dbeafe !important;
  }

  #vexa-quiz-ref-wrap [class*="letra"],
  #vexa-quiz-ref-wrap .badge,
  .letra-opcao {
    background: rgba(23, 44, 82, 0.92) !important;
    border: none !important;
    outline: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    color: #e2e8f0 !important;
  }

  /* Chip HUD/CAM quadrado no mesmo tom */
  html #vexa-hud-cam-chip,
  body #vexa-hud-cam-chip,
  button#vexa-hud-cam-chip {
    background: rgba(11, 22, 43, 0.94) !important;
    border: none !important;
    outline: none !important;
    border-radius: 0 !important;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.6) !important;
    color: #dbeafe !important;
  }
</style>
"""

if "</body>" in html:
    html = html.replace("</body>", estilo + "\n</body>", 1)
else:
    html += estilo

arq.write_text(html, encoding="utf-8")
print("OK! Backup:", bak)
