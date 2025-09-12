import { useContext } from 'react';
import styles from './Quote.module.css';
import QuoteContext from '../../context/QuoteContext';

function Quote() {
  const { currentQuote } = useContext(QuoteContext);
  const { quote, author } = currentQuote;

  return (
    <div className={styles.quoteContainer}>
      <p className={styles.quoteText}>{`"${
        quote === undefined ? 'Click the button to get random quote!' : quote
      }"`}</p>
      <p className={styles.quoteText}>
        © {author === undefined ? 'from admin with love' : author}
      </p>
    </div>
  );
}

export default Quote;
