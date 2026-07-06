import styles from "./ButtonsContainer.module.css";
const ButtonsContainer = ({ onButtonClick }) => {
  const buttonsNames = ['C','1','2','+','3','4','-','5','6','*','7','8','/','=','9','0','.' ];
  return (<div className={styles['button_container']}>
    {buttonsNames.map(buttonsName => {
      return <button className={styles.button} key={buttonsName} onClick={() =>onButtonClick(buttonsName)}>
        {buttonsName}
      </button>
    })}
  </div>
  )
};
        
export default ButtonsContainer;