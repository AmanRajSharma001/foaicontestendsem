import ReactMarkdown from 'react-markdown';
import { Bot, User } from 'lucide-react';

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-bounce-dot"
          style={{ animationDelay: `${i * 0.16}s` }}
        />
      ))}
    </div>
  );
}

export default function ChatMessage({ role, content, isTyping }) {
  const isUser = role === 'user';

  return (
    <div className={`flex items-end gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div className={`
        flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-white
        ${isUser
          ? 'bg-gradient-to-br from-brand-500 to-violet-600'
          : 'bg-gradient-to-br from-cyan-500 to-blue-600'
        }
      `}>
        {isUser
          ? <User className="w-3.5 h-3.5" />
          : <Bot className="w-3.5 h-3.5" />
        }
      </div>

      {/* Bubble */}
      <div className={isUser ? 'chat-bubble-user' : 'chat-bubble-bot'}>
        {isTyping ? (
          <TypingDots />
        ) : (
          <div className="prose prose-xs dark:prose-invert max-w-none leading-relaxed">
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
}
