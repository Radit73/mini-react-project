import { useState } from "react";

function Calculator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  const handleInput = (value) => setInput(input + value);
  const clearInput = () => {
    setInput("");
    setResult(null);
  };
  const calculate = () => {
    try {
      setResult(eval(input)); // ⚠️ hanya untuk demo
    } catch {
      setResult("Error");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-base-200">
      <div className="card w-80 bg-base-100 shadow-xl p-6">
        <h2 className="text-xl font-bold text-center mb-4">Kalkulator 🧮</h2>

        <div className="mockup-code mb-4 p-4">
          <pre data-prefix=">"><code>Input: {input || "0"}</code></pre>
          <pre data-prefix="="><code>Hasil: {result !== null ? result : "..."}</code></pre>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-2">
          {[1,2,3,4,5,6,7,8,9,0].map((num) => (
            <button
              key={num}
              onClick={() => handleInput(num.toString())}
              className="btn btn-outline"
            >
              {num}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-2 mb-2">
          <button onClick={() => handleInput("+")} className="btn btn-accent">+</button>
          <button onClick={() => handleInput("-")} className="btn btn-accent">-</button>
          <button onClick={() => handleInput("*")} className="btn btn-accent">×</button>
          <button onClick={() => handleInput("/")} className="btn btn-accent">÷</button>
        </div>

        <div className="flex gap-2">
          <button onClick={clearInput} className="btn btn-error flex-1">C</button>
          <button onClick={calculate} className="btn btn-success flex-1">=</button>
        </div>
      </div>
    </div>
  );
}

export default Calculator;
