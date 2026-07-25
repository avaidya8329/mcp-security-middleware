import { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import styles from '../../styles/ChatWindow.module.css';

function ChatWindow({ messages, isTyping }) {
  const newestMessageRef = useRef(null);

  useEffect(() => {
    newestMessageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isTyping]);

  return (
    <section className={styles.chatWindow} aria-label="Chat messages">
      <div className={styles.messages}>
        {messages.map((message, index) => {
          const previousMessage = messages[index - 1];
          const isAssistantContinuation = message.role === 'assistant'
            && previousMessage?.role === 'assistant';

          return (
            <MessageBubble
              key={message.id}
              role={message.role}
              isContinuation={isAssistantContinuation}
            >
              {message.content}
            </MessageBubble>
          );
        })}
        {isTyping && (
          <MessageBubble
            role="assistant"
            isContinuation={messages[messages.length - 1]?.role === 'assistant'}
          >
            AI is typing...
          </MessageBubble>
        )}
        <div ref={newestMessageRef} />
      </div>
    </section>
  );
}

export default ChatWindow;
