const toggleFavorites = (currentQuote, setCurrentQuote, setFavorites) => {
  setCurrentQuote((quote) => ({ ...quote, isFavorite: !quote.isFavorite }));
  setFavorites((favorites) => {
    const exist = favorites.some((quote) => quote.id === currentQuote.id);
    if (exist) {
      return favorites.filter((quote) => quote.id !== currentQuote.id);
    } else {
      const { id, quote, author, isFavorite } = currentQuote;
      const newFavorite = {
        id,
        quote,
        author,
        isFavorite: !isFavorite,
      };
      return [...favorites, newFavorite];
    }
  });
};

export default toggleFavorites;
