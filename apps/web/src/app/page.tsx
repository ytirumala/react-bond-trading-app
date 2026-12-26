import styles from './page.module.css';

export default function HomePage() {
  return (
    <main className={styles.page}>
      <h1>Bond Trading</h1>
      <p>Search bond offerings and place orders.</p>
      <p className={styles.note}>
        Sample data for a portfolio project. No real trading.
      </p>
    </main>
  );
}
