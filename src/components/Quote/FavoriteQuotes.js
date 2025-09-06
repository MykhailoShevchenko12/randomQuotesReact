import FavoriteQuote from './FavoriteQuote';
import styles from './FavoriteQuotes.module.css';

function FavoriteQuotes({ favorites }) {
  return (
    <div className={styles.favoriteQuotesContainer}>
      {favorites.map((quote) => {
        return <FavoriteQuote key={quote.id} quote={quote} />;
      })}
    </div>
  );
}

export default FavoriteQuotes;
