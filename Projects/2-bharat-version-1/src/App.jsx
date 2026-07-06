import ClockHeading from "./component/ClockHeading";
import ClockSlogan from "./component/ClockSlogan";
import CurrentTime from "./component/CurrentTime";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App(){
  return (
    <div>
      <ClockHeading />
      <ClockSlogan />
      <CurrentTime />
      <h1>hi</h1>
    </div>
    
  )
}

export default App; 