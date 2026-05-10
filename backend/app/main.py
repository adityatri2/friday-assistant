import logging
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from livekit.api import AccessToken, VideoGrants
from app.config.settings import settings

# Initialize Logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("friday.api")

app = FastAPI(
    title="F.R.I.D.A.Y. Interface API",
    description="Backend gateway for real-time voice orchestration",
    version="1.0.0"
)

# Production-ready CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/token")
async def get_token(
    room: str = Query(..., description="The room name to join"),
    identity: str = Query(..., description="Unique participant identity")
):
    try:
        # EXACT signature from source: with_grants(grants: VideoGrants) - positional, no keyword
        grants = VideoGrants(room_join=True, room=room)
        
        token = AccessToken(
            settings.LIVEKIT_API_KEY, 
            settings.LIVEKIT_API_SECRET
        ) \
        .with_identity(identity) \
        .with_name(identity) \
        .with_grants(grants)  # positional argument only
        
        return {"token": token.to_jwt()}
    except Exception as e:
        logger.error(f"Token generation failed: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error during token issuance")

@app.get("/health")
async def health_check():
    return {"status": "online", "assistant": "F.R.I.D.A.Y."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
