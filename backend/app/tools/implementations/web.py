from duckduckgo_search import DDGS
from app.tools.base import BaseTool, ToolResponse

class WebSearchTool(BaseTool):
    name = "web_search"
    description = "Searches the internet for current events or specific information."

    async def execute(self, query: str) -> ToolResponse:
        try:
            with DDGS() as ddgs:
                results = [r for r in ddgs.text(query, max_results=3)]
                return ToolResponse(success=True, data=results)
        except Exception as e:
            return ToolResponse(success=False, data=None, error=str(e))
