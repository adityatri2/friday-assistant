import logging
from livekit.plugins import deepgram
from app.config.settings import settings

logger = logging.getLogger("friday.stt")

def get_stt_engine():
    """
    Configures the Deepgram engine for production performance.
    - model='nova-2-general': Fastest and most accurate for conversational AI.
    - interim_results=True: Allows the UI to show words AS you speak them.
    - smart_format=True: Handles punctuation and casing natively.
    """
    if not settings.DEEPGRAM_API_KEY:
        raise ValueError("DEEPGRAM_API_KEY is missing")

    return deepgram.STT(
        api_key=settings.DEEPGRAM_API_KEY,
        model="nova-2-general",
        interim_results=True,
        smart_format=True,
        endpointing=300 # 300ms of silence triggers 'final' transcript
    )
