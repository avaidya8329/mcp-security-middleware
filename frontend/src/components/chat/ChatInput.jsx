import { useState } from 'react';
import styles from '../../styles/ChatInput.module.css';

function ChatInput({ onSend, isSending }) {
  const [draft, setDraft] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const message = draft.trim();

    if (!message || isSending) {
      return;
    }

    onSend(message);
    setDraft('');
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.label} htmlFor="chat-message">Message</label>
      <textarea
        id="chat-message"
        className={styles.input}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="Message the local assistant..."
        rows="1"
        disabled={isSending}
      />
      <button className={styles.button} type="submit" aria-label="Send message" disabled={isSending}>
        Send
      </button>
    </form>
  );
}

export default ChatInput;
