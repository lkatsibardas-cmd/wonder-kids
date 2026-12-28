#!/usr/bin/env python3
"""Refresh the Division 1 South table from AtlasBasket's public events page."""
import asyncio, json, re
from datetime import datetime, timezone
from urllib.parse import urljoin
from bs4 import BeautifulSoup
from playwright.async_api import async_playwright

EVENTS_URL = "https://atlasbasket.gr/events"
def norm(value):
    return re.sub(r"\s+", " ", value or "").strip().casefold()

def find_standings_url(soup):
    candidates = []
    for a in soup.find_all("a", href=True):
        label = norm(a.get_text(" ", strip=True))
        if "βαθμολογ" not in label and "standings" not in label:
            continue
        node = a
        context = ""
        for depth in range(1, 7):
            node = node.parent
            if not getattr(node, "get_text", None):
                break
            context = norm(node.get_text(" ", strip=True))
            if "division 1" in context or "division1" in context:
                score = 5
                if "south" in context or "νότ" in context:
                    score += 10
                candidates.append((score, urljoin(EVENTS_URL, a["href"])))
                break
    if not candidates:
        # Some Atlas pages label the group only in the link URL.
        for a in soup.find_all("a", href=True):
            href = norm(a["href"])
            label = norm(a.get_text(" ", strip=True))
            if ("division" in href and "1" in href and "south" in href) or ("division 1" in label and "south" in label):
                candidates.append((8, urljoin(EVENTS_URL, a["href"])))
    if not candidates:
        print("ATLAS EVENTS TITLE:", soup.title.get_text(" ", strip=True) if soup.title else "no title")
        print("ATLAS EVENTS TEXT:", soup.get_text(" ", strip=True)[:5000])
        print("ATLAS EVENTS LINKS:", [(a.get_text(" ", strip=True), a.get("href")) for a in soup.find_all("a", href=True)][:100])
        for node in soup.find_all(string=re.compile("βαθμολογ", re.I)):
            parent = node.parent
            
            ancestor = parent
            for depth in range(1, 6):
                ancestor = ancestor.parent
                if not ancestor: break
                print("STANDINGS ANCESTOR", depth, ancestor.name, ancestor.attrs, str(ancestor)[:2200])
        raise RuntimeError("Could not locate the Division 1 standings link on AtlasBasket events page.")
    candidates.sort(reverse=True)
    return candidates[0][1]

def number(text):
    raw = re.sub(r"[^0-9-]", "", text or "")
    return int(raw) if raw not in ("", "-") else None

def extract_table(page_html, page_url):
    soup = BeautifulSoup(page_html, "html.parser")
    for table in soup.find_all("table"):
        if "wonder kids" not in norm(table.get_text(" ", strip=True)):
            continue
        trs = table.find_all("tr")
        if len(trs) < 3:
            continue
        parsed = []
        for tr in trs:
            cells = tr.find_all(["td", "th"], recursive=False)
            if not cells:
                continue
            texts = [c.get_text(" ", strip=True) for c in cells]
            parsed.append((cells, texts))
        if len(parsed) < 3:
            continue
        header_text = " ".join(norm(x) for _, row in parsed[:2] for x in row)
        # Expected eight numeric columns: points, games, wins, losses, points for/against, difference, forfeits.
        if not any(k in header_text for k in ("βαθμο", "points")):
            continue
        rows = []
        for cells, texts in parsed:
            if all(c.name == "th" for c in cells):
                continue
            team_index = next((i for i, t in enumerate(texts) if t and not re.fullmatch(r"\d+", t.strip())), None)
            if team_index is None:
                continue
            team = re.sub(r"\s+", " ", texts[team_index]).strip()
            team = re.sub(r"^\d+\s*", "", team).strip()
            if not team or any(x in norm(team) for x in ("ομάδα", "team")):
                continue
            # Locate the eight table statistics from the end of the row, ignoring logo and rank cells.
            nums = [number(t) for t in texts[team_index + 1:]]
            nums = [n for n in nums if n is not None]
            if len(nums) < 8:
                # The position may be after the team in some table layouts; collect all numeric cells.
                nums = [number(t) for t in texts if number(t) is not None]
            if len(nums) < 8:
                continue
            stats = nums[-8:]
            img = next((c.find("img") for c in cells if c.find("img")), None)
            logo = urljoin(page_url, img.get("src") or img.get("data-src")) if img else ""
            rows.append({
                "position": number(texts[0]) or len(rows) + 1,
                "team": team,
                "logo": logo,
                "points": stats[0],
                "games": stats[1],
                "wins": stats[2],
                "losses": stats[3],
                "for": stats[4],
                "against": stats[5],
                "diff": stats[6],
                "forfeits": stats[7],
            })
        if len(rows) >= 8:
            return rows
    raise RuntimeError("Could not parse a Division 1 South standings table from the linked AtlasBasket page.")

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(locale="el-GR")
        await page.goto(EVENTS_URL, wait_until="domcontentloaded", timeout=60000)
        await page.wait_for_timeout(7000)
        division1_rankings = page.locator('[id="rankings-Division 1"]')
        if await division1_rankings.count() == 0:
            raise RuntimeError("Could not find the Division 1 standings tab on AtlasBasket events page.")
        await division1_rankings.click(force=True)
        await page.wait_for_timeout(4000)
        standings_html = await page.content()
        rows = extract_table(standings_html, EVENTS_URL)
        await browser.close()
    result = {
        "competition": "Division 1 South",
        "source": EVENTS_URL,
        "standingsUrl": EVENTS_URL,
        "lastUpdated": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "rows": rows,
    }
    with open("data/standings.json", "w", encoding="utf-8") as f:
        json.dump(result, f, ensure_ascii=False, indent=2)
    print(f"Updated {len(rows)} standings rows from AtlasBasket Division 1")

if __name__ == "__main__":
    asyncio.run(main())
