import { useState } from 'react';
import './App.css';

function App() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');

  const buttons = ['7', '8', '9', '+', '4', '5', '6', '-', '1', '2', '3', '*', 'C', '0', '=', '/'];

  const handleButtonClick = (value) => {
    if (value === 'C') {
      setExpression('');
      setResult('');
      return;
    }

    if (value === '=') {
      if (!expression) {
        setResult('Error');
        return;
      }

      try {
        // Expression is built only from calculator buttons.
        // eslint-disable-next-line no-new-func
        const evaluatedResult = Function(`return (${expression})`)();
        setResult(String(evaluatedResult));
      } catch (error) {
        setResult('Error');
      }
      return;
    }

    setExpression((prevExpression) => prevExpression + value);
  };

  return (
    <div className="App">
      <h1>React Calculator</h1>
      <input type="text" value={expression} readOnly />
      <div className="result">{result}</div>
      <div className="button-grid">
        {buttons.map((buttonValue) => (
          <button
            key={buttonValue}
            type="button"
            onClick={() => handleButtonClick(buttonValue)}
          >
            {buttonValue}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
