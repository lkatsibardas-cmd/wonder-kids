#!/usr/bin/env python3
"""Temporary diagnostic: inspect AtlasBasket's public Wonder Kids team page."""
import asyncio
from playwright.async_api import async_playwright

URL = "https://atlasbasket.gr/teams/453"

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(locale="el-GR")
        await page.goto(URL, wait_until="domcontentloaded", timeout=60000)
        await page.wait_for_timeout(9000)
        print("TEAM_PAGE_URL", page.url)
        print("TITLE", await page.title())
        print("BODY_TEXT", (await page.locator("body").inner_text())[:18000])
        print("LINKS", await page.locator("a[href]").evaluate_all("(els) => els.map(a => ({text:(a.innerText||'').trim(),href:a.href})).filter(x => x.text || x.href.includes('/teams/')).slice(0,160)"))
        print("TABLES", await page.locator("table").evaluate_all("(els) => els.map(t => ({text:(t.innerText||'').slice(0,5000),html:t.outerHTML.slice(0,7000)}))"))
        print("BUTTONS", await page.locator("button,[role=tab]").evaluate_all("(els) => els.map(e => ({text:(e.innerText||'').trim(),aria:e.getAttribute('aria-controls'),id:e.id})).slice(0,100)"))
        await browser.close()

if __name__ == "__main__":
    asyncio.run(main())
