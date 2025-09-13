import { useContext } from 'react';
import styles from './FavoriteQuote.module.css';
import QuoteContext from '../../context/QuoteContext';

function FavoriteQuote({ quote }) {
  const { currentQuote, favorites, setFavorites, removeFromFavorites } =
    useContext(QuoteContext);
  return (
    <div
      className={styles.favoriteQuoteContainer}
      onDoubleClick={() =>
        removeFromFavorites(quote, currentQuote, favorites, setFavorites)
      }
    >
      <p>{quote.quote}</p>
      <p>© {quote.author}</p>
    </div>
  );
}

export default FavoriteQuote;
