import logging
from typing import Annotated, Sequence, TypedDict, Union
from langchain_openai import ChatOpenAI
from langchain_core.messages import BaseMessage, HumanMessage, SystemMessage, ToolMessage
from langgraph.graph import StateGraph, END
from app.tools.registry import tool_registry
from app.memory.manager import memory_manager
from app.config.settings import settings

logger = logging.getLogger("friday.brain")

class AgentState(TypedDict):
    messages: Annotated[Sequence[BaseMessage], "The conversation history"]
    context: str
    user_id: str

class FridayBrain:
    def __init__(self):
        logger.info(f"Initializing F.R.I.D.A.Y. Brain (OpenRouter: {settings.OPENROUTER_MODEL})")
        
        # Configure OpenRouter with required headers
        self.model = ChatOpenAI(
            model=settings.OPENROUTER_MODEL,
            openai_api_key=settings.OPENROUTER_API_KEY,
            base_url="https://openrouter.ai/api/v1",
            default_headers={
                "HTTP-Referer": settings.HTTP_REFERER,
                "X-Title": settings.APP_TITLE,
            },
            streaming=True,
            temperature=0.7,
            timeout=30,
            max_retries=3
        )
        
        self.tools = tool_registry.get_langchain_tools()
        # Bind tools to the model for native function calling
        self.model_with_tools = self.model.bind_tools(self.tools)
        self._build_graph()

    def _build_graph(self):
        workflow = StateGraph(AgentState)

        async def retrieve_context(state):
            last_message = state['messages'][-1].content
            context = await memory_manager.retrieve_context(last_message, state['user_id'])
            return {"context": context}

        async def call_model(state):
            messages = [
                SystemMessage(content=(
                    f"You are F.R.I.D.A.Y., a highly intelligent AI assistant. {state['context']} "
                    "Respond concisely and confidently. Address the user as Boss. "
                    "Proactively use tools to provide accurate system or web data."
                ))
            ] + state['messages']
            response = await self.model_with_tools.ainvoke(messages)
            return {"messages": [response]}

        async def execute_tools(state):
            last_msg = state['messages'][-1]
            tool_msgs = []
            for tool_call in last_msg.tool_calls:
                result = await tool_registry.execute(tool_call['name'], **tool_call['args'])
                tool_msgs.append(ToolMessage(
                    content=str(result),
                    tool_call_id=tool_call['id']
                ))
            return {"messages": tool_msgs}

        def should_continue(state):
            last_msg = state['messages'][-1]
            if hasattr(last_msg, 'tool_calls') and last_msg.tool_calls:
                return "tools"
            return END

        workflow.add_node("memory", retrieve_context)
        workflow.add_node("reasoner", call_model)
        workflow.add_node("tools", execute_tools)

        workflow.set_entry_point("memory")
        workflow.add_edge("memory", "reasoner")
        workflow.add_conditional_edges("reasoner", should_continue)
        workflow.add_edge("tools", "reasoner")

        self.graph = workflow.compile()

    async def run(self, user_input: str, user_id: str, history: list = []):
        inputs = {
            "messages": history + [HumanMessage(content=user_input)],
            "user_id": user_id
        }
        
        async for event in self.graph.astream_events(inputs, version="v2"):
            kind = event["event"]
            if kind == "on_chat_model_stream":
                content = event["data"]["chunk"].content
                if content:
                    yield content
            elif kind == "on_tool_start":
                yield f"\n[System: Executing {event['name']}...]\n"
            elif kind == "on_tool_end":
                # Optionally yield tool results or just a separator
                pass
