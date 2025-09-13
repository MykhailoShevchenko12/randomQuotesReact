const removeFromFavorites = (quote, currentQuote, favorites, setFavorites) => {
  if (currentQuote.id === quote.id) {
    currentQuote.isFavorite = !currentQuote.isFavorite;
  }
  return setFavorites(
    favorites.filter((selectedQuote) => selectedQuote.id !== quote.id)
  );
};

export default removeFromFavorites;
