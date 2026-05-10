from abc import ABC, abstractmethod
from typing import Any, Dict, Optional
from pydantic import BaseModel, Field

class ToolResponse(BaseModel):
    success: bool
    data: Any
    error: Optional[str] = None
    citation: Optional[str] = None

class BaseTool(ABC):
    name: str
    description: str
    args_schema: Optional[BaseModel] = None

    @abstractmethod
    async def execute(self, **kwargs) -> ToolResponse:
        pass
