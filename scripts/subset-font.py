"""把标题字体“得意黑”裁成只含网站用到的字，生成 public/fonts/smiley-sans.woff2。

改了网站文字、标题里出现新字以后重新跑一次：
  1. 下载 https://github.com/atelier-anchor/smiley-sans/releases （v2.0.1）解压出 SmileySans-Oblique.ttf
  2. pip install fonttools brotli
  3. python3 scripts/subset-font.py 路径/SmileySans-Oblique.ttf
没跑也不要紧：缺的字会自动用系统黑体显示。
"""
import pathlib
import sys

from fontTools import subset

root = pathlib.Path(__file__).resolve().parent.parent
src = sys.argv[1] if len(sys.argv) > 1 else 'SmileySans-Oblique.ttf'

text = set(chr(c) for c in range(0x20, 0x7F))
text.update('，。、：；！？“”‘’（）《》·—…→↗↓↺×①②③④⑤')
for path in list((root / 'src').rglob('*')) + [root / 'index.html']:
    if path.suffix in {'.svelte', '.js', '.ts', '.html'}:
        text.update(path.read_text(encoding='utf-8'))
text = ''.join(sorted(ch for ch in text if ch.isprintable()))

options = subset.Options()
options.flavor = 'woff2'
options.layout_features = ['*']
options.name_IDs = ['*']
font = subset.load_font(src, options)
sub = subset.Subsetter(options)
sub.populate(text=text)
sub.subset(font)
out = root / 'public' / 'fonts' / 'smiley-sans.woff2'
subset.save_font(font, str(out), options)
print(f'{len(text)} chars -> {out} ({out.stat().st_size // 1024} KB)')
