from pathlib import Path
import re, shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
if not arq.exists():
    raise SystemExit(f"Arquivo nao encontrado: {arq}")

bak = arq.with_suffix(".html.bak_roxo_sem_caixa")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

for bid in [
    "vexa-tema-caixa-pergunta-css",
    "vexa-tema-quiz-alternativas-css",
    "vexa-tema-roxo-sem-caixa-css",
]:
    html = re.sub(
        rf'<style\b[^>]*\bid=["\']{re.escape(bid)}["\'][^>]*>.*?</style>\s*',
        "\n",
        html,
        flags=re.S | re.I,
    )

estilo = """
<style id="vexa-tema-roxo-sem-caixa-css">
  /* Remove caixa/moldura da pergunta: texto direto no HUD, sem tocar em posicao/escala/z-index */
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
    text-shadow: 0 2px 14px rgba(0, 0, 0, 0.92), 0 0 18px rgba(168, 85, 247, 0.25) !important;
    font-weight: 700 !important;
  }

  /* Container geral do HUD em vidro roxo-escuro unificado com o MP4 */
  #vexa-quiz-ref-wrap {
    background: linear-gradient(165deg, rgba(24, 11, 48, 0.78), rgba(9, 13, 30, 0.84)) !important;
    border-color: rgba(192, 132, 252, 0.42) !important;
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(244, 114, 182, 0.16) !important;
    backdrop-filter: blur(10px) !important;
    -webkit-backdrop-filter: blur(10px) !important;
  }

  /* Chips superiores (VEXA QUIZ, categoria, premio) */
  #vexa-ref-cat,
  .vexa-ref-cat,
  .categoria,
  .vexa-ref-tag,
  #vexa-premio-hud {
    background: rgba(34, 13, 66, 0.78) !important;
    border-color: rgba(232, 121, 249, 0.42) !important;
    color: #f5d0fe !important;
  }

  /* Timer alinhado ao neon ciano/roxo */
  #vexa-contador-quiz,
  #timer-txt {
    background: linear-gradient(180deg, rgba(28, 12, 58, 0.92), rgba(10, 18, 42, 0.95)) !important;
    border-color: rgba(56, 189, 248, 0.72) !important;
    box-shadow: 0 0 22px rgba(168, 85, 247, 0.35), 0 0 14px rgba(34, 211, 238, 0.3) !important;
    color: #f0f9ff !important;
  }

  /* Alternativas A, B, C, D e letras */
  #vexa-quiz-ref-wrap [class*="opcao"],
  #vexa-quiz-ref-wrap [class*="alternativa"],
  #vexa-quiz-ref-wrap [data-opcao],
  #vexa-quiz-ref-wrap button,
  .opcao,
  .alternativa {
    background: rgba(20, 11, 42, 0.76) !important;
    border-color: rgba(168, 85, 247, 0.38) !important;
    color: #f3e8ff !important;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.05) !important;
  }

  #vexa-quiz-ref-wrap [class*="letra"],
  #vexa-quiz-ref-wrap .badge,
  .letra-opcao {
    background: rgba(217, 70, 239, 0.22) !important;
    border-color: rgba(34, 211, 238, 0.55) !important;
    color: #fae8ff !important;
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
