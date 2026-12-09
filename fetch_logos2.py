import re, urllib.request, urllib.parse, os
UA = {"User-Agent": "Mozilla/5.0 (PortfolioPhotoFetch; https://ekpereabundance.com)"}
os.makedirs("logos2", exist_ok=True)
def get(u):
    try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read()
    except Exception as e: print("fail", u, e); return None
for name, site in {"smartsimple": "https://www.smartsimple.com/", "fluxx": "https://www.fluxx.io/", "submittable": "https://www.submittable.com/"}.items():
    h = get(site)
    if not h: continue
    h = h.decode("utf-8", "ignore")
    cands = re.findall(r'<link[^>]+rel="[^"]*(?:apple-touch-icon|icon)[^"]*"[^>]*href="([^"]+)"', h) + re.findall(r'<link[^>]+href="([^"]+)"[^>]*rel="[^"]*(?:apple-touch-icon|icon)', h)
    cands += re.findall(r'<img[^>]+src="([^"]*logo[^"]*\.(?:svg|png))"', h, re.I)
    seen = set()
    for i, c in enumerate(cands[:8]):
        u = urllib.parse.urljoin(site, c)
        if u in seen: continue
        seen.add(u); b = get(u)
        if b:
            ext = os.path.splitext(urllib.parse.urlparse(u).path)[1] or ".bin"
            open(f"logos2/{name}-{i}{ext}", "wb").write(b); print(name, i, u, len(b))
