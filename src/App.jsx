
import { useState, useCallback, useEffect } from "react";

export default function App() {
  const [length, setLength] = useState(12);
  const [numberAllowed, setNumberAllowed] = useState(true);
  const [charAllowed, setCharAllowed] = useState(true);
  const [password, setPassword] = useState("");

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*(){}[]<>?";

    for (let i = 0; i < length; i++) {
      pass += str.charAt(Math.floor(Math.random() * str.length));
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  useEffect(() => {
    passwordGenerator();
  }, [passwordGenerator]);

  const copyPassword = () => {
    if (!navigator?.clipboard) {
      // fallback
      const el = document.createElement("textarea");
      el.value = password;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      alert("Password copied!");
      return;
    }
    navigator.clipboard.writeText(password)
      .then(() => alert("Password copied!"))
      .catch(() => alert("Could not copy to clipboard"));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black p-6">
      <div className="w-full max-w-2xl text-center px-4">
        {/* Heading */}
        <h1 className="text-5xl font-extrabold text-white mb-8 drop-shadow-xl tracking-wider uppercase">
           Password Generator
        </h1>

        {/* Card */}
        <div className="bg-gray-900/60 backdrop-blur-md border border-gray-800 rounded-3xl shadow-2xl p-8">
          {/* Password display */}
          <div className="flex items-center mb-6 bg-black/40 border border-gray-700 rounded-2xl overflow-hidden">
            <input
              type="text"
              value={password}
              readOnly
              className="w-full text-green-400 bg-transparent py-4 px-6 text-xl tracking-widest outline-none font-semibold"
            />
            <button
              onClick={copyPassword}
              className="bg-blue-600 hover:bg-blue-500 px-6 py-4 text-white font-semibold transition-all"
            >
              Copy
            </button>
          </div>

          {/* Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2 text-left">
              <label className="text-gray-300 font-medium text-lg">Password Length: <span className="text-white font-bold">{length}</span></label>
              <input
                type="range"
                min={6}
                max={40}
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
                className="w-full mt-3 accent-blue-600 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between bg-gray-800/40 p-4 rounded-xl border border-gray-700">
              <div>
                <div className="text-gray-300 font-medium">Include Numbers</div>
                <div className="text-sm text-gray-400">0-9 digits</div>
              </div>
              <input
                type="checkbox"
                checked={numberAllowed}
                onChange={() => setNumberAllowed((p) => !p)}
                className="w-6 h-6 accent-green-500 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between bg-gray-800/40 p-4 rounded-xl border border-gray-700">
              <div>
                <div className="text-gray-300 font-medium">Include Symbols</div>
                <div className="text-sm text-gray-400">!@#$% etc.</div>
              </div>
              <input
                type="checkbox"
                checked={charAllowed}
                onChange={() => setCharAllowed((p) => !p)}
                className="w-6 h-6 accent-pink-500 cursor-pointer"
              />
            </div>

            <div className="md:col-span-2">
              <button
                onClick={passwordGenerator}
                className="w-full py-4 bg-green-600 hover:bg-green-500 text-white text-xl font-bold rounded-2xl shadow-lg transition-transform transform hover:scale-105"
              >
                Generate Password
              </button>
            </div>
          </div>

         
          <div className="mt-6 text-sm text-gray-400">
            Tip: Increase length and enable numbers & symbols for stronger passwords.
          </div>
        </div>

       
        <div className="mt-6 text-xs text-gray-500">
          Built with React • TailwindCSS
        </div>
      </div>
    </div>
  );
}
