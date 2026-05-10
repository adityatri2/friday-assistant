import psutil
import platform
from app.tools.base import BaseTool, ToolResponse

class SystemMonitorTool(BaseTool):
    name = "get_system_diagnostics"
    description = "Retrieves real-time CPU, memory, and disk usage for system monitoring."

    async def execute(self, **kwargs) -> ToolResponse:
        """
        Retrieves system diagnostics. 
        **kwargs added to handle LLM-generated arguments like '__arg1'.
        """
        try:
            stats = {
                "os": platform.system(),
                "cpu_percent": psutil.cpu_percent(interval=1),
                "memory_used_gb": round(psutil.virtual_memory().used / (1024**3), 2),
                "memory_total_gb": round(psutil.virtual_memory().total / (1024**3), 2),
                "disk_usage": f"{psutil.disk_usage('/').percent}%"
            }
            return ToolResponse(success=True, data=stats)
        except Exception as e:
            return ToolResponse(success=False, data=None, error=str(e))
