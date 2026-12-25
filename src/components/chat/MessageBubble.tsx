import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ChatMessage, ChatCitation } from "../../types";

interface MessageBubbleProps {
  message: ChatMessage & { citations?: ChatCitation[] };
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  return (
    <div
      className={`chat-bubble ${
        message.sender === "student" ? "chat-bubble-student" : "chat-bubble-assistant"
      }`}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.text}</ReactMarkdown>

      {message.citations && message.citations.length > 0 && (
        <div className="chat-citations">
          {message.citations.map((citation) => (
            citation.url
              ? <a key={citation.url} href={citation.url} target="_blank" rel="noreferrer">{citation.title}</a>
              : <span key={citation.title}>{citation.title}</span>
          ))}
        </div>
      )}
    </div>
  );
}
