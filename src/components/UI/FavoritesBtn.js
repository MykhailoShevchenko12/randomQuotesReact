import styles from './FavoritesBtn.module.css';

function FavoritesBtn({ currentQuote, filledIcon, unfilledIcon, onClick }) {
  return (
    <button className={styles.favoritesBtn} onClick={onClick}>
      {currentQuote.isFavorite ? filledIcon : unfilledIcon}
    </button>
  );
}

export default FavoritesBtn;
