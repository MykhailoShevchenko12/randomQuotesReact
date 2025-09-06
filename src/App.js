import { useState, useEffect } from 'react';
import { BsChatRightQuote } from 'react-icons/bs';
import { MdFavorite, MdFavoriteBorder } from 'react-icons/md';
import './App.css';
import Quote from './components/Quote/Quote';
import GenerateButton from './components/UI/GenerateButton';
import FavoritesBtn from './components/UI/FavoritesBtn';
import FavoriteQuotes from './components/Quote/FavoriteQuotes';

const API_URL = 'https://quoteslate.vercel.app/api/quotes/random';

function App() {
  const [randomQuote, setRandomQuote] = useState({});
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    getRandomQuote();
  }, []);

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
    setRandomQuote(newQuote);
  };

  const toggleFavorites = (currentQuote) => {
    setRandomQuote((quote) => ({ ...quote, isFavorite: !quote.isFavorite }));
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
      <Quote randomQuote={randomQuote} />
      <div className="button-container">
        <GenerateButton onClick={getRandomQuote} icon={<BsChatRightQuote />} />
        <FavoritesBtn
          randomQuote={randomQuote}
          favorites={favorites}
          filledIcon={<MdFavorite />}
          unfilledIcon={<MdFavoriteBorder />}
          onClick={() => toggleFavorites(randomQuote)}
        />
      </div>
      <FavoriteQuotes favorites={favorites} />
    </div>
  );
}

export default App;
