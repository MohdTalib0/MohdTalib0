"""Refresh the "Writing" list in README.md from the site's RSS feed.

Run by .github/workflows/readme.yml. Standard library only. If the feed
can't be fetched, the README is left as it is.
"""
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
from pathlib import Path

FEED = "https://mohdtalib.com/rss.xml"
README = Path(__file__).resolve().parent.parent / "README.md"
LIMIT = 5
EMPTY = (
    "Research notes and reports will be listed here once they're published on "
    "[mohdtalib.com/writing](https://mohdtalib.com/writing/)."
)


def entries():
    req = urllib.request.Request(FEED, headers={"User-Agent": "readme-updater"})
    with urllib.request.urlopen(req, timeout=20) as r:
        root = ET.fromstring(r.read())
    for item in list(root.iter("item"))[:LIMIT]:
        title = (item.findtext("title") or "").strip().replace("]", "\\]")
        link = (item.findtext("link") or "").strip()
        date = item.findtext("pubDate")
        day = parsedate_to_datetime(date).strftime("%b %Y") if date else ""
        yield f"- [{title}]({link})" + (f" · {day}" if day else "")


def main():
    try:
        lines = list(entries())
    except Exception as e:  # network or parse error: keep README unchanged
        print(f"feed unavailable: {e}", file=sys.stderr)
        return
    body = "\n".join(lines) if lines else EMPTY
    text = README.read_text()
    new = re.sub(
        r"(<!-- writing starts -->\n).*?(\n<!-- writing ends -->)",
        lambda m: m.group(1) + body + m.group(2),
        text,
        flags=re.S,
    )
    if new != text:
        README.write_text(new)
        print("README updated")


if __name__ == "__main__":
    main()
