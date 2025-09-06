import styles from './FavoritesBtn.module.css';

function FavoritesBtn({ randomQuote, filledIcon, unfilledIcon, onClick }) {
  return (
    <button className={styles.favoritesBtn} onClick={onClick}>
      {randomQuote.isFavorite ? filledIcon : unfilledIcon}
    </button>
  );
}

export default FavoritesBtn;
