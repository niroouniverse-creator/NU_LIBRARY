#!/usr/bin/env python3
"""Build a rolling, source-linked public news digest from publisher RSS feeds."""
import datetime as dt, email.utils, html, json, os, re, urllib.request, xml.etree.ElementTree as ET
from pathlib import Path
FEEDS = [
 ("BBC News","https://feeds.bbci.co.uk/news/world/rss.xml"),
 ("The Guardian","https://www.theguardian.com/world/rss"),
 ("NPR","https://feeds.npr.org/1004/rss.xml"),
 ("DW","https://rss.dw.com/rdf/rss-en-all"),
 ("Al Jazeera","https://www.aljazeera.com/xml/rss/all.xml"),
]
NOW=dt.datetime.now(dt.timezone.utc); CUTOFF=NOW-dt.timedelta(days=15)
OUTPUT=Path("data/news.json")
if OUTPUT.exists() and os.environ.get("NU_NEWS_FORCE")!="1":
 try:
  previous=json.loads(OUTPUT.read_text(encoding="utf-8")).get("generated_at")
  last=dt.datetime.fromisoformat(previous.replace("Z","+00:00")) if previous else None
  if last and NOW-last<dt.timedelta(days=15):
   print("15-day digest is not due yet; retaining the current published digest.")
   raise SystemExit(0)
 except (ValueError, TypeError, json.JSONDecodeError):
  pass
def clean(s):
 s=html.unescape(re.sub(r"<[^>]+>"," ",s or ""))
 return re.sub(r"\\s+"," ",s).strip()
def date_of(s):
 if not s:return NOW
 try:
  d=email.utils.parsedate_to_datetime(s)
  return d.replace(tzinfo=dt.timezone.utc) if d.tzinfo is None else d.astimezone(dt.timezone.utc)
 except Exception:return NOW
items=[]
for source,url in FEEDS:
 try:
  req=urllib.request.Request(url,headers={"User-Agent":"NU-Library-NewsDigest/1.0"})
  with urllib.request.urlopen(req,timeout=25) as response: root=ET.fromstring(response.read())
  for node in root.findall(".//item"):
   title=clean(node.findtext("title")); link=(node.findtext("link") or "").strip()
   desc=clean(node.findtext("description")); pub=date_of(node.findtext("pubDate"))
   if not title or not link or not link.startswith("https://") or pub<CUTOFF: continue
   keywords=[w for w in re.findall(r"[A-Za-z][A-Za-z-]{3,}",title) if w.lower() not in {"this","that","with","from","after","about","into","over","says","said","what","when","where","will","have","been","more","than","their","they","your","news"}][:5]
   summary=desc[:220].rsplit(" ",1)[0].rstrip(" ,;:") if desc else ""
   items.append({"title":title,"url":link,"summary":summary,"keywords":keywords,"source":source,"published_at":pub.isoformat()})
 except Exception as exc: print("Feed error",source,str(exc))
seen=set(); unique=[]
for item in sorted(items,key=lambda x:x["published_at"],reverse=True):
 key=re.sub(r"[^a-z0-9]+"," ",item["title"].lower()).strip()
 if key in seen:continue
 seen.add(key);unique.append(item)
unique=unique[:120]
payload={"schema_version":"1.0.0","generated_at":NOW.isoformat(),"window_days":15,"items":unique,"sources":[{"name":n,"feed":u} for n,u in FEEDS]}
OUTPUT.write_text(json.dumps(payload,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
print("Wrote",len(unique),"news items from",len(FEEDS),"feeds")
