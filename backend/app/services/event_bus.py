import asyncio
import logging
from typing import Callable, Dict, List, Any
from datetime import datetime

logger = logging.getLogger("friday.events")

class EventBus:
    def __init__(self):
        self._subscribers: List[Callable] = []
        self._history: List[Dict[str, Any]] = []

    def subscribe(self, callback: Callable):
        self._subscribers.append(callback)

    async def emit(self, event_type: str, data: Any):
        event = {
            "type": event_type,
            "data": data,
            "timestamp": datetime.now().isoformat()
        }
        self._history.append(event)
        
        # Trim history
        if len(self._history) > 100:
            self._history.pop(0)

        # Notify all subscribers asynchronously
        tasks = [callback(event) for callback in self._subscribers]
        if tasks:
            await asyncio.gather(*tasks)
        
        logger.debug(f"Event Emitted: {event_type}")

# Global Event Bus
event_bus = EventBus()
