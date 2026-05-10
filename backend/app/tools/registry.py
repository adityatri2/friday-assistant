from typing import Dict, List
from app.tools.base import BaseTool
from app.tools.implementations.system import SystemMonitorTool
from app.tools.implementations.web import WebSearchTool
from app.tools.implementations.desktop import DesktopControlTool
from app.tools.implementations.browser import BrowserTool
from langchain_core.tools import Tool

class ToolRegistry:
    def __init__(self):
        self._tools: Dict[str, BaseTool] = {
            "get_system_diagnostics": SystemMonitorTool(),
            "web_search": WebSearchTool(),
            "desktop_control": DesktopControlTool(),
            "browser_automation": BrowserTool()
        }

    def get_langchain_tools(self) -> List[Tool]:
        """Converts internal tools to LangChain compatible format."""
        return [
            Tool(
                name=tool.name,
                func=None, # LangGraph handles async execution
                description=tool.description
            )
            for tool in self._tools.values()
        ]

    async def execute(self, tool_name: str, **kwargs):
        """Executes the tool by name with provided arguments."""
        if tool_name not in self._tools:
            return f"Error: Tool '{tool_name}' not found."
        
        response = await self._tools[tool_name].execute(**kwargs)
        if not response.success:
            return f"Error executing tool: {response.error}"
        return response.data

# Global instance
tool_registry = ToolRegistry()
