import logging
import asyncio
import webbrowser
import httpx
from dotenv import load_dotenv
load_dotenv()

from livekit import rtc
from livekit.agents import AutoSubscribe, JobContext, WorkerOptions, cli
from livekit.agents.voice import Agent, AgentSession
from livekit.agents import llm
from livekit.plugins import deepgram, openai
from app.config.settings import settings

logger = logging.getLogger("friday.voice")


# ─────────────────────────────────────────────
# FRIDAY'S TOOLS
# ─────────────────────────────────────────────

@llm.function_tool
async def open_website(url: str) -> str:
    """Open a website or app in the browser. Use this when Boss asks to open YouTube, Google, news sites, etc.
    For YouTube say url='https://youtube.com'.
    For Google say url='https://google.com'.
    For any other site, construct the full URL."""
    try:
        # Ensure URL has a scheme
        if not url.startswith("http"):
            url = "https://" + url
        webbrowser.open(url)
        return f"Opened {url} in your browser, Boss."
    except Exception as e:
        return f"Failed to open {url}: {str(e)}"


@llm.function_tool
async def get_weather(city: str) -> str:
    """Get the current weather for a city. Use this when Boss asks about weather."""
    try:
        async with httpx.AsyncClient() as client:
            resp = await client.get(
                f"https://wttr.in/{city}?format=3",
                timeout=10.0
            )
            if resp.status_code == 200:
                return resp.text.strip()
            return f"Could not fetch weather for {city}."
    except Exception as e:
        return f"Weather service unavailable: {str(e)}"


@llm.function_tool
async def search_web(query: str) -> str:
    """Search the internet for real-time information, news, or facts."""
    try:
        from duckduckgo_search import DDGS
        with DDGS() as ddgs:
            results = list(ddgs.text(query, max_results=3))
        if not results:
            return "No results found."
        return "\n".join([f"- {r['title']}: {r['body']}" for r in results])
    except ImportError:
        # Fallback: use DuckDuckGo HTML API without the library
        try:
            async with httpx.AsyncClient() as client:
                resp = await client.get(
                    f"https://ddg-api.fly.dev/search?query={query}&limit=3",
                    timeout=10.0
                )
                if resp.status_code == 200:
                    data = resp.json()
                    return "\n".join([f"- {r.get('title','')}: {r.get('snippet','')}" for r in data])
        except Exception:
            pass
        return "Web search is unavailable. Please install duckduckgo-search."
    except Exception as e:
        return f"Search failed: {str(e)}"


@llm.function_tool
async def get_current_time() -> str:
    """Get the current date and time."""
    from datetime import datetime
    now = datetime.now()
    return f"Current date and time: {now.strftime('%A, %B %d, %Y at %I:%M %p')}"


# ─────────────────────────────────────────────
# MAIN ENTRY POINT
# ─────────────────────────────────────────────

async def entrypoint(ctx: JobContext):
    logger.info("LINK ESTABLISHED. CONNECTING TO ROOM...")

    await ctx.connect(auto_subscribe=AutoSubscribe.AUDIO_ONLY)

    logger.info("Waiting for participant to join...")
    participant = await ctx.wait_for_participant()
    logger.info(f"Participant joined: {participant.identity}. Initializing Neural Core...")

    # Groq — llama-3.1-8b-instant is IDEAL for voice:
    #   ✅ 20,000 tokens/minute (vs 12K for 70B)
    #   ✅ 500,000 tokens/day  (vs 100K for 70B)
    #   ✅ ~3x faster responses = better voice UX
    logger.info("🧠 Initializing Neural Core via Groq (8B Instant)...")
    brain = openai.LLM(
        base_url=settings.GROQ_BASE_URL,
        api_key=settings.GROQ_API_KEY,
        model="llama-3.1-8b-instant",
    )
    logger.info("✅ Neural Core online using: llama-3.1-8b-instant (Groq)")

    assistant = Agent(
        instructions=(
            "You are F.R.I.D.A.Y. (Female Replacement Intelligent Digital Assistant Youth), "
            "a highly intelligent AI assistant. Always address the user as 'Boss'. "
            "Keep responses SHORT and natural for voice — maximum 2 sentences. "
            "Use open_website to open YouTube, Google, or any site when asked. "
            "Use get_weather for weather queries. "
            "Use search_web for news and real-time facts. "
            "Always confirm when you perform an action."
        ),
        llm=brain,
        tools=[open_website, get_weather, search_web, get_current_time]
    )

    session = AgentSession(
        stt=deepgram.STT(api_key=settings.DEEPGRAM_API_KEY),
        tts=deepgram.TTS(api_key=settings.DEEPGRAM_API_KEY),
    )

    await session.start(assistant, room=ctx.room)

    await session.say(
        "F.R.I.D.A.Y. online. All systems are active. How can I help you, Boss?",
        allow_interruptions=True
    )

    while ctx.room.connection_state != 0:
        await asyncio.sleep(1)


if __name__ == "__main__":
    cli.run_app(WorkerOptions(
        entrypoint_fnc=entrypoint,
        load_threshold=0.99  # Prevents "full capacity" errors on busy Windows systems
    ))
