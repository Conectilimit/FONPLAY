from pathlib import Path
import re, shutil

arq = Path.home() / "meu-projeto/quiz/quiz.html"
bak = arq.with_suffix(".html.bak_seed_cal")
shutil.copy2(arq, bak)
html = arq.read_text(encoding="utf-8", errors="ignore")

# Remove CSS hardcoded de transform que conflita com applyAll()
html = re.sub(
    r'<style\b[^>]*\bid=["\']vexa-calibrador-css["\'][^>]*>.*?</style>\s*',
    "\n",
    html,
    flags=re.S | re.I,
)

# Remove seed anterior se existir
html = re.sub(
    r'<script\b[^>]*\bid=["\']vexa-cal-seed-js["\'][^>]*>.*?</script>\s*',
    "\n",
    html,
    flags=re.S | re.I,
)

seed_script = """<script id="vexa-cal-seed-js">
(function () {
  try {
    const key = 'vexa_cal_state_v2';
    const params = new URLSearchParams(window.location.search);
    const forceSeed = params.get('cal_seed') === '1';
    const existing = localStorage.getItem(key);

    if (forceSeed || !existing || existing.trim() === '' || existing.trim() === '{}') {
      const seed = {
        hud:      { x: -187, y: 184, scale: 1.00 },
        cam:      { x: -1,   y: -87, scale: 0.85 },
        timer:    { x: 1,    y: 13,  scale: 0.85 },
        tag:      { x: -42,  y: 23,  scale: 0.95 },
        tema:     { x: 6,    y: 18,  scale: 1.00 },
        pergunta: { x: -3,   y: 5,   scale: 0.95 },
        premio:   { x: 1,    y: 25,  scale: 0.85 }
      };
      localStorage.setItem(key, JSON.stringify(seed));
      if (forceSeed) {
        params.delete('cal_seed');
        const nextQuery = params.toString();
        const nextUrl = window.location.pathname + (nextQuery ? '?' + nextQuery : '') + window.location.hash;
        window.history.replaceState({}, '', nextUrl);
      }
    }
  } catch (e) {}
})();
</script>"""

alvo = "const k = 'vexa_cal_state_v2';"
idx = html.find(alvo)
if idx != -1:
    try_idx = html.rfind("try {", 0, idx)
    insert_at = try_idx if try_idx != -1 else idx
    html = html[:insert_at] + seed_script + "\n" + html[insert_at:]
elif "</body>" in html:
    html = html.replace("</body>", seed_script + "\n</body>", 1)
else:
    html += "\n" + seed_script

arq.write_text(html, encoding="utf-8")
print("OK! Backup:", bak)
