import styles from '../../styles/Sidebar.module.css';

function Sidebar() {
  return (
    <aside className={styles.sidebar} aria-label="Chat navigation">
      <div className={styles.brand}>
        <div className={styles.brandMark}>M</div>
        <span className={styles.brandName}>MCP Guard</span>
      </div>
      <button className={styles.newChat} type="button">
        <span aria-hidden="true">+</span>
        <span>New conversation</span>
      </button>
      <div className={styles.placeholder}>
        <p>No conversations yet.</p>
      </div>
      <p className={styles.footer}><span className={styles.onlineDot} />Local AI workspace</p>
    </aside>
  );
}

export default Sidebar;
