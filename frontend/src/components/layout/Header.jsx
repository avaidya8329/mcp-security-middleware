import styles from '../../styles/Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <div>
        <p className={styles.eyebrow}>B.Tech Major Project</p>
        <h1 className={styles.title}>MCP Security Middleware</h1>
      </div>
      <span className={styles.status}>Frontend prototype</span>
    </header>
  );
}

export default Header;
