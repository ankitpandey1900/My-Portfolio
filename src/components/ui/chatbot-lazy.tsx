'use client';

import dynamic from 'next/dynamic';

// Loads the chat bundle (markdown, AI SDK) after first paint instead of with every page.
const Chatbot = dynamic(() => import('./chatbot').then((m) => m.Chatbot), { ssr: false });

export function ChatbotLazy() {
  return <Chatbot />;
}
