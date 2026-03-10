'use client';

import React, { useState } from 'react';
import styles from './Chat.module.css';
import { Avatar } from '@/components/ui/Avatar';
import { AnalyticsEvents, TrackEvent } from '@/config/analytics.config';
import type { ChatConversation } from '@/types';

const MockConversations: ChatConversation[] = [
  { id: '1', patientName: 'Maria Santos', patientPhone: '(11) 99999-0001', lastMessage: 'Posso remarcar minha consulta?', lastMessageAt: '14:32', unreadCount: 2, messages: [
    { id: 'm1', content: 'Olá! Quero remarcar minha consulta de amanhã.', direction: 'inbound', timestamp: '14:30', read: true },
    { id: 'm2', content: 'Claro! Para qual data e horário?', direction: 'outbound', timestamp: '14:31', read: true },
    { id: 'm3', content: 'Posso remarcar minha consulta?', direction: 'inbound', timestamp: '14:32', read: false },
  ]},
  { id: '2', patientName: 'João Oliveira', patientPhone: '(11) 99999-0002', lastMessage: 'Obrigado pelo atendimento!', lastMessageAt: '13:10', unreadCount: 0, messages: [
    { id: 'm4', content: 'Obrigado pelo atendimento!', direction: 'inbound', timestamp: '13:10', read: true },
  ]},
];

export default function ChatPage(): React.JSX.Element {
  const [activeId, setActiveId] = useState<string>(MockConversations[0].id);
  const [message, setMessage] = useState('');
  const active = MockConversations.find((c) => c.id === activeId)!;

  const HandleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    TrackEvent(AnalyticsEvents.ChatSendMessage);
    setMessage('');
  };

  return (
    <div className={styles.Chat}>
      {/* Conversation list */}
      <aside className={styles.Chat__List} aria-label="Conversas">
        <div className={styles.Chat__ListHeader}>
          <h1 className={styles.Chat__Title}>Chat</h1>
        </div>
        <ul className={styles.Chat__ConvList} role="list">
          {MockConversations.map((conv) => (
            <li key={conv.id}>
              <button
                className={[styles.Chat__ConvItem, activeId === conv.id ? styles['Chat__ConvItem--active'] : ''].join(' ')}
                onClick={() => setActiveId(conv.id)}
                aria-current={activeId === conv.id ? 'true' : undefined}
                aria-label={`Conversa com ${conv.patientName}${conv.unreadCount > 0 ? `, ${conv.unreadCount} mensagens não lidas` : ''}`}
              >
                <Avatar name={conv.patientName} size="md" />
                <div className={styles.Chat__ConvInfo}>
                  <span className={styles.Chat__ConvName}>{conv.patientName}</span>
                  <span className={styles.Chat__ConvLast}>{conv.lastMessage}</span>
                </div>
                <div className={styles.Chat__ConvMeta}>
                  <span className={styles.Chat__ConvTime}>{conv.lastMessageAt}</span>
                  {conv.unreadCount > 0 && (
                    <span className={styles.Chat__UnreadBadge} aria-label={`${conv.unreadCount} não lidas`}>
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Message area */}
      <section className={styles.Chat__Window} aria-label={`Conversa com ${active.patientName}`}>
        <header className={styles.Chat__WindowHeader}>
          <Avatar name={active.patientName} size="md" />
          <div>
            <p className={styles.Chat__WindowName}>{active.patientName}</p>
            <p className={styles.Chat__WindowPhone}>{active.patientPhone}</p>
          </div>
        </header>

        <div className={styles.Chat__Messages} role="log" aria-live="polite" aria-label="Mensagens">
          {active.messages.map((msg) => (
            <div
              key={msg.id}
              className={[styles.Chat__Bubble, msg.direction === 'outbound' ? styles['Chat__Bubble--out'] : styles['Chat__Bubble--in']].join(' ')}
            >
              <p className={styles.Chat__BubbleText}>{msg.content}</p>
              <time className={styles.Chat__BubbleTime} dateTime={msg.timestamp}>{msg.timestamp}</time>
            </div>
          ))}
        </div>

        <form className={styles.Chat__Input} onSubmit={HandleSend}>
          <input
            type="text"
            className={styles.Chat__InputField}
            placeholder="Digite uma mensagem..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-label="Mensagem"
          />
          <button
            type="submit"
            className={styles.Chat__SendBtn}
            disabled={!message.trim()}
            aria-label="Enviar mensagem"
            data-analytics={AnalyticsEvents.ChatSendMessage}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M18 10L3 4l3.5 6L3 16l15-6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </button>
        </form>
      </section>
    </div>
  );
}
