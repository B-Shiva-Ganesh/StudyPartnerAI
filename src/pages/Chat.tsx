import { useState, useRef, useEffect } from "react";
import toast from "react-hot-toast";
import AppLayout from "../layouts/AppLayout";
import MaterialPicker from "../components/common/MaterialPicker";
import EmptyState from "../components/common/EmptyState";
import MessageBubble from "../components/chat/MessageBubble";
import { sendChatMessage, listResources, saveResource } from "../services/api";
import { useMaterialsStore } from "../store/materialsStore";
import { useMaterialSelection } from "../hooks/useMaterialSelection";
import { DIFFICULTY_LEVELS } from "../constants";
import { getErrorMessage } from "../utils/errors";
import type { ChatMessage, ChatCitation } from "../types";

interface DisplayMessage extends ChatMessage {
  citations?: ChatCitation[];
}

export default function Chat() {
  const materials = useMaterialsStore((state) => state.materials);
  const { selectedIds: activeMaterialIds, toggle: toggleMaterial } = useMaterialSelection();

  const [messages, setMessages] = useState<DisplayMessage[]>([]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [difficulty, setDifficulty] = useState<(typeof DIFFICULTY_LEVELS)[number]>("none");
  const [topic, setTopic] = useState("");
  const [sessionId, setSessionId] = useState<string | undefined>();

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  useEffect(() => {
    listResources().then(({ resources }) => {
      const session = resources.find((item) => item.type === "chat_session");
      if (!session || !Array.isArray((session.content as any)?.messages)) return;
      setSessionId(session.id);
      setMessages((session.content as any).messages);
      setTopic(typeof (session.content as any).topic === "string" ? (session.content as any).topic : "");
    }).catch((error) => console.warn("Could not load saved conversation:", error));
  }, []);

  async function handleSend() {
    const text = input.trim();
    if (!text || isSending) return;

    const nextMessages: DisplayMessage[] = [...messages, { sender: "student", text }];
    setMessages(nextMessages);
    setInput("");
    setIsSending(true);

    const activeMaterials = materials
      .filter((m) => activeMaterialIds.includes(m.id))
      .map((m) => ({
        name: m.name,
        type: m.type,
        parsedText: m.parsedText,
        base64Data: m.base64Data,
        mimeType: m.type === "pdf" ? "application/pdf" : undefined,
      }));

    try {
      const result = await sendChatMessage({
        messages: nextMessages,
        activeMaterials,
        topic: topic || undefined,
        difficulty,
      });

      const finalMessages = [...nextMessages, { sender: "assistant" as const, text: result.text, citations: result.citations }];
      setMessages(finalMessages);
      const { resource } = await saveResource("chat_session", { title: topic || "Study conversation", topic, messages: finalMessages }, sessionId);
      setSessionId(resource.id);
    } catch (error) {
      console.error(error);
      toast.error(getErrorMessage(error, "Study Partner AI couldn't respond — please try again."));
    } finally {
      setIsSending(false);
    }
  }

  return (
    <AppLayout>
      <div className="chat-page">
        <aside className="chat-sidebar">
          <h3>Active materials</h3>
          <MaterialPicker
            selectedIds={activeMaterialIds}
            onToggle={toggleMaterial}
            emptyHint="Upload a document in Documents to chat about it."
          />

          <h3>Topic</h3>
          <input
            className="chat-topic-input"
            type="text"
            placeholder="e.g. Operating Systems"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />

          <h3>Difficulty</h3>
          <div className="chat-difficulty-options">
            {DIFFICULTY_LEVELS.map((level) => (
              <button
                key={level}
                type="button"
                className={`difficulty-chip ${difficulty === level ? "active" : ""}`}
                onClick={() => setDifficulty(level)}
              >
                {level}
              </button>
            ))}
          </div>
        </aside>

        <div className="chat-main">
          <div className="chat-messages">
            {messages.length === 0 && (
              <EmptyState>
                Ask Study Partner AI anything — it'll use whatever materials you check on the left.
              </EmptyState>
            )}

            {messages.map((message, index) => (
              <MessageBubble key={index} message={message} />
            ))}

            {isSending && (
              <div className="chat-bubble chat-bubble-assistant chat-bubble-loading">
                Thinking…
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <div className="chat-input-row">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Ask a question about your materials…"
              rows={2}
            />
            <button onClick={handleSend} disabled={isSending || !input.trim()}>
              Send
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
