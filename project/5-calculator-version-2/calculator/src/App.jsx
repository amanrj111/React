import styles from "./App.module.css";
import ButtonContainer from "./components/ButtonsContainer.jsx";
import Display from "./components/Display.jsx"
import { useState } from "react";

function App() {
let [calVal, setCalVal] = useState("");



  return (
    <div className={styles.calculator}>
      <Display displayValue={calVal}></Display>
      <ButtonContainer></ButtonContainer>
    </div>
  );
}

export default App;
