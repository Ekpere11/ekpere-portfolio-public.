import json, re, time, urllib.parse, urllib.request, os
UA = {"User-Agent": "PortfolioPhotoFetch/1.0 (https://ekpereabundance.com)"}
os.makedirs("photos", exist_ok=True)
meta = {}
def get(url):
    for a in range(4):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
        except Exception as e:
            print("retry", url, e); time.sleep(3 + a * 4)
    raise SystemExit("failed " + url)
for i, name in enumerate([l.strip() for l in open("files.txt") if l.strip()], 1):
    q = urllib.parse.urlencode({"action": "query", "format": "json", "titles": "File:" + name, "prop": "imageinfo",
        "iiprop": "url|size|extmetadata", "iiurlwidth": "1920"})
    d = json.loads(get("https://commons.wikimedia.org/w/api.php?" + q))
    page = next(iter(d["query"]["pages"].values()))
    if "imageinfo" not in page:
        meta[name] = {"error": "missing"}; print("MISSING", name); continue
    ii = page["imageinfo"][0]; em = ii.get("extmetadata", {})
    clean = lambda k: re.sub("<[^>]+>", "", em.get(k, {}).get("value", "")).strip()
    url = ii.get("thumburl") or ii["url"]
    fn = "photos/p%02d.jpg" % i
    open(fn, "wb").write(get(url))
    meta[name] = {"file": fn, "w": ii["width"], "h": ii["height"], "license": clean("LicenseShortName"),
        "license_url": clean("LicenseUrl"), "artist": clean("Artist"), "credit": clean("Credit"),
        "desc": clean("ImageDescription")[:600], "page": ii.get("descriptionurl")}
    print("OK", fn, meta[name]["license"], "|", meta[name]["artist"][:60])
    time.sleep(1.5)
json.dump(meta, open("photos/meta.json", "w"), indent=1, ensure_ascii=False)
