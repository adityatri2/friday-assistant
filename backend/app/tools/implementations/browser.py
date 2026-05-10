from playwright.async_api import async_playwright
from app.tools.base import BaseTool, ToolResponse
from app.services.event_bus import event_bus

class BrowserTool(BaseTool):
    name = "browser_automation"
    description = "Navigates websites, extracts text, and performs web-based tasks."

    async def execute(self, action: str, url: str = None, selector: str = None) -> ToolResponse:
        await event_bus.emit("browser_action", {"action": action, "url": url})
        
        async with async_playwright() as p:
            browser = await p.chromium.launch(headless=True)
            page = await browser.new_page()
            
            try:
                if action == "navigate":
                    await page.goto(url)
                    # Extract main content text
                    content = await page.evaluate("() => document.body.innerText.substring(0, 2000)")
                    await browser.close()
                    return ToolResponse(success=True, data=content)
                
                elif action == "search":
                    search_url = f"https://www.google.com/search?q={url}"
                    await page.goto(search_url)
                    results = await page.evaluate("() => Array.from(document.querySelectorAll('h3')).map(el => el.innerText)")
                    await browser.close()
                    return ToolResponse(success=True, data=results)

                return ToolResponse(success=False, data=None, error="Invalid action")
            except Exception as e:
                await browser.close()
                return ToolResponse(success=False, data=None, error=str(e))
