import { useState } from "react";
import "./App.css";
import MainPage from "./Components/Main";


function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <MainPage />
    </>
  );
}

export default App;
