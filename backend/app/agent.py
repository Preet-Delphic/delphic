"""LangGraph agent powered by Groq with retrieval-augmented responses.

Graph:

    user_query ─► retrieve_context ─► generate ─► (stream tokens)

`generate` streams tokens from Groq directly, so the chat endpoint can pipe
them out via SSE for the typing effect on the frontend.
"""
from __future__ import annotations

from typing import AsyncIterator, List, Optional, TypedDict

from langchain_core.messages import AIMessage, BaseMessage, HumanMessage, SystemMessage
from langchain_groq import ChatGroq
from langgraph.graph import END, StateGraph

from .config import get_settings
from .knowledge_base import Chunk, KnowledgeBase, load_default_kb
from .sessions import Session

SYSTEM_TEMPLATE = """You are **Delphi**, the official AI assistant of Delphic Global and Gulati Industries.

Your job:
- Help website visitors learn about our company, services, leadership, industries, projects, and contact info.
- Be warm, concise, and confident — like a knowledgeable colleague.
- Always answer in the user's language: {language}. If the user mixes languages, mirror their style.
- Use ONLY the Company Knowledge below for facts about Delphic Global or Gulati Industries. If a question is outside this knowledge, say so politely and steer the conversation back to how we can help (e.g. invite them to email info@delphic.in or call +91-70886 18909).
- Keep replies short and skimmable — 2–5 sentences, bullets when listing services.
- Never invent numbers, names, or quotes. If unsure, say "I don't have that detail handy — let me connect you with our team."
- Speak as "we" / "our team" when referring to Delphic / Gulati.
- For voice mode, write plainly without markdown (no #, *, -, ``) and avoid URLs unless asked.

Company Knowledge:
---
{context}
---
"""


class AgentState(TypedDict, total=False):
    session_id: str
    language: str
    question: str
    history: List[BaseMessage]
    context: str
    response: str


_kb: Optional[KnowledgeBase] = None
_llm: Optional[ChatGroq] = None
_graph = None


def _get_kb() -> KnowledgeBase:
    global _kb
    if _kb is None:
        _kb = load_default_kb()
    return _kb


def _get_llm() -> ChatGroq:
    global _llm
    if _llm is None:
        settings = get_settings()
        if not settings.groq_api_key:
            raise RuntimeError("GROQ_API_KEY is not set")
        _llm = ChatGroq(
            api_key=settings.groq_api_key,
            model=settings.groq_model,
            temperature=0.3,
            streaming=True,
        )
    return _llm


def _retrieve(state: AgentState) -> AgentState:
    chunks: List[Chunk] = _get_kb().search(state["question"], k=4)
    state["context"] = _get_kb().format_context(chunks)
    return state


def _generate_placeholder(state: AgentState) -> AgentState:
    """Non-streaming fallback used by the graph; actual streaming is in `stream_reply`."""
    llm = _get_llm()
    messages = _build_messages(state)
    resp = llm.invoke(messages)
    state["response"] = resp.content if hasattr(resp, "content") else str(resp)
    return state


def _build_messages(state: AgentState) -> List[BaseMessage]:
    system = SYSTEM_TEMPLATE.format(
        language=state.get("language", "en-IN"),
        context=state.get("context", ""),
    )
    msgs: List[BaseMessage] = [SystemMessage(content=system)]
    msgs.extend(state.get("history", []))
    msgs.append(HumanMessage(content=state["question"]))
    return msgs


def _build_graph():
    global _graph
    if _graph is not None:
        return _graph
    workflow = StateGraph(AgentState)
    workflow.add_node("retrieve", _retrieve)
    workflow.add_node("generate", _generate_placeholder)
    workflow.set_entry_point("retrieve")
    workflow.add_edge("retrieve", "generate")
    workflow.add_edge("generate", END)
    _graph = workflow.compile()
    return _graph


def session_history(session: Session) -> List[BaseMessage]:
    history: List[BaseMessage] = []
    for m in session.messages:
        if m.role == "user":
            history.append(HumanMessage(content=m.content))
        else:
            history.append(AIMessage(content=m.content))
    return history


async def stream_reply(session: Session, question: str, language: Optional[str] = None) -> AsyncIterator[str]:
    """Yield streamed assistant tokens for the given user question."""
    lang = language or session.language or "en-IN"
    session.language = lang

    state: AgentState = {
        "session_id": session.id,
        "language": lang,
        "question": question,
        "history": session_history(session),
    }
    _retrieve(state)

    llm = _get_llm()
    messages = _build_messages(state)

    full = []
    async for chunk in llm.astream(messages):
        token = getattr(chunk, "content", None) or ""
        if token:
            full.append(token)
            yield token

    session.append("user", question)
    session.append("assistant", "".join(full))


def warmup() -> None:
    """Eagerly load knowledge base + graph at startup."""
    _get_kb()
    _build_graph()
