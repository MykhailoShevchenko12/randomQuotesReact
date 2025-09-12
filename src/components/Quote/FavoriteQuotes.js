import { useContext } from 'react';
import FavoriteQuote from './FavoriteQuote';
import styles from './FavoriteQuotes.module.css';
import QuoteContext from '../../context/QuoteContext';

function FavoriteQuotes() {
  const { favorites } = useContext(QuoteContext);

  return (
    <div className={styles.favoriteQuotesContainer}>
      {favorites.map((quote) => {
        return <FavoriteQuote key={quote.id} quote={quote} />;
      })}
    </div>
  );
}

export default FavoriteQuotes;
