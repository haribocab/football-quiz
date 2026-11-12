import { useState } from 'react';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [friendliness, setFriendliness] = useState("middle");
  const [style, setStyle] = useState("natural");
  const [tone, setTone] = useState("neutral");

  const apiEnd = import.meta.env.VITE_API_URL;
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
        body: JSON.stringify({
          text,
          friendliness,
          style,
          tone
        }),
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
  <div className="min-h-screen bg-stone-200 px-4 py-10 flex items-center justify-center">

    {/* Body */}
    <div className="w-full max-w-md rounded-[2rem] bg-slate-700 p-6 shadow-2xl border-b-8 border-slate-900">

      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">
            Emoji de Friendly
          </h1>
          <p className="mt-1 text-xs text-slate-300">
            Mach deine Nachrichten freundlicher – mit Emojis!
          </p>
        </div>

        <span className="text-2xl">✦</span>
      </div>

      {/* Input Display */}
      <div className="mb-6 rounded-xl bg-[#C9DDC6] p-4 shadow-inner">
        <label className="mb-2 block text-xs font-bold tracking-widest text-[#536A57]">
          INPUT
        </label>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your message here..."
          rows={4}
          className="w-full resize-none bg-transparent text-lg text-[#273B30] placeholder-[#819A84] outline-none"
        />
      </div>

      {/* Friendliness Keys */}
      <div className="mb-5">
        <h3 className="mb-2 text-xs font-bold tracking-widest text-slate-300">
          FRIENDLINESS
        </h3>

        <div className="grid grid-cols-3 gap-3">
          {["low", "middle", "high"].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setFriendliness(option)}
              className={`rounded-xl py-3 text-sm font-semibold capitalize transition active:translate-y-1 ${
                friendliness === option
                  ? "bg-amber-300 text-slate-900 shadow-inner"
                  : "bg-slate-500 text-white shadow-[0_4px_0_#334155] hover:bg-slate-400"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Emoji Style Keys */}
      <div className="mb-5">
        <h3 className="mb-2 text-xs font-bold tracking-widest text-slate-300">
          EMOJI STYLE
        </h3>

        <div className="grid grid-cols-3 gap-3">
          {["cool", "natural", "warm"].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setStyle(option)}
              className={`rounded-xl py-3 text-sm font-semibold capitalize transition active:translate-y-1 ${
                style === option
                  ? "bg-amber-300 text-slate-900 shadow-inner"
                  : "bg-slate-500 text-white shadow-[0_4px_0_#334155] hover:bg-slate-400"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Tone Keys */}
      <div className="mb-6">
        <h3 className="mb-2 text-xs font-bold tracking-widest text-slate-300">
          TONE
        </h3>

        <div className="grid grid-cols-3 gap-3">
          {["polite", "neutral", "casual"].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setTone(option)}
              className={`rounded-xl py-3 text-sm font-semibold capitalize transition active:translate-y-1 ${
                tone === option
                  ? "bg-amber-300 text-slate-900 shadow-inner"
                  : "bg-slate-500 text-white shadow-[0_4px_0_#334155] hover:bg-slate-400"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Transform Key */}
      <button
        onClick={handleTransform}
        disabled={loading || !text.trim()}
        className="mb-6 w-full rounded-xl bg-amber-300 py-4 text-base font-bold text-slate-900 shadow-[0_5px_0_#b45309] transition hover:bg-amber-200 active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Converting..." : "✦ Make Friendly"}
      </button>

      {/* Result Display */}
      <div className="rounded-xl bg-[#C9DDC6] p-4 shadow-inner">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-xs font-bold tracking-widest text-[#536A57]">
            RESULT
          </h3>

          {result && (
            <button
              type="button"
              onClick={() => navigator.clipboard.writeText(result)}
              className="text-xs font-bold text-[#536A57] hover:text-[#273B30]"
            >
              COPY
            </button>
          )}
        </div>

        <textarea
          value={result || ""}
          readOnly
          rows={3}
          placeholder="Your result appears here..."
          className="w-full resize-none bg-transparent text-lg text-[#273B30] placeholder-[#819A84] outline-none"
        />
      </div>

      {/* Footer */}
      <p className="mt-5 text-center text-[10px] tracking-widest text-slate-400">
        EMOJI DE FRIENDLY · 2026
      </p>

    </div>
  </div>
);
}

export default App;