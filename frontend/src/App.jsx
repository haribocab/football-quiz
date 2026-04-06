import { useState } from 'react';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTransform = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3001/api/friendly-transform', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      const data = await response.json();
      setResult(data.result);
    } catch (error) {
      alert('Request error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>✨ Emoji Friendly</h1>
      <textarea 
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your message hier"
      />
      <button onClick={handleTransform} disabled={loading || !text}>
        {loading ? 'Converting...' : 'Make your message frendly'}
      </button>

      {result && (
        <div className="result-box">
          <h3>Result</h3>
          <p>{result}</p>
        </div>
      )}
    </div>
  );
}

export default App;