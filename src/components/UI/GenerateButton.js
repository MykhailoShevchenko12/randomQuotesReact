import { useContext } from 'react';
import styles from './GenerateButton.module.css';
import QuoteContext from '../../context/QuoteContext';

function GenerateButton() {
  const {
    getRandomQuote,
    setCurrentQuote,
    generateBtnIcon: QuoteIcon,
  } = useContext(QuoteContext);

  return (
    <button
      className={styles.button}
      onClick={() => getRandomQuote(setCurrentQuote)}
    >
      Get random quote <QuoteIcon />
    </button>
  );
}

export default GenerateButton;
