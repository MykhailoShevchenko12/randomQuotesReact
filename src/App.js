import { useState, useEffect } from 'react';
import { BsChatRightQuote } from 'react-icons/bs';
import { MdFavorite, MdFavoriteBorder } from 'react-icons/md';
import './App.css';
import Quote from './components/Quote/Quote';
import GenerateButton from './components/UI/GenerateButton';
import FavoriteBtn from './components/UI/FavoriteBtn';
import FavoriteQuotes from './components/Quote/FavoriteQuotes';
import QuoteContext from './context/QuoteContext';
import getRandomQuote from './handlers/getRandomQuote';
import toggleFavorites from './handlers/toggleFavorites';
import removeFromFavorites from './handlers/removeFromFavorites';

function App() {
  const [currentQuote, setCurrentQuote] = useState({});
  const [favorites, setFavorites] = useState(() => {
    try {
      const parsedFavorites = localStorage.getItem('favorites');
      return parsedFavorites ? JSON.parse(parsedFavorites) : [];
    } catch (error) {
      console.log('Failed to parse favorites from localStorage: ', error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  return (
    <QuoteContext.Provider
      value={{
        currentQuote,
        favorites,
        setCurrentQuote,
        setFavorites,
        getRandomQuote,
        toggleFavorites,
        removeFromFavorites,
        filledIconForFavoriteBtn: MdFavorite,
        unfilledIconForFavoriteBtn: MdFavoriteBorder,
        generateBtnIcon: BsChatRightQuote,
      }}
    >
      <div className="App">
        <h1>Random Quotes App</h1>
        <Quote />
        <div className="button-container">
          <GenerateButton />
          {!!Object.keys(currentQuote).length && <FavoriteBtn />}
        </div>
        <FavoriteQuotes />
      </div>
    </QuoteContext.Provider>
  );
}

export default App;
