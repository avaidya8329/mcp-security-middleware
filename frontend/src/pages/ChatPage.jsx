import { useState } from 'react';
import Header from '../components/layout/Header';
import Sidebar from '../components/layout/Sidebar';
import ChatWindow from '../components/chat/ChatWindow';
import ChatInput from '../components/chat/ChatInput';
import apiClient from '../services/api';
import styles from '../styles/ChatPage.module.css';

const sampleMessages = [
  { id: 1, role: 'assistant', content: 'Welcome to the MCP Security Middleware workspace.' },
  { id: 2, role: 'user', content: 'What will this interface connect to later?' },
  { id: 3, role: 'assistant', content: 'A local AI assistant through a FastAPI service, with MCP middleware in the future.' },
  { id: 4, role: 'assistant', content: 'For now, this is a frontend-only project skeleton.' },
];

function ChatPage() {
  const [messages, setMessages] = useState(sampleMessages);
  const [isTyping, setIsTyping] = useState(false);

  async function handleSend(message) {
    const userMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: message,
    };

    setMessages((currentMessages) => [...currentMessages, userMessage]);
    setIsTyping(true);

    try {
      const { data } = await apiClient.post('/chat', { message });
      setMessages((currentMessages) => [
        ...currentMessages,
        { id: crypto.randomUUID(), role: 'assistant', content: data.response },
      ]);
    } catch {
      setMessages((currentMessages) => [
        ...currentMessages,
        { id: crypto.randomUUID(), role: 'assistant', content: 'Unable to reach backend.' },
      ]);
    } finally {
      setIsTyping(false);
    }
  }

  return (
    <main className={styles.layout}>
      <Sidebar />
      <div className={styles.workspace}>
        <Header />
        <ChatWindow messages={messages} isTyping={isTyping} />
        <div className={styles.composer}>
          <ChatInput onSend={handleSend} isSending={isTyping} />
        </div>
      </div>
    </main>
  );
}

export default ChatPage;
