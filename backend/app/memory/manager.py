import chromadb
from openai import OpenAI
from app.config.settings import settings
import logging
import uuid
import time

logger = logging.getLogger("friday.memory")

class OpenRouterEmbeddingFunction:
    """Modern wrapper for OpenRouter/OpenAI v1 embeddings."""
    def __init__(self, api_key: str, model_name: str):
        self.client = OpenAI(api_key=api_key, base_url="https://openrouter.ai/api/v1")
        self.model_name = model_name

    def __call__(self, input: list[str]) -> list[list[float]]:
        # This uses the modern v1 embeddings.create syntax
        response = self.client.embeddings.create(input=input, model=self.model_name)
        return [data.embedding for data in response.data]

class MemoryManager:
    def __init__(self):
        # Use our custom v1-compatible embedding function
        self.embedding_fn = OpenRouterEmbeddingFunction(
            api_key=settings.OPENROUTER_API_KEY,
            model_name="text-embedding-3-small"
        )
        
        # Correctly pass Chroma settings to avoid shadowing our app settings
        self.client = chromadb.PersistentClient(
            path=settings.CHROMA_DB_PATH,
            settings=chromadb.config.Settings(anonymized_telemetry=False)
        )
        
        self.collection = self.client.get_or_create_collection(
            name="friday_episodic_memory",
            embedding_function=self.embedding_fn,
            metadata={"hnsw:space": "cosine"}
        )

    async def add_memory(self, content: str, user_id: str, tags: list = []):
        """Stores a new memory with metadata for contextual filtering."""
        memory_id = str(uuid.uuid4())
        self.collection.add(
            documents=[content],
            metadatas=[{
                "user_id": user_id,
                "timestamp": time.time(),
                "type": "episodic"
            }],
            ids=[memory_id]
        )
        logger.info(f"Memory stored: {memory_id}")

    async def retrieve_context(self, query: str, user_id: str, limit: int = 5) -> str:
        """Performs semantic search and returns a formatted context string."""
        # Manually embed the query to bypass any internal ChromaDB logic bugs
        query_embeddings = self.embedding_fn([query])
        
        results = self.collection.query(
            query_embeddings=query_embeddings, 
            where={"user_id": {"$eq": user_id}},
            n_results=limit
        )
        
        if not results['documents'] or not results['documents'][0]:
            return ""
        
        # Format for the LLM prompt
        context = "\n".join([f"- {doc}" for doc in results['documents'][0]])
        return f"\nRelevant past conversations/context:\n{context}\n"

# Global instance for dependency injection
memory_manager = MemoryManager()
