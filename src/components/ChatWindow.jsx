import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Trash2, X, Bot } from 'lucide-react';
import ChatMessage from './ChatMessage.jsx';
import { sendChatMessage, buildSystemPrompt } from '../services/aiService.js';
import { useISSContext } from '../context/ISSContext.jsx';
import { useNewsContext } from '../context/NewsContext.jsx';

const STORAGE_KEY = 'chatbot_history';
const MAX_HISTORY = 30;

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveHistory(msgs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(msgs.slice(-MAX_HISTORY)));
  } catch {}
}

export default function ChatWindow({ onClose }) {
  const { position, speedHistory, astronauts } = useISSContext();
  const { allArticles } = useNewsContext();

  const [messages, setMessages] = useState(loadHistory);
  const [input, setInput]       = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef  = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const clearHistory = useCallback(() => {
    setMessages([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || isLoading) return;

    const userMsg = { role: 'user', content: text };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput('');
    setIsLoading(true);

    try {
      const systemPrompt = buildSystemPrompt({
        position,
        astronauts,
        speedHistory,
        articles: allArticles,
      });

      const apiMessages = [
        { role: 'system', content: systemPrompt },
        ...updated.map((m) => ({ role: m.role, content: m.content })),
      ];

      const reply = await sendChatMessage(apiMessages);
      const botMsg = { role: 'assistant', content: reply };
      const final  = [...updated, botMsg];
      setMessages(final);
      saveHistory(final);
    } catch (err) {
      const errMsg = {
        role: 'assistant',
        content: `⚠️ Error: ${err.message || 'Failed to get a response. Please try again.'}`,
      };
      const final = [...updated, errMsg];
      setMessages(final);
      saveHistory(final);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, messages, position, astronauts, speedHistory, allArticles]);

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="flex flex-col w-80 sm:w-96 h-[500px] rounded-2xl overflow-hidden shadow-2xl
        bg-white/90 dark:bg-[#12142a]/95 backdrop-blur-xl
        border border-white/40 dark:border-white/10"
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100 dark:border-white/10
        bg-gradient-to-r from-brand-500/10 to-violet-500/10">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center">
          <Bot className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Mission Control AI</p>
          <p className="text-xs text-emerald-500">● Online · ISS-aware</p>
        </div>
        <button onClick={clearHistory} className="btn-ghost p-1.5" title="Clear history">
          <Trash2 className="w-3.5 h-3.5 text-slate-400" />
        </button>
        <button onClick={onClose} className="btn-ghost p-1.5" title="Close">
          <X className="w-4 h-4 text-slate-400" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
        {messages.length === 0 && (
          <div className="text-center py-6 space-y-2">
            <p className="text-3xl">🛸</p>
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Mission Control AI
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed max-w-[200px] mx-auto">
              Ask me about the ISS position, crew, speed, or current news headlines.
            </p>
          </div>
        )}

        {messages.map((msg, i) => (
          <ChatMessage key={i} role={msg.role} content={msg.content} />
        ))}

        {isLoading && (
          <ChatMessage role="assistant" content="" isTyping />
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-slate-100 dark:border-white/10">
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask about ISS or news…"
            disabled={isLoading}
            className="flex-1 resize-none rounded-xl px-3 py-2.5 text-sm
              bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10
              text-slate-900 dark:text-slate-100 placeholder-slate-400
              focus:outline-none focus:ring-2 focus:ring-brand-500/40
              disabled:opacity-50 transition-all max-h-24 no-scrollbar"
            style={{ minHeight: '42px' }}
            onInput={(e) => {
              e.target.style.height = 'auto';
              e.target.style.height = Math.min(e.target.scrollHeight, 96) + 'px';
            }}
          />
          <button
            onClick={send}
            disabled={!input.trim() || isLoading}
            className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center
              bg-brand-500 hover:bg-brand-600 disabled:opacity-40 disabled:cursor-not-allowed
              text-white shadow-md shadow-brand-500/30 transition-all duration-200 active:scale-95"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-center text-xs text-slate-400 mt-2">
          Powered by Qwen3-1.7B · ISS data only
        </p>
      </div>
    </motion.div>
  );
}
