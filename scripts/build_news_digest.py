#!/usr/bin/env python3
"""Build a rolling, source-linked public news digest from publisher RSS feeds."""
import datetime as dt, email.utils, html, json, re, urllib.request, xml.etree.ElementTree as ET
from pathlib import Path
FEEDS = [
 ("BBC News","https://feeds.bbci.co.uk/news/world/rss.xml"),
 ("The Guardian","https://www.theguardian.com/world/rss"),
 ("NPR","https://feeds.npr.org/1004/rss.xml"),
 ("DW","https://rss.dw.com/rdf/rss-en-all"),
 ("Al Jazeera","https://www.aljazeera.com/xml/rss/all.xml"),
 ("Google News · World","https://news.google.com/rss?hl=en-US&gl=US&ceid=US:en"),
]
NOW=dt.datetime.now(dt.timezone.utc); CUTOFF=NOW-dt.timedelta(days=15)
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
   items.append({"title":title,"url":link,"summary":desc[:420],"source":source,"published_at":pub.isoformat()})
 except Exception as exc: print("Feed error",source,str(exc))
seen=set(); unique=[]
for item in sorted(items,key=lambda x:x["published_at"],reverse=True):
 key=re.sub(r"[^a-z0-9]+"," ",item["title"].lower()).strip()
 if key in seen:continue
 seen.add(key);unique.append(item)
unique=unique[:120]
payload={"schema_version":"1.0.0","generated_at":NOW.isoformat(),"window_days":15,"items":unique,"sources":[{"name":n,"feed":u} for n,u in FEEDS]}
Path("data/news.json").write_text(json.dumps(payload,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
print("Wrote",len(unique),"news items from",len(FEEDS),"feeds")
