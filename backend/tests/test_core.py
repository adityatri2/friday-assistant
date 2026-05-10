import pytest
import asyncio
from app.tools.registry import tool_registry
from app.memory.manager import memory_manager

@pytest.mark.asyncio
async def test_tool_discovery():
    """Verify that all core tools are registered and identifiable."""
    tools = tool_registry.get_langchain_tools()
    tool_names = [t.name for t in tools]
    assert "web_search" in tool_names
    assert "desktop_control" in tool_names
    assert "browser_automation" in tool_names

@pytest.mark.asyncio
async def test_memory_persistence():
    """Test the vector storage and retrieval loop."""
    test_user = "test_tony"
    test_content = "The password for the server is Mark42"
    
    await memory_manager.add_memory(test_content, test_user, tags=["test"])
    
    # Wait for ChromaDB indexing
    await asyncio.sleep(1)
    
    context = await memory_manager.retrieve_context("What is the server password?", test_user)
    assert "Mark42" in context

@pytest.mark.asyncio
async def test_system_tool_execution():
    """Validate that the system monitor tool returns valid JSON data."""
    result = await tool_registry.execute("get_system_diagnostics")
    assert "cpu_usage" in result
    assert "ram_usage" in result
