#!/usr/bin/env python3
"""Build a rolling, source-linked public news digest from publisher RSS feeds.

Publisher descriptions remain publisher metadata; this script does not present
copied RSS text as an N.U-authored editorial teaser.
"""
import datetime as dt
import email.utils
import html
import json
import os
import re
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

FEEDS = [
    ("BBC News", "https://feeds.bbci.co.uk/news/world/rss.xml"),
    ("The Guardian", "https://www.theguardian.com/world/rss"),
    ("NPR", "https://feeds.npr.org/1004/rss.xml"),
    ("DW", "https://rss.dw.com/rdf/rss-en-all"),
    ("Al Jazeera", "https://www.aljazeera.com/xml/rss/all.xml"),
]
NOW = dt.datetime.now(dt.timezone.utc)
CUTOFF = NOW - dt.timedelta(days=15)
OUTPUT = Path("data/news.json")


def clean(value):
    value = html.unescape(re.sub(r"<[^>]+>", " ", value or ""))
    return re.sub(r"\\s+", " ", value).strip()


def date_of(value):
    """Return a real publisher timestamp; never make an undated item look new."""
    if not value:
        return None
    try:
        parsed = email.utils.parsedate_to_datetime(value)
        if parsed.tzinfo is None:
            return parsed.replace(tzinfo=dt.timezone.utc)
        return parsed.astimezone(dt.timezone.utc)
    except (TypeError, ValueError, OverflowError):
        return None


def build():
    previous_payload = {}
    if OUTPUT.exists():
        try:
            previous_payload = json.loads(OUTPUT.read_text(encoding="utf-8"))
        except (OSError, UnicodeError, json.JSONDecodeError):
            previous_payload = {}

    if os.environ.get("NU_NEWS_FORCE") != "1":
        previous = previous_payload.get("generated_at")
        try:
            last_generated = dt.datetime.fromisoformat(previous.replace("Z", "+00:00")) if previous else None
            if last_generated and NOW - last_generated < dt.timedelta(days=15):
                print("15-day digest is not due yet; retaining the current published digest.")
                return
        except (AttributeError, TypeError, ValueError):
            pass

    items = []
    feed_status = []
    for source, url in FEEDS:
        try:
            request = urllib.request.Request(
                url, headers={"User-Agent": "NU-Library-NewsDigest/1.1"}
            )
            with urllib.request.urlopen(request, timeout=25) as response:
                root = ET.fromstring(response.read())

            accepted = 0
            for node in root.findall(".//item"):
                title = clean(node.findtext("title"))
                link = (node.findtext("link") or "").strip()
                description = clean(node.findtext("description"))
                published = date_of(node.findtext("pubDate"))

                if (
                    not title
                    or not link.startswith("https://")
                    or published is None
                    or published < CUTOFF
                ):
                    continue

                excluded = {
                    "this", "that", "with", "from", "after", "about", "into",
                    "over", "says", "said", "what", "when", "where", "will",
                    "have", "been", "more", "than", "their", "they", "your",
                    "news",
                }
                keywords = [
                    word
                    for word in re.findall(r"[A-Za-z][A-Za-z-]{3,}", title)
                    if word.lower() not in excluded
                ][:5]
                summary = (
                    description[:220].rsplit(" ", 1)[0].rstrip(" ,;:")
                    if description
                    else ""
                )
                items.append(
                    {
                        "title": title,
                        "url": link,
                        "summary": summary,
                        "summary_origin": "publisher_rss",
                        "summary_is_editorial": False,
                        "keywords": keywords,
                        "source": source,
                        "published_at": published.isoformat(),
                    }
                )
                accepted += 1

            feed_status.append(
                {"name": source, "feed": url, "status": "success", "items": accepted}
            )
        except Exception as exc:
            print("Feed error", source, str(exc))
            feed_status.append(
                {
                    "name": source,
                    "feed": url,
                    "status": "failed",
                    "error": str(exc)[:300],
                }
            )

    successful = sum(entry["status"] == "success" for entry in feed_status)
    if successful == 0:
        raise RuntimeError(
            "All configured RSS feeds failed; preserving the last known-good digest."
        )

    seen_urls = set()
    seen_titles = set()
    unique = []
    for item in sorted(items, key=lambda entry: entry["published_at"], reverse=True):
        normalized_url = item["url"].split("#", 1)[0].rstrip("/")
        normalized_title = re.sub(
            r"[^a-z0-9]+", " ", item["title"].lower()
        ).strip()
        if normalized_url in seen_urls or normalized_title in seen_titles:
            continue
        seen_urls.add(normalized_url)
        seen_titles.add(normalized_title)
        unique.append(item)

    unique = unique[:120]
    payload = {
        "schema_version": "1.1.0",
        "generated_at": NOW.isoformat(),
        "window_days": 15,
        "items": unique,
        "sources": [{"name": name, "feed": url} for name, url in FEEDS],
        "feed_status": feed_status,
        "successful_feed_count": successful,
        "failed_feed_count": len(feed_status) - successful,
    }

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    temporary = OUTPUT.with_suffix(".json.tmp")
    temporary.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\\n",
        encoding="utf-8",
    )
    temporary.replace(OUTPUT)
    print("Wrote", len(unique), "news items from", successful, "successful feeds")


if __name__ == "__main__":
    build()
