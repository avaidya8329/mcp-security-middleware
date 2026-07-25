import styles from '../../styles/MessageBubble.module.css';

function MessageBubble({ role, isContinuation = false, children }) {
  const isUser = role === 'user';
  const showAvatar = isUser || !isContinuation;

  return (
    <article className={`${styles.message} ${isUser ? styles.user : styles.assistant} ${isContinuation ? styles.continuation : ''}`}>
      {showAvatar ? (
        <div className={styles.avatar} aria-hidden="true">{isUser ? 'You' : 'AI'}</div>
      ) : (
        <div className={styles.avatarSpacer} aria-hidden="true" />
      )}
      <p className={styles.content}>{children}</p>
    </article>
  );
}

export default MessageBubble;
