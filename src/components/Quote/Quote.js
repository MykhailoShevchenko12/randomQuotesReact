import styles from './Quote.module.css';

function Quote({ currentQuote }) {
  const { quote, author } = currentQuote;
  return (
    <div className={styles.quoteContainer}>
      <p className={styles.quoteText}>{`"${
        quote === undefined ? 'Click the button to get random quote!' : quote
      }"`}</p>
      <p className={styles.quoteText}>
        © {author === undefined ? 'from admin with love' : author}
      </p>
    </div>
  );
}

export default Quote;
