import { createContext } from 'react';

const QuoteContext = createContext({
  currentQuote: {},
  setCurrentQuote: () => {},
  favorites: [],
  setFavorites: () => {},
  getRandomQuote: () => {},
  toggleFavorites: () => {},
  filledIconForFavoriteBtn: '',
  unfilledIconForFavoriteBtn: '',
  generateBtnIcon: '',
});

export default QuoteContext;
