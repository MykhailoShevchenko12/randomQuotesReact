import { useContext } from 'react';
import styles from './FavoritesBtn.module.css';
import QuoteContext from '../../context/QuoteContext';

function FavoriteBtn() {
  const {
    currentQuote,
    toggleFavorites,
    setCurrentQuote,
    setFavorites,
    filledIconForFavoriteBtn: FilledIcon,
    unfilledIconForFavoriteBtn: UnfilledIcon,
  } = useContext(QuoteContext);

  return (
    <button
      className={styles.favoritesBtn}
      onClick={() =>
        toggleFavorites(currentQuote, setCurrentQuote, setFavorites)
      }
    >
      {currentQuote.isFavorite ? <FilledIcon /> : <UnfilledIcon />}
    </button>
  );
}

export default FavoriteBtn;
