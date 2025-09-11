import { useState } from 'react';
import { BsChatRightQuote } from 'react-icons/bs';
import { MdFavorite, MdFavoriteBorder } from 'react-icons/md';
import './App.css';
import Quote from './components/Quote/Quote';
import GenerateButton from './components/UI/GenerateButton';
import FavoritesBtn from './components/UI/FavoritesBtn';
import FavoriteQuotes from './components/Quote/FavoriteQuotes';
import QuoteContext from './components/context/QuoteContext';
import getRandomQuote from './handlers/getRandomQuote';
import toggleFavorites from './handlers/toggleFavorites';

function App() {
  const [currentQuote, setCurrentQuote] = useState({});
  const [favorites, setFavorites] = useState([]);

  return (
    <QuoteContext.Provider
      value={{
        currentQuote,
        favorites,
        getRandomQuote,
        toggleFavorites,
        setCurrentQuote,
        setFavorites,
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
          {!!Object.keys(currentQuote).length && <FavoritesBtn />}
        </div>
        <FavoriteQuotes />
      </div>
    </QuoteContext.Provider>
  );
}

export default App;
