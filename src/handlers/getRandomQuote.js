const API_URL = 'https://quoteslate.vercel.app/api/quotes/random';

const getRandomQuote = async (setCurrentQuote) => {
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

export default getRandomQuote;
