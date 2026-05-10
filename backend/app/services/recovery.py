import asyncio
import functools
import logging
from typing import Callable, Any

logger = logging.getLogger("friday.recovery")

def retry_with_backoff(retries: int = 3, backoff_in_seconds: int = 1):
    def decorator(func: Callable):
        @functools.wraps(func)
        async def wrapper(*args, **kwargs):
            x = 0
            while True:
                try:
                    return await func(*args, **kwargs)
                except Exception as e:
                    if x == retries:
                        logger.error(f"Function {func.__name__} failed after {retries} retries: {str(e)}")
                        raise
                    
                    sleep_time = (backoff_in_seconds * 2 ** x)
                    logger.warning(f"Retrying {func.__name__} in {sleep_time}s due to error: {str(e)}")
                    await asyncio.sleep(sleep_time)
                    x += 1
        return wrapper
    return decorator
