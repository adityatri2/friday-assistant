from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import Optional

class Settings(BaseSettings):
    # LiveKit Configuration
    LIVEKIT_URL: str
    LIVEKIT_API_KEY: str
    LIVEKIT_API_SECRET: str

    # Groq Configuration (primary LLM — 1000 req/day free)
    GROQ_API_KEY: str
    GROQ_BASE_URL: str = "https://api.groq.com/openai/v1"

    # OpenRouter Configuration (backup)
    OPENROUTER_API_KEY: str
    OPENROUTER_MODEL: str = "poolside/laguna-xs.2:free"
    HTTP_REFERER: str = "https://github.com/antigravity-friday"
    APP_TITLE: str = "F.R.I.D.A.Y. Assistant"

    # Audio Plugins
    DEEPGRAM_API_KEY: str
    ELEVENLABS_API_KEY: str

    # Paths & Environment
    CHROMA_DB_PATH: str = "./chroma_db"
    LOG_LEVEL: str = "INFO"
    
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

settings = Settings()
