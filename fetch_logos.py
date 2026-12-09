import json, urllib.parse, urllib.request, os, time
UA = {"User-Agent": "PortfolioPhotoFetch/1.0 (https://ekpereabundance.com)"}
os.makedirs("logos", exist_ok=True)
def get(url):
    for a in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
        except Exception as e: print("retry", url, e); time.sleep(3)
    return None
fav = {"fluxx": "fluxx.io", "smartsimple": "smartsimple.com", "blackbaud": "blackbaud.com", "submittable": "submittable.com",
       "activityinfo": "activityinfo.org", "dhis2": "dhis2.org", "msproject": "microsoft.com/en-us/microsoft-365/project", "dynamics": "dynamics.microsoft.com"}
for k, d in fav.items():
    b = get("https://www.google.com/s2/favicons?domain=" + d + "&sz=256")
    if b: open(f"logos/fav-{k}.png", "wb").write(b); print("fav", k, len(b))
search = {"blackbaud": "Blackbaud logo", "dhis2": "DHIS2 logo", "msproject": "Microsoft Project 2019 logo", "dynamics": "Microsoft Dynamics 365 logo",
          "submittable": "Submittable logo", "fluxx": "Fluxx logo", "smartsimple": "SmartSimple logo", "activityinfo": "ActivityInfo logo"}
meta = {}
for k, q in search.items():
    p = urllib.parse.urlencode({"action": "query", "format": "json", "generator": "search", "gsrsearch": q + " filetype:bitmap|drawing",
        "gsrnamespace": "6", "gsrlimit": "3", "prop": "imageinfo", "iiprop": "url|extmetadata", "iiurlwidth": "400"})
    r = get("https://commons.wikimedia.org/w/api.php?" + p)
    if not r: continue
    pages = json.loads(r).get("query", {}).get("pages", {})
    for n, pg in enumerate(sorted(pages.values(), key=lambda x: x.get("index", 9))):
        ii = pg["imageinfo"][0]; u = ii.get("thumburl") or ii["url"]
        b = get(u)
        if b:
            fn = f"logos/wm-{k}-{n}.png"; open(fn, "wb").write(b)
            meta[fn] = {"title": pg["title"], "license": ii.get("extmetadata", {}).get("LicenseShortName", {}).get("value", "")}
            print("wm", fn, pg["title"])
        time.sleep(1)
json.dump(meta, open("logos/meta.json", "w"), indent=1)
