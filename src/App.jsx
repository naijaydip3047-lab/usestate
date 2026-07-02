import { useState } from 'react';

function App() {
  const [counter, setCounter] = useState(0);
  const increment = () => {
    setCounter(counter +1);
    console.log(counter);
  }

  function handleIncrement() {
    setCounter(counter + 1);
    console.log(counter);
  }

  function handleDecrement() {
    setCounter(counter - 1);
    console.log(counter);
  }

  function handleReset() {
    setCounter(0);
    console.log(counter);
  }
  return (
    <div>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
      <button onClick={handleReset}>Reset</button>
      <p>This is my counter: {counter}</p>
    </div>
  );
} 

export default App;