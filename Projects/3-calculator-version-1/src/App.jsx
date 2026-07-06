import styles from './App.module.css'
import Display from "./component/Display.jsx";
import ButtonsContainer from "./component/ButtonsContainer.jsx";
import { useState } from 'react';
function App() {
  const [calVal, setCalVal] = useState("");   
  const onButtonClick = (buttonText) => {
    if(buttonText === 'C'){
      setCalVal("");
    }
    else if(buttonText === '='){
      const result = eval(calVal);
      setCalVal(result);
    }
    else{
      const newCalVal = calVal + buttonText;
      setCalVal(newCalVal);
    }
  };


  return (
    <div className={styles.calculator}>
      <Display displayValue={calVal} />
      <ButtonsContainer onButtonClick={onButtonClick} />
    </div>
  )
}

export default App;
