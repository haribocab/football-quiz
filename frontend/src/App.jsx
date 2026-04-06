import { useState } from 'react';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const apiEnd = import.meta.env.VITE_API_ENDPOINT;
  const apiKey = import.meta.env.VITE_API_KEY;

  const handleTransform = async () => {
    setLoading(true);
    try {
      const response = await fetch(apiEnd, {
        method: 'POST',
        headers: { 
        'Content-Type': 'application/json',
        'x-api-key': apiKey
      },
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