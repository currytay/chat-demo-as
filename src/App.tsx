import { useCallback, useRef, useState } from 'react';
import * as TooltipProvider from '@radix-ui/react-tooltip';
import { Analytics } from '@vercel/analytics/react';
import PersonaChat from './components/PersonaChat/PersonaChat';
import MainChat from './components/MainChat/MainChat';
import MainChatPlaceholder from './components/MainChatPlaceholder/MainChatPlaceholder';
import { chats as initialChats, DEFAULT_CHAT_ID, POLL_QUESTION, type ChatSummary } from './data/chats';
import type { SidebarPersona } from './data/sidebarData';
import type { Persona } from './data/persona';
import { Analytics } from "@vercel/analytics/react"

export default function App() {
  const [currentChatId, setCurrentChatId] = useState<string>(DEFAULT_CHAT_ID);
  const [chats, setChats] = useState<ChatSummary[]>(initialChats);
  // Store persona data for dynamically spawned chats
  const personaMap = useRef<Record<string, { persona: Persona; parentTitle: string }>>({});

  const currentChat = chats.find((c) => c.id === currentChatId) ?? chats[0];

  const handlePersonaChat = useCallback(
    (sidebarPersona: SidebarPersona, parentChatTitle: string) => {
      const chatId = `persona-sidebar-${sidebarPersona.id}`;
      personaMap.current[chatId] = {
        persona: sidebarPersona.persona,
        parentTitle: parentChatTitle,
      };
      setChats((prev) => {
        if (prev.some((c) => c.id === chatId)) return prev;
        return [
          {
            id: chatId,
            type: 'persona' as const,
            title: `${sidebarPersona.name} \u2022 New chat`,
            subtitle: 'New chat',
            parentTitle: parentChatTitle,
          },
          ...prev,
        ];
      });
      setCurrentChatId(chatId);
    },
    []
  );

  const sharedProps = {
    pollQuestion: POLL_QUESTION,
    chats,
    currentChatId,
    onNavigate: setCurrentChatId,
  };

  const renderChat = () => {
    if (currentChat.id === 'persona-zuckerberg') {
      return <PersonaChat key={currentChat.id} {...sharedProps} />;
    }
    if (currentChat.id === 'main-summer') {
      return (
        <MainChat
          chatTitle={currentChat.title}
          onPersonaChat={handlePersonaChat}
          {...sharedProps}
        />
      );
    }
    // Dynamic persona chats spawned from the sidebar
    const entry = personaMap.current[currentChat.id];
    if (entry) {
      return (
        <PersonaChat
          key={currentChat.id}
          persona={entry.persona}
          initialMessages={[]}
          parent={{ label: entry.parentTitle, icon: 'chat' }}
          onParentClick={() => setCurrentChatId('main-summer')}
          {...sharedProps}
        />
      );
    }
    return <MainChatPlaceholder chat={currentChat} {...sharedProps} />;
  };

  return (
    <TooltipProvider.Provider delayDuration={200} skipDelayDuration={100}>
      <Analytics />
      {renderChat()}
      <Analytics />
    </TooltipProvider.Provider>
  );
}
