import logging
import json
import time
from datetime import datetime
from typing import Any, Dict

class StructuredJSONFormatter(logging.Formatter):
    def format(self, record: logging.LogRecord) -> str:
        log_entry = {
            "timestamp": datetime.fromtimestamp(record.created).isoformat(),
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
            "module": record.module,
            "thread": record.threadName
        }
        
        # Capture custom attributes (e.g. tool_name, user_id)
        if hasattr(record, "custom_fields"):
            log_entry.update(record.custom_fields)
            
        if record.exc_info:
            log_entry["exception"] = self.formatException(record.exc_info)
            
        return json.dumps(log_entry)

def setup_production_logging():
    logger = logging.getLogger("friday")
    handler = logging.StreamHandler()
    handler.setFormatter(StructuredJSONFormatter())
    logger.addHandler(handler)
    logger.setLevel(logging.INFO)
    return logger

# Global instance
friday_logger = setup_production_logging()
