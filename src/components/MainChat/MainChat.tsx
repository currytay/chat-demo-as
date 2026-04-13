import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BreadcrumbNav from '../PersonaChat/BreadcrumbNav';
import MessageInput, { type MessageInputHandle } from '../PersonaChat/MessageInput';
import ThinkingIndicator from '../PersonaChat/ThinkingIndicator';
import Icon from '../Icon';
import Tooltip from '../Tooltip';
import RichText from './RichText';
import CohortsPopover from './CohortsPopover';
import ResponseSidebar from './ResponseSidebar';
import {
  seedMainConversation,
  type MainMessage,
} from '../../data/mainChatData';
import { sidebarPersonas, type SidebarPersona } from '../../data/sidebarData';
import type { ChatSummary } from '../../data/chats';
import styles from './MainChat.module.css';

const expandTransition = { duration: 0.14, ease: 'easeOut' as const };

const DEMO_RESPONSE =
  'This is an illustrative prototype \u2014 the chat is not connected to a live model. In the full product, this response would synthesize insights from the simulated personas in the selected cohort based on the context of your conversation.';

const DEMO_REASONING =
  'This is a simulated reasoning step. In production, the system would aggregate persona responses, identify themes, and generate a grounded synthesis.';

type GeneratingPhase = 'thinking' | 'streaming-label' | 'streaming-text' | null;

type Props = {
  pollQuestion: string;
  chatTitle: string;
  chats: ChatSummary[];
  currentChatId: string;
  onNavigate: (chatId: string) => void;
  onPersonaChat?: (persona: SidebarPersona, parentChatTitle: string) => void;
};

/* ------------------------------------------------------------------ */
/*  Sub-components                                                     */
/* ------------------------------------------------------------------ */

function UserMessage({
  message,
}: {
  message: Extract<MainMessage, { role: 'user' }>;
}) {
  const handleCopy = () => {
    const plain = message.segments
      .map((s) => (s.type === 'text' ? s.content : s.label))
      .join('');
    navigator.clipboard?.writeText(plain).catch(() => {});
  };

  return (
    <div className={styles.userRow}>
      <div className={styles.userBubble}>
        <RichText segments={message.segments} />
      </div>
      <div className={styles.userMeta}>
        {message.timestamp && (
          <span className={styles.userTimestamp}>{message.timestamp}</span>
        )}
        <Tooltip label="Copy" side="bottom">
          <button
            type="button"
            className={styles.iconButton}
            onClick={handleCopy}
            aria-label="Copy message"
          >
            <Icon name="copy" />
          </button>
        </Tooltip>
      </div>
    </div>
  );
}

function AssistantMessage({
  message,
  onOpenSidebar,
}: {
  message: Extract<MainMessage, { role: 'assistant' }>;
  onOpenSidebar?: () => void;
}) {
  const [reasoningOpen, setReasoningOpen] = useState(false);

  const handleCopy = () => {
    const plain = message.segments
      .map((s) => (s.type === 'text' ? s.content : s.label))
      .join('');
    navigator.clipboard?.writeText(plain).catch(() => {});
  };

  return (
    <div className={styles.assistantRow}>
      <button
        type="button"
        className={`${styles.reasoningToggle} ${
          reasoningOpen ? styles.reasoningToggleOpen : ''
        }`}
        onClick={() => setReasoningOpen((v) => !v)}
        aria-expanded={reasoningOpen}
      >
        <span>{message.reasoning.durationLabel}</span>
        <Icon name="arrow" className={styles.reasoningChevron} />
      </button>

      <motion.div
        className={styles.reasoningPanel}
        initial={false}
        animate={{ height: reasoningOpen ? 'auto' : 0 }}
        transition={expandTransition}
        style={{ overflow: 'hidden' }}
      >
        <div className={styles.reasoningInner}>
          <span className={styles.reasoningLine} aria-hidden="true" />
          <p className={styles.reasoningDetail}>{message.reasoning.detail}</p>
        </div>
      </motion.div>

      <p className={styles.assistantText}>
        <RichText segments={message.segments} />
      </p>

      {message.footer && (
        <button
          type="button"
          className={styles.sourceBanner}
          onClick={onOpenSidebar}
        >
          <span className={styles.sourceBannerLeft}>
            <Icon name="text-sparkle" size={18} />
            <span>{message.footer.label}</span>
          </span>
          <span className={styles.sourceBannerRight}>
            <span>{message.footer.count} responses</span>
            <Icon name="chevron-right" />
          </span>
        </button>
      )}

      <div className={styles.actions}>
        <Tooltip label="Copy" side="bottom">
          <button
            type="button"
            className={styles.iconButton}
            onClick={handleCopy}
            aria-label="Copy message"
          >
            <Icon name="copy" />
          </button>
        </Tooltip>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main page                                                          */
/* ------------------------------------------------------------------ */

export default function MainChat({
  pollQuestion,
  chatTitle,
  chats,
  currentChatId,
  onNavigate,
  onPersonaChat,
}: Props) {
  const [messages, setMessages] = useState<MainMessage[]>(seedMainConversation);
  const [cohortsOpen, setCohortsOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [phase, setPhase] = useState<GeneratingPhase>(null);
  const [streamedLabel, setStreamedLabel] = useState('');
  const [streamedText, setStreamedText] = useState('');
  const inputRef = useRef<MessageInputHandle>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);

  useEffect(scrollToBottom, [messages, phase, streamedLabel, streamedText, scrollToBottom]);

  const handleSelectCohort = (cohort: string) => {
    inputRef.current?.insertPill(cohort);
  };

  const handleSend = (text: string) => {
    if (!text.trim() || phase) return;

    const userMsg: MainMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      timestamp: new Date().toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
      }),
      segments: [{ type: 'text', content: text.trim() }],
    };
    setMessages((prev) => [...prev, userMsg]);
    setPhase('thinking');

    setTimeout(() => {
      setPhase('streaming-label');
      const label = 'Thought for 3s';
      let i = 0;
      const labelInterval = setInterval(() => {
        i++;
        setStreamedLabel(label.slice(0, i));
        if (i >= label.length) {
          clearInterval(labelInterval);
          setTimeout(() => {
            setPhase('streaming-text');
            let j = 0;
            const textInterval = setInterval(() => {
              j += 2;
              setStreamedText(DEMO_RESPONSE.slice(0, j));
              if (j >= DEMO_RESPONSE.length) {
                clearInterval(textInterval);
                const assistantMsg: MainMessage = {
                  id: `a-${Date.now()}`,
                  role: 'assistant',
                  reasoning: {
                    durationLabel: 'Thought for 3s',
                    summary: '',
                    detail: DEMO_REASONING,
                  },
                  segments: [{ type: 'text', content: DEMO_RESPONSE }],
                };
                setMessages((prev) => [...prev, assistantMsg]);
                setPhase(null);
                setStreamedLabel('');
                setStreamedText('');
              }
            }, 1000 / 80);
          }, 400);
        }
      }, 1000 / 60);
    }, 3000);
  };

  const handlePersonaClick = (persona: SidebarPersona) => {
    setSidebarOpen(false);
    onPersonaChat?.(persona, chatTitle);
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <BreadcrumbNav
          pollQuestion={pollQuestion}
          current={{ label: chatTitle, icon: 'chat' }}
          chats={chats}
          currentChatId={currentChatId}
          onNavigate={onNavigate}
        />

        <div className={styles.body}>
          <div className={styles.chatArea}>
            <div className={styles.scrollWrap}>
              <div className={styles.scroll} ref={scrollRef}>
                <div className={styles.messageList}>
                  {messages.map((msg) =>
                    msg.role === 'user' ? (
                      <UserMessage key={msg.id} message={msg} />
                    ) : (
                      <AssistantMessage
                        key={msg.id}
                        message={msg}
                        onOpenSidebar={() => setSidebarOpen(true)}
                      />
                    )
                  )}

                  {/* Live generation area */}
                  {phase === 'thinking' && (
                    <div className={styles.generatingArea}>
                      <ThinkingIndicator />
                    </div>
                  )}
                  {(phase === 'streaming-label' || phase === 'streaming-text') && (
                    <div className={styles.generatingArea}>
                      <p className={styles.streamingLabel}>
                        {streamedLabel}
                        {phase === 'streaming-label' && (
                          <span className={styles.cursor} />
                        )}
                      </p>
                      {phase === 'streaming-text' && (
                        <p className={styles.streamingText}>
                          {streamedText}
                          <span className={styles.cursor} />
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <div className={styles.gradientTop} aria-hidden="true" />
              <div className={styles.gradientBottom} aria-hidden="true" />
            </div>

            <div className={styles.inputArea}>
              <MessageInput
                ref={inputRef}
                onSend={handleSend}
                generating={!!phase}
                leftActions={
                  <>
                    <CohortsPopover
                      open={cohortsOpen}
                      onOpenChange={setCohortsOpen}
                      onSelect={handleSelectCohort}
                      trigger={
                        <Tooltip
                          label="Cohorts"
                          side="top"
                          enabled={!cohortsOpen}
                        >
                          <button
                            type="button"
                            className={`${styles.scopeButton} ${
                              cohortsOpen ? styles.scopeButtonActive : ''
                            }`}
                            aria-label="Cohorts"
                            aria-expanded={cohortsOpen}
                          >
                            <Icon name="people" size={18} />
                          </button>
                        </Tooltip>
                      }
                    />
                    <Tooltip label="Personas" side="top">
                      <button
                        type="button"
                        className={`${styles.scopeButton} ${styles.scopeButtonDisabled}`}
                        aria-label="Personas"
                      >
                        <Icon name="mention" size={18} />
                      </button>
                    </Tooltip>
                  </>
                }
              />
              <p className={styles.footnote}>
                Responses are synthesized from the views of simulated personas.
              </p>
            </div>
          </div>

          <AnimatePresence>
            {sidebarOpen && (
              <ResponseSidebar
                question="Why did you pick Summer?"
                personas={sidebarPersonas}
                onClose={() => setSidebarOpen(false)}
                onPersonaClick={handlePersonaClick}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
