import styles from './FavoriteQuote.module.css';

function FavoriteQuote({ quote }) {
  return (
    <div className={styles.favoriteQuoteContainer}>
      <p>{quote.quote}</p>
      <p>© {quote.author}</p>
    </div>
  );
}

export default FavoriteQuote;
