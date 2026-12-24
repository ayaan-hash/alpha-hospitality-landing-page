"""Licensed photos from Wikimedia Commons, with credits. Waits when the site asks clients to slow down.

python3 tools/commons.py find "IMAX projector" "Zendaya"     search, prints title | size | licence | author
python3 tools/commons.py get <project> key "File title.jpg" [key2 "File 2.jpg" ...]
    saves <project>/photos/raw/<key>.jpg and records the credit in <project>/photos/credits.json
"""
import json, os, re, subprocess, sys, time, urllib.parse
UA, root = 'photo-check/1.0', os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INFO = dict(prop='imageinfo', iiprop='url|size|extmetadata', iiurlwidth=1280, iiextmetadatafilter='LicenseShortName|Artist|LicenseUrl|ImageDescription')
def api(**q):
    for _ in range(8):
        r = subprocess.run(['curl', '-sS', '-m', '20', '-D', '-', '-A', UA, 'https://commons.wikimedia.org/w/api.php', '--data', urllib.parse.urlencode({**q, 'format': 'json'})], capture_output=True, text=True).stdout
        try: return json.loads(r[r.index('\n{') + 1:])
        except ValueError: m = re.search(r'retry-after: (\d+)', r, re.I); time.sleep(int(m[1]) + 2 if m else 6)
    sys.exit('Commons is still limiting requests. Wait a few minutes.')
def pages(d):
    for p in d.get('query', {}).get('pages', {}).values():
        if 'imageinfo' not in p: print('missing:', p['title']); continue
        i = p['imageinfo'][0]; m = i.get('extmetadata', {}); f = lambda k: re.sub('<[^>]+>', '', m.get(k, {}).get('value', '')).strip()
        yield p['title'][5:], dict(size=[i['width'], i['height']], licence=f('LicenseShortName'), licence_url=f('LicenseUrl'), author=f('Artist')[:80], about=f('ImageDescription')[:110].replace('\n', ' '), url=i.get('thumburl') or i['url'], page=i['descriptionurl'])
if sys.argv[1] == 'find':
    for s in sys.argv[2:]:
        print('==', s)
        for t, p in pages(api(action='query', generator='search', gsrsearch=s + ' filetype:bitmap filew:>900', gsrnamespace=6, gsrlimit=15, **INFO)): print(f"{t} | {p['size']} | {p['licence']} | {p['author']} | {p['about']}")
        time.sleep(3)
else:
    d = os.path.join(root, sys.argv[2], 'photos'); os.makedirs(d + '/raw', exist_ok=True); c = d + '/credits.json'; C = json.load(open(c)) if os.path.exists(c) else {}
    want = dict(zip(sys.argv[4::2], sys.argv[3::2]))
    for t, p in pages(api(action='query', titles='|'.join('File:' + t for t in want), **INFO)):
        k = want[t]; f = f'{d}/raw/{k}.jpg'
        u = p.pop('url')
        for _ in range(4):
            code = subprocess.run(['curl', '-sS', '-m', '30', '-A', UA, '-o', f, '-w', '%{http_code}', u], capture_output=True, text=True).stdout
            if code == '200': break
            time.sleep(6)
        print(code, k)
        if code == '200': C[k] = dict(file=t, **p); json.dump(C, open(c, 'w'), indent=1, ensure_ascii=False)
        elif os.path.exists(f): os.remove(f)
        time.sleep(1.5)
