const removeFromFavorites = (quote, favorites, setFavorites) => {
  const { id } = quote;
  return setFavorites(
    favorites.filter((selectedQuote) => selectedQuote.id !== id)
  );
};

export default removeFromFavorites;
