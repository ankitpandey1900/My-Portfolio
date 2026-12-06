'use client';

import * as React from 'react';
import { LoaderCircle, MessageCircle } from 'lucide-react';

type ChatbotComponent = React.ComponentType<{ initialOpen?: boolean }>;

export function ChatbotLazy() {
  const [Chatbot, setChatbot] = React.useState<ChatbotComponent | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [loadError, setLoadError] = React.useState(false);

  const openChat = async () => {
    setLoadError(false);
    setIsLoading(true);

    try {
      const chatModule = await import('./chatbot');
      setChatbot(() => chatModule.Chatbot);
    } catch (error) {
      console.error('Failed to load the chat assistant.', error);
      setLoadError(true);
    } finally {
      setIsLoading(false);
    }
  };

  if (Chatbot) {
    return <Chatbot initialOpen />;
  }

  return (
    <>
      {loadError && (
        <div
          role="status"
          className="fixed bottom-44 right-5 z-50 max-w-64 rounded-lg border border-red-500/30 bg-(--c-bg) px-3 py-2 text-xs text-(--c-fg) shadow-xl sm:bottom-24 md:right-8"
        >
          Chat could not load. Click to try again.
        </div>
      )}
      <button
        type="button"
        onClick={openChat}
        disabled={isLoading}
        aria-label={loadError ? 'Retry opening chat' : 'Open chat'}
        aria-busy={isLoading}
        className="fixed bottom-24 right-5 z-50 grid size-14 place-items-center rounded-full bg-(--c-solid) text-(--c-on-solid) shadow-[0_8px_30px_var(--c-shadow)] transition-transform duration-300 hover:scale-110 disabled:cursor-wait md:right-8 sm:bottom-6"
      >
        {isLoading ? (
          <LoaderCircle className="size-6 animate-spin" strokeWidth={1.5} aria-hidden="true" />
        ) : (
          <MessageCircle className="size-6" strokeWidth={1.5} aria-hidden="true" />
        )}
        {!isLoading && (
          <span className="absolute right-0.5 top-0.5 size-3 rounded-full border-2 border-(--c-solid) bg-red-500" />
        )}
      </button>
    </>
  );
}
