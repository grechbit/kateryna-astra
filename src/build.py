#!/usr/bin/env python3
"""Собирает статические страницы на 4 языках (uk в корне, ru/de/en в папках):
главная, the-massage (кейс), prices, process, about.  Запуск: python3 src/build.py"""
import html, json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from i18n import T, TG, WA, MAIL, SITE, CASE_URL
DEMO_URL = "https://grechbit-quarter-flowers-demo.vercel.app"

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGS = ["uk", "ru", "de", "en"]
V = "8"
e = html.escape
NAV = ["the-massage", "prices", "process", "about"]

def pre(l): return "" if l == "uk" else f"/{l}"
def url(l, slug=""): return (pre(l) + "/" + slug) if slug else (pre(l) or "/")

def words(txt):
    return " ".join(f'<span class="w"><span style="--i:{i}">{e(w)}</span></span>' for i, w in enumerate(txt.split()))

def cnt(txt):
    return re.sub(r"(\d[\d ]*\d|\d)", lambda m: f'<span class="cnt" data-n="{m.group(1).replace(" ", "")}">{m.group(1)}</span>', e(txt))

MONO = ('<svg class="mono" viewBox="0 0 48 32" aria-hidden="true">'
        '<path d="M3 3v26M3 18 15 3M8 13l9 16" />'
        '<path d="M22 29 31 3l9 26" />'
        '<path class="mw" d="M24 21c2-4 4-4 6 0s4 4 6 0 3-3 4-1" /></svg>')

def voicebars():
    hs = [6,10,16,9,20,13,24,11,18,8,22,14,9,17,12,7,15,10,6,12]
    return '<span class="vb" aria-hidden="true">' + "".join(f'<i style="--h:{h}px;--d:{i*0.07:.2f}s"></i>' for i, h in enumerate(hs)) + '</span>'

def wave(top, bot):
    return f'<div class="wv" aria-hidden="true"><canvas class="fx" data-wave data-top="{top}" data-bot="{bot}"></canvas></div>\n'

def img(src, alt, w, h, lazy=True):
    return f'<img src="{src}" alt="{e(alt)}" width="{w}" height="{h}"{" loading=\"lazy\"" if lazy else " fetchpriority=\"high\""} decoding="async">'

def head(l, t, title, desc, slug):
    alts = "".join(f'<link rel="alternate" hreflang="{x}" href="{SITE}{url(x, slug)}">' for x in LANGS)
    ld = ""
    if not slug:
        ld = '<script type="application/ld+json">' + json.dumps({
            "@context": "https://schema.org", "@type": "ProfessionalService", "name": "Kateryna Astra",
            "url": SITE + url(l), "image": f"{SITE}/og-{l}.png", "description": desc,
            "priceRange": t["pr_base_price"], "sameAs": [TG]}, ensure_ascii=False) + "</script>"
    return f"""<!DOCTYPE html>
<html lang="{t['htmllang']}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{SITE}{url(l, slug)}">
{alts}<link rel="alternate" hreflang="x-default" href="{SITE}{url('uk', slug)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#1d2025">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kateryna Astra">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{SITE}{url(l, slug)}">
<meta property="og:image" content="{SITE}/og-{l}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="{t['ogloc']}">
<meta name="twitter:card" content="summary_large_image">
{ld}
<link rel="preload" href="/assets/fonts/onest-cyrillic-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/fonts.css">
<link rel="stylesheet" href="/assets/site.css?v={V}">
<script src="/assets/site.js?v={V}" defer></script>
<script src="/assets/signal.js?v={V}" defer></script>
</head>
"""

def header(l, t, slug):
    links = "".join(f'<a href="{url(l, s)}"{" aria-current=\"page\"" if s == slug else ""}>{e(n)}</a>' for s, n in zip(NAV, t["nav"]))
    lng = "".join(f'<a href="{url(x, slug)}" hreflang="{x}" lang="{x}"{" aria-current=\"true\"" if x == l else ""}>{T[x]["langname"]}</a>' for x in LANGS)
    return f"""<header class="top">
<div class="wrap top-in">
<a class="logo" href="{url(l)}">{MONO}<span>Kateryna Astra</span></a>
<input type="checkbox" id="mn" class="mn-t" aria-hidden="true" tabindex="-1">
<label for="mn" class="mn-b">{e(t['menu'])}</label>
<div class="mn">
<nav class="nav" aria-label="Menu">{links}</nav>
<nav class="lng" aria-label="Language">{lng}</nav>
</div>
<a class="btn btn-s" href="{TG}" target="_blank" rel="noopener">{e(t['cta'])}</a>
</div>
</header>
"""

def footer(l, t):
    links = " · ".join(f'<a href="{url(l, s)}">{e(n)}</a>' for s, n in zip(NAV, t["nav"]))
    return f"""<footer class="foot">
<div class="wrap foot-in">
<span>© 2026 Kateryna Astra · {e(t['foot'])}</span>
<span class="f-nav">{links}</span>
<span><a href="/impressum">Impressum</a> · <a href="/datenschutz">Datenschutz</a></span>
</div>
</footer>
<div class="bar" id="bar" aria-hidden="true">
<a href="{TG}" target="_blank" rel="noopener" tabindex="-1">{e(t['bar_tg'])}</a>
<a href="{WA}" target="_blank" rel="noopener" tabindex="-1">{e(t['bar_wa'])}</a>
</div>
"""

def quote_block(t):
    tr = f'<p class="q-tr">{e(t["quote_tr"])}</p>' if t.get("quote_tr") else ""
    return f"""<figure class="q">
<blockquote lang="uk">«{e(t['quote'])}»</blockquote>{tr}
<figcaption><b>{e(t['quote_by'])}</b><span>{e(t['quote_role'])}</span></figcaption>
</figure>"""

def contact(l, t):
    return f"""<section class="contact dark" id="contact">
<div class="wrap ct">
<div class="ct-l">
<h2>{e(t['ct_h'])}</h2>
<p class="status">{e(t['ct_status'])}</p>
<p class="ct-p">{e(t['ct_p'])}</p>
<a class="voice" href="{TG}" target="_blank" rel="noopener" data-node="edge"><span class="v-play" aria-hidden="true"></span>{voicebars()}<span class="v-t">{e(t['cta'])}</span></a>
<dl class="direct">
<div><dt>{e(t['c_tg'])}</dt><dd><a href="{TG}" target="_blank" rel="noopener">@kkraiva</a></dd></div>
<div><dt>{e(t['c_wa'])}</dt><dd><a href="{WA}" target="_blank" rel="noopener">+49 176 75906606</a></dd></div>
<div><dt>{e(t['c_mail'])}</dt><dd><a href="mailto:{MAIL}">{MAIL}</a> <button type="button" class="copy" data-copy="{MAIL}" data-done="{e(t['c_copied'])}">{e(t['c_copy'])}</button></dd></div>
</dl>
</div>
<form class="form" id="lead" novalidate data-msg="{e(t['f_msg'])}" data-copied="{e(t['f_copied'])}" data-err="{e(t['f_err'])}" data-tg="{TG}" data-wa="{WA}">
<label for="f-name">{e(t['f_name'])}</label>
<input id="f-name" name="name" autocomplete="name">
<label for="f-biz">{e(t['f_biz'])}</label>
<textarea id="f-biz" name="biz" rows="4"></textarea>
<p class="f-msg" id="f-msg" role="status" aria-live="polite">{e(t['f_hint'])}</p>
<div class="f-act">
<button type="button" class="btn btn-l" data-send="tg">{e(t['f_send'])}</button>
<button type="button" class="lnk" data-send="wa">{e(t['f_wa'])}</button>
</div>
</form>
</div>
</section>
"""

def page(l, t, slug, title, desc, cls, main):
    return head(l, t, title, desc, slug) + f"""<body class="{cls}">
<a class="skip" href="#main">↓</a>
{header(l, t, slug)}
<main id="main">
<svg class="sig" id="sig" aria-hidden="true"><path class="sig-track"/><path class="sig-line"/><circle class="sig-head" r="5"/></svg>
{main}</main>
{footer(l, t)}
</body>
</html>
"""

def subhead(t, key):
    h, sub = t[key]
    return f"""<section class="hero hero-s dark">
<canvas class="fx" id="noise" data-calm aria-hidden="true"></canvas>
<div class="wrap hero-in">
<h1 class="split">{words(h)}</h1>
<p class="lead">{e(sub)}</p>
</div>
</section>
"""

# ---------- блоки ----------
def sec_inc(t):
    inc = "".join(f'<li class="rv"><h3>{e(a)}</h3><p>{e(b)}</p></li>' for a, b in t["inc"])
    return f"""<section class="inc">
<div class="wrap inc-in">
<div class="inc-h"><span class="node" data-node aria-hidden="true"></span><h2>{e(t['inc_h'])}</h2><p>{e(t['inc_p'])}</p></div>
<ul class="inc-l">{inc}</ul>
</div>
</section>
"""

def sec_prices(t):
    first = "".join(f"<li>{e(x)}</li>" for x in t["pr_first"])
    return f"""<section class="prices" id="prices">
<div class="wrap">
<span class="node" data-node aria-hidden="true"></span>
<h2 class="rv">{e(t['pr_h'])}</h2>
<svg class="fork" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><path d="M500 0 C500 60 250 50 250 120"/><path d="M500 0 C500 60 750 50 750 120"/></svg>
<div class="pr">
<div class="pr-a tilt"><h3>{e(t['pr_base_t'])}</h3><p class="price">{cnt(t['pr_base_price'])}</p><p class="mute">{e(t['pr_base_p'])}</p></div>
<div class="pr-b tilt"><h3>{e(t['pr_first_t'])}</h3><p class="price">{cnt(t['pr_first_price'])}</p><ul class="ticks">{first}</ul></div>
</div>
<p class="honest rv">{e(t['pr_note'])}</p>
</div>
</section>
"""

def sec_process(t):
    steps = "".join(f'<li class="station rv"><span class="node" data-node></span><h3>{e(a)}</h3><p>{e(b)}</p></li>' for a, b in t["steps"])
    return f"""<section class="process">
<div class="wrap">
<ol class="stations">{steps}</ol>
</div>
</section>
"""

def sec_faq(t):
    faq = "".join(f'<details><summary>{e(q)}</summary><p>{e(a)}</p></details>' for q, a in t["faq"])
    return f"""<section class="faq" id="faq">
<div class="wrap fq">
<div><span class="node" data-node aria-hidden="true"></span><h2 class="rv">{e(t['fq_h'])}</h2></div>
<div class="fq-l rv">{faq}</div>
</div>
</section>
"""

def sec_about(t):
    abf = "".join(f"<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>" for a, b in t["ab_facts"])
    abp = "".join(f"<p>{e(x)}</p>" for x in t["ab_p"])
    return f"""<section class="about">
<div class="wrap ab">
<div><span class="node" data-node aria-hidden="true"></span><h2 class="rv">{e(t['ab_h'])}</h2></div>
<div class="ab-t rv">{abp}<dl class="ab-f">{abf}</dl></div>
</div>
</section>
"""

def sec_story(l, t):
    st = t["story"]
    caps = "".join(f'<div class="cap-i" data-i="{i}"><h3>{e(a)}</h3>{f"<p>{e(b)}</p>" if b else ""}</div>' for i, (a, b) in enumerate(st[:4]))
    return f"""<section class="story dark" id="work">
<div class="story-pin">
<div class="wrap story-in">
<div class="story-txt">
<p class="kick">{e(t['w_lbl'])} · THE MASSAGE, {e(t['w_h'].split(', ')[-1])}</p>
<h2>{e(t['sig_h'])}</h2>
<div class="caps">{caps}</div>
<div class="story-q">{quote_block(t)}
<div class="acts"><a class="btn btn-inv" href="{CASE_URL}" target="_blank" rel="noopener">{e(t['w_open'])}</a><a class="btn btn-ginv" href="{url(l, 'the-massage')}">{e(t['w_more'])}</a></div></div>
</div>
<div class="stage" aria-hidden="true">
<div class="noise-chips"><span>Instagram</span><span>Telegram</span><span>Bookon</span><span>Direct</span><span>Viber</span></div>
<div class="layer l-desk shot">{img('/assets/cases/massage-desk.webp', t['alt_desk'], 1600, 1000)}</div>
<div class="layer l-ph1">{img('/assets/cases/phone-home.webp', t['alt_phone'], 360, 700)}</div>
<div class="layer l-ph2">{img('/assets/cases/phone-reviews.webp', t['alt_rev'], 360, 700)}</div>
<div class="layer l-rate"><b>5.0</b><span>Google Maps</span></div>
</div>
</div>
</div>
<span class="node node-mid" data-node aria-hidden="true"></span>
</section>
"""

def sec_teaser(l, t):
    slugs = ["prices", "process", "about"]
    cls = ["tz-a", "tz-b", "tz-c"]
    items = "".join(f"""<a class="tz {c} rv" href="{url(l, s)}"><span class="tz-k">{e(k)}</span><span class="tz-big">{cnt(big)}</span><span class="tz-p">{e(p)}</span><span class="tz-go">{e(go)}<svg viewBox="0 0 40 10" aria-hidden="true"><path d="M0 5c5-6 10 6 15 0s10 6 15 0 7-4 10 0"/></svg></span></a>"""
                    for (k, big, p, go), s, c in zip(t["tz"], slugs, cls))
    return f"""<section class="teaser">
<div class="wrap">
<span class="node" data-node aria-hidden="true"></span>
<h2 class="rv">{e(t['tz_h'])}</h2>
<div class="tz-grid">{items}</div>
</div>
</section>
"""

# ---------- страницы ----------
def home(l):
    t = T[l]
    main = f"""<section class="hero dark" id="top">
<canvas class="fx" id="noise" aria-hidden="true"></canvas>
<div class="wrap hero-in">
<h1 class="split">{words(t['h1'])}</h1>
<p class="lead">{e(t['sub'])}</p>
<div class="acts">
<a class="btn btn-l" href="{TG}" target="_blank" rel="noopener">{e(t['cta'])}</a>
<a class="btn btn-g" href="#work">{e(t['cta2'])}</a>
</div>
</div>
</section>
{sec_story(l, t)}{wave('#1d2025', '#ffffff')}{sec_teaser(l, t)}{wave('#ffffff', '#1d2025')}{contact(l, t)}"""
    return page(l, t, "", t["title"], t["desc"], "home", main)

def p_prices(l):
    t = T[l]
    main = subhead(t, "pg_prices") + wave('#1d2025', '#ffffff') + sec_inc(t) + sec_prices(t) + wave('#ffffff', '#1d2025') + contact(l, t)
    return page(l, t, "prices", f"{t['pg_prices'][0]} · Kateryna Astra", t["pg_prices"][1] + " " + t["pr_base_price"] + ".", "sub", main)

def p_process(l):
    t = T[l]
    main = subhead(t, "pg_process") + wave('#1d2025', '#f3f4f6') + sec_process(t) + wave('#f3f4f6', '#ffffff') + sec_faq(t) + wave('#ffffff', '#1d2025') + contact(l, t)
    return page(l, t, "process", f"{t['pg_process'][0]} · Kateryna Astra", t["pg_process"][1], "sub", main)

def p_about(l):
    t = T[l]
    main = subhead(t, "pg_about") + wave('#1d2025', '#ffffff') + sec_about(t) + wave('#ffffff', '#1d2025') + contact(l, t)
    return page(l, t, "about", f"{t['pg_about'][0]} · Kateryna Astra", t["pg_about"][1], "sub", main)

def p_case(l):
    t = T[l]
    st = "".join(f"<li>{e(x)}</li>" for x in t["cs_st"])
    main = f"""<section class="hero hero-s dark">
<canvas class="fx" id="noise" data-calm aria-hidden="true"></canvas>
<div class="wrap hero-in">
<p class="kick">{e(t['cs_lbl'])}</p>
<h1 class="split">{words(t['cs_h'])}</h1>
<p class="lead">{e(t['cs_c'])}</p>
<div class="acts"><a class="btn btn-l" href="{CASE_URL}" target="_blank" rel="noopener">{e(t['w_open'])}</a></div>
</div>
</section>
{wave('#1d2025', '#ffffff')}<section class="cs-img">
<div class="wrap"><span class="node" data-node aria-hidden="true"></span><div class="shot f-wide rv">{img('/assets/cases/massage-desk.webp', t['alt_desk'], 1600, 1000, lazy=False)}</div></div>
</section>
<section class="cs-txt">
<div class="wrap cs-cols">
<div class="rv"><span class="node" data-node aria-hidden="true"></span><h2>{e(t['cs_task_h'])}</h2><p>{e(t['cs_task'])}</p></div>
<div class="rv"><h2>{e(t['cs_sol_h'])}</h2><p>{e(t['cs_sol'])}</p></div>
<div class="rv"><h2>{e(t['cs_res_h'])}</h2><p>{e(t['cs_res'])}</p></div>
</div>
</section>
{wave('#ffffff', '#1d2025')}<section class="cs-gal dark">
<div class="wrap gal">
<div class="g-ph rv">{img('/assets/cases/phone-home.webp', t['alt_phone'], 360, 700)}{img('/assets/cases/phone-reviews.webp', t['alt_rev'], 360, 700)}</div>
<div class="g-q rv"><span class="node" data-node aria-hidden="true"></span>{quote_block(t)}</div>
<div class="g-ab rv">{img('/assets/cases/massage-about.webp', t['alt_about'], 1600, 1000)}</div>
</div>
</section>
{wave('#1d2025', '#ffffff')}<section class="cs-st">
<div class="wrap">
<span class="node" data-node aria-hidden="true"></span>
<h2 class="rv">{e(t['cs_st_h'])}</h2>
<ul class="tags rv">{st}</ul>
</div>
</section>
{wave('#ffffff', '#1d2025')}<section class="cs-cn dark">
<div class="wrap cn">
<div class="cn-t rv"><span class="node" data-node aria-hidden="true"></span><p class="kick">{e(t['cn_lbl'])}</p><h2>{e(t['cn_h'])}</h2><p>{e(t['cn_p'])}</p><div class="acts"><a class="btn btn-inv" href="{DEMO_URL}" target="_blank" rel="noopener">{e(t['cn_open'])}</a></div></div>
<div class="cn-i rv"><div class="shot">{img('/assets/cases/quarter-desk.webp', t['alt_qd'], 1600, 1000)}</div><div class="cn-ph">{img('/assets/cases/quarter-phone.webp', t['alt_qp'], 360, 700)}</div></div>
</div>
</section>
{wave('#1d2025', '#ffffff')}{contact(l, t)}"""
    return page(l, t, "the-massage", t["cs_title"], t["cs_c"], "case", main)

def write(rel, s):
    p = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f:
        f.write(s)

for l in LANGS:
    d = "" if l == "uk" else f"{l}/"
    write(f"{d}index.html", home(l))
    write(f"{d}the-massage.html", p_case(l))
    write(f"{d}prices.html", p_prices(l))
    write(f"{d}process.html", p_process(l))
    write(f"{d}about.html", p_about(l))
print("ok")
