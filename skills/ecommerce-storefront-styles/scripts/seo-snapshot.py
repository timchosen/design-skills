"""Snapshot SEO facts for a list of paths, to diff before and after a redesign.

Usage:
  BASE=http://localhost:4321 python3 seo-snapshot.py out.json /,/shop,/shop/some-product [cookie=dc_template=calm]
Run once on the old code and once on the new, then:
  python3 seo-snapshot.py --diff before.json after.json
"""
import hashlib, json, os, re, sys, urllib.request

def snap(out, paths, cookie=None):
    base = os.environ.get("BASE", "http://localhost:4321").rstrip("/")
    res = {}
    for p in paths:
        req = urllib.request.Request(base + p, headers={"Cookie": cookie} if cookie else {})
        try:
            html = urllib.request.urlopen(req, timeout=120).read().decode()
        except Exception as e:
            res[p] = {"error": str(e)}
            continue
        g = lambda r: (re.search(r, html, re.S) or [None, None])[1]
        ld = re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
        res[p] = {
            "title": g(r"<title>(.*?)</title>"),
            "description": g(r'<meta name="description" content="(.*?)"'),
            "canonical": g(r'<link rel="canonical" href="(.*?)"'),
            "robots": g(r'<meta name="robots" content="(.*?)"'),
            "jsonld_hash": hashlib.md5("".join(ld).encode()).hexdigest()[:8] if ld else None,
            "jsonld_types": re.findall(r'"@type":\s*"(\w+)"', "".join(ld)),
            "h1_count": len(re.findall(r"<h1\b", html)),
            "internal_links": len(set(re.findall(r'href="(/[^"#]*)"', html))),
        }
    json.dump(res, open(out, "w"), indent=1)
    print(f"wrote {out} ({len(res)} pages)")

def diff(a, b):
    A, B = json.load(open(a)), json.load(open(b))
    print("| Page | Check | Before | After |\n|---|---|---|---|")
    for p in A:
        for k, v in A[p].items():
            w = B.get(p, {}).get(k)
            if v != w:
                print(f"| {p} | {k} | {v} | {w} |")

if __name__ == "__main__":
    if sys.argv[1] == "--diff":
        diff(sys.argv[2], sys.argv[3])
    else:
        cookie = next((a.split("=", 1)[1] for a in sys.argv[4:] if a.startswith("cookie=")), None)
        snap(sys.argv[1], sys.argv[2].split(","), cookie)
