from pathlib import Path
import re, shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
bak = arq.with_suffix(".html.bak_cal_gc")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

html = re.sub(
    r'<style\b[^>]*\bid=["\']vexa-calibrador-css["\'][^>]*>.*?</style>\s*',
    "\n",
    html,
    flags=re.S | re.I,
)

bloco_cal = """
<style id="vexa-calibrador-css">
  /* Gerado pelo calibrador VEXA */
  #vexa-quiz-ref-wrap { transform-origin: top center !important; transform: translate(-187px, 184px) scale(1.00) !important; }
  #vexa-nova-cam { transform-origin: top center !important; transform: translate(calc(-50% + -1px), -87px) scale(0.85) !important; }
  #vexa-contador-quiz, #timer-txt { transform-origin: top center !important; transform: translate(calc(-50% + 1px), 13px) scale(0.85) !important; }
  .vexa-ref-tag { transform-origin: top center !important; transform: translate(-42px, 23px) scale(0.95) !important; }
  #vexa-ref-cat, .vexa-ref-cat, #cat-txt, .categoria { transform-origin: top center !important; transform: translate(6px, 18px) scale(1.00) !important; }
  #vexa-ref-pergunta, .vexa-ref-pergunta, #perg-txt, .pergunta { transform-origin: top center !important; transform: translate(-3px, 5px) scale(0.95) !important; }
  #vexa-premio-hud { transform-origin: top center !important; transform: translate(1px, 25px) scale(0.85) !important; }
</style>
"""

if "</body>" in html:
    html = html.replace("</body>", bloco_cal + "\n</body>", 1)
else:
    html += bloco_cal

arq.write_text(html, encoding="utf-8")
print("OK! Backup:", bak)
