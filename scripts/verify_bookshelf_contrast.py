#!/usr/bin/env python3
"""Check that fallback cover text overrides the theme and remains readable."""
from pathlib import Path
import re

css = (Path(__file__).resolve().parents[1] / '_site/assets/css/main.css').read_text()

def declarations(selector):
    match = re.search(re.escape(selector) + r'\{([^{}]*)\}', css)
    if not match:
        raise SystemExit(f'Missing compiled rule: {selector}')
    return dict(re.findall(r'([\w-]+):\s*([^;]+)', match.group(1)))

def rgb(value):
    match = re.fullmatch(r'#([0-9a-fA-F]{6})', value.strip())
    if not match:
        raise SystemExit(f'Expected a six-digit color, got {value}')
    digits = match.group(1)
    return [int(digits[i:i + 2], 16) / 255 for i in (0, 2, 4)]

def luminance(color):
    channels = [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in color]
    return sum(a * b for a, b in zip(channels, (0.2126, 0.7152, 0.0722)))

def contrast(foreground, background, opacity):
    blended = [opacity * fg + (1 - opacity) * bg for fg, bg in zip(foreground, background)]
    light, dark = sorted((luminance(blended), luminance(background)), reverse=True)
    return (light + 0.05) / (dark + 0.05)

cover = declarations('.library-cover-fallback')
text = rgb(declarations('.library-cover-fallback>span')['color'])
backgrounds = [rgb(c) for c in re.findall(r'#[0-9a-fA-F]{6}', cover['background'])]
if len(backgrounds) != 2:
    raise SystemExit('Expected two fallback gradient colors')
for selector in ('.library-cover-series', '.library-cover-fallback-title', '.library-cover-fallback-author'):
    opacity = float(declarations(selector).get('opacity', '1'))
    ratio = min(contrast(text, bg, opacity) for bg in backgrounds)
    if ratio < 4.5:
        raise SystemExit(f'{selector}: insufficient fallback contrast ({ratio:.2f}:1)')
    print(f'PASS: {selector} fallback contrast >= {ratio:.2f}:1 in both themes')
