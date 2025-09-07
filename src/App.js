import { useState } from 'react';
import { BsChatRightQuote } from 'react-icons/bs';
import { MdFavorite, MdFavoriteBorder } from 'react-icons/md';
import './App.css';
import Quote from './components/Quote/Quote';
import GenerateButton from './components/UI/GenerateButton';
import FavoritesBtn from './components/UI/FavoritesBtn';
import FavoriteQuotes from './components/Quote/FavoriteQuotes';

const API_URL = 'https://quoteslate.vercel.app/api/quotes/random';

function App() {
  const [currentQuote, setCurrentQuote] = useState({});
  const [favorites, setFavorites] = useState([]);

  const getRandomQuote = async () => {
    const response = await fetch(API_URL);
    const data = await response.json();
    const { id, quote, author } = data;
    const newQuote = {
      id,
      quote,
      author,
      isFavorite: false,
    };
    setCurrentQuote(newQuote);
  };

  const toggleFavorites = (currentQuote) => {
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

  return (
    <div className="App">
      <h1>Random Quotes App</h1>
      <Quote currentQuote={currentQuote} />
      <div className="button-container">
        <GenerateButton onClick={getRandomQuote} icon={<BsChatRightQuote />} />
        {!!Object.keys(currentQuote).length && (
          <FavoritesBtn
            currentQuote={currentQuote}
            favorites={favorites}
            filledIcon={<MdFavorite />}
            unfilledIcon={<MdFavoriteBorder />}
            onClick={() => toggleFavorites(currentQuote)}
          />
        )}
      </div>
      <FavoriteQuotes favorites={favorites} />
    </div>
  );
}

export default App;
