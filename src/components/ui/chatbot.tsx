'use client';

import * as React from 'react';
import { useChat, UIMessage } from '@ai-sdk/react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { ArrowUp, RefreshCw, Sparkles, Terminal, Briefcase, X, MessageCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export function Chatbot({ initialOpen = false }: { initialOpen?: boolean }) {
  const [isOpen, setIsOpen] = React.useState(initialOpen);
  const [input, setInput] = React.useState('');
  const { messages, setMessages, sendMessage, status, error } = useChat();
  const isLoading = status === 'streaming' || status === 'submitted';
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    { text: "Tell me about Ankit's projects", icon: <Sparkles className="size-4" strokeWidth={1.5} /> },
    { text: "What is his tech stack?", icon: <Terminal className="size-4" strokeWidth={1.5} /> },
    { text: "Is he available for freelance?", icon: <Briefcase className="size-4" strokeWidth={1.5} /> }
  ];

  const handleChipClick = (question: string) => {
    // @ts-expect-error - Expected because frontend SDK types might clash with manual object format
    sendMessage({ role: 'user', content: question });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    // @ts-expect-error - The backend strictly expects 'content', bypassing SDK frontend types
    sendMessage({ role: 'user', content: input });
    setInput('');
  };

  React.useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  return (
    <div className="chat-theme">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-44 sm:bottom-24 right-5 md:right-8 w-[90vw] max-w-[380px] h-[500px] max-h-[70vh] bg-(--c-bg) text-(--c-fg) border border-(--c-border) shadow-[0_20px_60px_var(--c-shadow)] rounded-3xl overflow-hidden flex flex-col z-[100]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-(--c-border)">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Image src="/assets/profile-avatar.webp" alt="" width={40} height={40} className="size-10 rounded-full object-cover border border-(--c-border)" />
                  <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-(--c-accent) border-2 border-(--c-bg)" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold leading-tight">Ask Ankit&apos;s assistant</h3>
                  <p className="text-xs text-(--c-muted)">Projects, stack, availability</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-(--c-muted)">
                {messages.length > 0 && (
                  <button
                    onClick={() => setMessages([])}
                    className="p-2 hover:text-(--c-fg) hover:bg-(--c-surface) rounded-lg transition-colors"
                    title="Clear chat"
                    aria-label="Clear chat"
                  >
                    <RefreshCw className="size-4" strokeWidth={1.5} />
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:text-(--c-fg) hover:bg-(--c-surface) rounded-lg transition-colors"
                  aria-label="Close chat"
                >
                  <X className="size-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {messages.length === 0 && !error && (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-5 pb-6">
                  <Image src="/assets/profile-avatar.webp" alt="Ankit Pandey" width={64} height={64} className="size-16 rounded-2xl object-cover border border-(--c-border)" />
                  <div className="space-y-1.5 max-w-[280px]">
                    <h3 className="text-base font-semibold">Hi, I&apos;m Ankit&apos;s assistant</h3>
                    <p className="text-sm text-(--c-muted) leading-relaxed">
                      I know his tech stack, his projects, and his secrets. What do you want to know?
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 w-full max-w-[290px]">
                    {suggestedQuestions.map((q) => (
                      <button
                        key={q.text}
                        onClick={() => handleChipClick(q.text)}
                        className="flex items-center gap-3 px-4 py-3 text-sm text-(--c-fg) bg-(--c-surface) border border-(--c-border) rounded-xl hover:border-(--c-muted) transition-colors text-left"
                      >
                        <span className="text-(--c-accent)">{q.icon}</span>
                        <span>{q.text}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {error && (
                <div className="text-center text-red-500 text-xs mt-4 bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                  Something went wrong: {error.message || 'Failed to get a response.'}
                </div>
              )}
              {messages.map((m: UIMessage) => (
                <div
                  key={m.id}
                  className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.role !== 'user' && (
                    <Image src="/assets/profile-avatar.webp" alt="" width={32} height={32} className="size-8 rounded-full object-cover border border-(--c-border) shrink-0 mt-1" />
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-(--c-solid) text-(--c-on-solid) rounded-tr-sm'
                        : 'bg-(--c-surface) text-(--c-fg) border border-(--c-border) rounded-tl-sm'
                    }`}
                  >
                    {/* @ts-expect-error - Fallback to content if parts is missing for user messages */}
                    {(m as Record<string, unknown>).content ? (
                      <div className="chat-md">
                        {m.role === 'user' ? (
                          <p className="m-0">{(m as { content?: string }).content}</p>
                        ) : (
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {(m as { content?: string }).content!}
                          </ReactMarkdown>
                        )}
                      </div>
                    ) : (
                      <div className="chat-md">
                        {m.parts?.map((part, i) => (
                          part.type === 'text' ? (
                            <ReactMarkdown key={i} remarkPlugins={[remarkGfm]}>
                              {part.text}
                            </ReactMarkdown>
                          ) : null
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start gap-3">
                  <Image src="/assets/profile-avatar.webp" alt="" width={32} height={32} className="size-8 rounded-full object-cover border border-(--c-border) shrink-0 mt-1" />
                  <div className="max-w-[80%] rounded-2xl px-4 py-4 bg-(--c-surface) border border-(--c-border) rounded-tl-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-(--c-muted) animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-(--c-muted) animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-(--c-muted) animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              
              {!isLoading && messages.length > 0 && messages[messages.length - 1]?.role !== 'user' && (
                <div className="flex flex-wrap gap-2 pt-2 justify-start pl-11">
                  {suggestedQuestions.map((q) => (
                    <button
                      key={q.text}
                      onClick={() => handleChipClick(q.text)}
                      className="px-3 py-1.5 text-xs text-(--c-muted) border border-(--c-border) rounded-full hover:text-(--c-fg) hover:bg-(--c-surface) transition-colors"
                    >
                      {q.text}
                    </button>
                  ))}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-(--c-border)">
              <form onSubmit={handleSubmit} className="relative flex items-center">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message..."
                  className="w-full bg-(--c-surface) border border-(--c-border) rounded-full pl-5 pr-12 py-3 text-sm text-(--c-fg) placeholder:text-(--c-muted) focus:outline-none focus:border-(--c-muted) transition-colors"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="absolute right-1.5 size-9 grid place-items-center rounded-full bg-(--c-solid) text-(--c-on-solid) disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 transition-transform"
                >
                  <ArrowUp className="size-4" strokeWidth={2} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
        className="fixed bottom-24 sm:bottom-6 right-5 md:right-8 z-50 size-14 rounded-full bg-(--c-solid) text-(--c-on-solid) grid place-items-center shadow-[0_8px_30px_var(--c-shadow)] hover:scale-110 transition-transform duration-300"
      >
        {isOpen ? <X className="size-6" strokeWidth={1.5} /> : <MessageCircle className="size-6" strokeWidth={1.5} />}
        {!isOpen && <span className="absolute top-0.5 right-0.5 size-3 bg-red-500 border-2 border-(--c-solid) rounded-full" />}
      </button>
    </div>
  );
}
