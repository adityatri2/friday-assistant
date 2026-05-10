import asyncio
from app.agents.friday_agent import FridayBrain
from app.config.settings import settings
import logging

# Configure basic logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("verify_brain")

async def test_brain():
    print("\n--- F.R.I.D.A.Y. BRAIN VERIFICATION ---")
    print(f"Provider: OpenRouter")
    print(f"Model: {settings.OPENROUTER_MODEL}")
    
    brain = FridayBrain()
    
    # Test case 1: General Reasoning
    print("\n[TEST 1] General Reasoning...")
    user_input = "Hello Friday, confirm system status."
    print(f"User: {user_input}")
    
    print("FRIDAY: ", end="", flush=True)
    async for chunk in brain.run(user_input, user_id="test_tony"):
        print(chunk, end="", flush=True)
    print()

    # Test case 2: Tool Calling Request
    print("\n[TEST 2] Tool Calling Capability...")
    user_input = "Friday, check my current system diagnostics."
    print(f"User: {user_input}")
    
    print("FRIDAY: ", end="", flush=True)
    async for chunk in brain.run(user_input, user_id="test_tony"):
        print(chunk, end="", flush=True)
    print()

    print("\n--- VERIFICATION COMPLETE ---")

if __name__ == "__main__":
    asyncio.run(test_brain())
