const toggleFavorites = (currentQuote, setCurrentQuote, setFavorites) => {
  const { id, quote, author, isFavorite } = currentQuote;
  const newFavoriteQuote = {
    id,
    quote,
    author,
    isFavorite: !isFavorite,
  };
  setCurrentQuote((quote) => ({ ...quote, isFavorite: !quote.isFavorite }));
  setFavorites((favorites) => {
    const exist = favorites.some((quote) => quote.id === currentQuote.id);
    if (exist) {
      return favorites.filter((quote) => quote.id !== currentQuote.id);
    } else {
      return [...favorites, newFavoriteQuote];
    }
  });
};

export default toggleFavorites;
