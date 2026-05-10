import subprocess
import pyautogui
import os
import asyncio
from app.tools.base import BaseTool, ToolResponse
from app.services.event_bus import event_bus

class DesktopControlTool(BaseTool):
    name = "desktop_control"
    description = "Launches applications and simulates keyboard/mouse actions."

    async def execute(self, action: str, target: str = None, text: str = None) -> ToolResponse:
        await event_bus.emit("automation_status", {"action": action, "target": target})
        
        try:
            if action == "launch":
                # Windows specific app launching
                if target.lower() == "chrome":
                    subprocess.Popen(['start', 'chrome'], shell=True)
                elif target.lower() == "vscode":
                    subprocess.Popen(['code'], shell=True)
                else:
                    subprocess.Popen(['start', target], shell=True)
                return ToolResponse(success=True, data=f"Launched {target}")

            elif action == "type":
                pyautogui.write(text, interval=0.1)
                return ToolResponse(success=True, data=f"Typed text: {text}")

            elif action == "screenshot":
                path = "screenshot.png"
                pyautogui.screenshot(path)
                return ToolResponse(success=True, data=f"Screenshot saved to {path}")

            return ToolResponse(success=False, data=None, error="Unknown action")
            
        except Exception as e:
            return ToolResponse(success=False, data=None, error=str(e))
