import styles from './Quote.module.css';

function Quote({ randomQuote }) {
  const { quote, author } = randomQuote;
  return (
    <div className={styles.quoteContainer}>
      <p className={styles.quoteText}>{`"${quote}"`}</p>
      <p className={styles.quoteText}>© {author}</p>
    </div>
  );
}

export default Quote;
