import { createContext } from 'react';

const QuoteContext = createContext({
  currentQuote: {},
  setCurrentQuote: () => {},
  favorites: [],
  setFavorites: () => {},
  localStorageData: [],
  setLocalStorageData: () => {},
  getRandomQuote: () => {},
  toggleFavorites: () => {},
  removeFromFavorites: () => {},
  filledIconForFavoriteBtn: '',
  unfilledIconForFavoriteBtn: '',
  generateBtnIcon: '',
});

export default QuoteContext;
