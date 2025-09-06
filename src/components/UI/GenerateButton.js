import styles from './GenerateButton.module.css';

function GenerateButton({ onClick, icon }) {
  return (
    <button className={styles.button} onClick={onClick}>
      Get random quote {icon}
    </button>
  );
}

export default GenerateButton;
