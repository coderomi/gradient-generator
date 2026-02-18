import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const tailwindColors = {
  red: [
    "#fef2f2","#fee2e2","#fecaca","#fca5a5",
    "#f87171","#ef4444","#dc2626","#b91c1c","#991b1b"
  ],
  blue: [
    "#eff6ff","#dbeafe","#bfdbfe","#93c5fd",
    "#60a5fa","#3b82f6","#2563eb","#1d4ed8","#1e40af"
  ],
  green: [
    "#f0fdf4","#dcfce7","#bbf7d0","#86efac",
    "#4ade80","#22c55e","#16a34a","#15803d","#166534"
  ],
  purple: [
    "#faf5ff","#f3e8ff","#e9d5ff","#d8b4fe",
    "#c084fc","#a855f7","#9333ea","#7e22ce","#6b21a8"
  ],
};

const App = () => {
  const [num, setNum] = useState(12);
  const [type, setType] = useState("linear");
  const [mode, setMode] = useState("gradient"); // NEW
  const [gradients, setGradients] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const getHexColorCode = () => {
    const random = Math.floor(Math.random() * 16777215);
    return `#${random.toString(16).padStart(6, "0")}`;
  };

  const generateGradient = () => {
    const arr = [];

    for (let i = 0; i < num; i++) {
      const c1 = getHexColorCode();
      const c2 = getHexColorCode();
      const deg = Math.floor(Math.random() * 360);

      if (type === "linear") {
        arr.push({
          gradient: `linear-gradient(${deg}deg, ${c1}, ${c2})`,
          css: `background: linear-gradient(${deg}deg, ${c1}, ${c2});`,
        });
      } else {
        arr.push({
          gradient: `radial-gradient(circle, ${c1}, ${c2})`,
          css: `background: radial-gradient(circle, ${c1}, ${c2});`,
        });
      }
    }

    setGradients(arr);
  };

  const onCopy = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied!");
  };

  const addFavorite = (item) => {
    setFavorites([...favorites, item]);
    toast.success("Saved locally");
  };

  const removeFavorite = (index) => {
    setFavorites(favorites.filter((_, i) => i !== index));
  };

  const clearAll = () => {
    setFavorites([]);
    toast.info("All favorites removed");
  };

  useEffect(() => {
    if (mode === "gradient") {
      generateGradient();
    }
  }, [num, type, mode]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-purple-100 py-10">
      <div className="w-11/12 max-w-7xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between gap-4">
          <h1 className="text-3xl font-bold">
            ✨ Color & Gradient Tool
          </h1>

          <div className="flex gap-3 bg-white p-3 rounded-xl shadow">

            <select
              value={mode}
              className="border rounded px-3 py-2"
              onChange={(e) => setMode(e.target.value)}
            >
              <option value="gradient">Gradient</option>
              <option value="tailwind">Tailwind Colors</option>
            </select>

            {mode === "gradient" && (
              <>
                <input
                  type="number"
                  min="1"
                  max="40"
                  value={num}
                  className="border rounded px-3 py-2 w-[90px]"
                  onChange={(e) => setNum(Number(e.target.value))}
                />

                <select
                  value={type}
                  className="border rounded px-3 py-2"
                  onChange={(e) => setType(e.target.value)}
                >
                  <option value="linear">Linear</option>
                  <option value="radial">Radial</option>
                </select>

                <button
                  onClick={generateGradient}
                  className="px-5 py-2 bg-indigo-500 text-white rounded"
                >
                  Generate
                </button>
              </>
            )}
          </div>
        </div>

        {/* Layout */}
        <div className="flex flex-col lg:flex-row gap-8">

          <div className="flex-1">

            {mode === "gradient" && (
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                {gradients.map((item, index) => (
                  <div
                    key={index}
                    className="h-[180px] rounded-xl relative shadow group"
                    style={{ background: item.gradient }}
                  >
                    <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition">
                      <button
                        onClick={() => onCopy(item.css)}
                        className="bg-white px-3 py-1 rounded text-xs"
                      >
                        COPY
                      </button>

                      <button
                        onClick={() => addFavorite(item)}
                        className="bg-yellow-300 px-3 py-1 rounded text-xs"
                      >
                        SAVE
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {mode === "tailwind" && (
              <div className="bg-white p-5 rounded-xl shadow">
                <h2 className="text-2xl font-bold mb-5">
                  🎨 Tailwind Colors
                </h2>

                {Object.entries(tailwindColors).map(([name, shades]) => (
                  <div key={name} className="mb-6">
                    <h3 className="font-semibold capitalize mb-2">
                      {name}
                    </h3>

                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                      {shades.map((color, index) => (
                        <div
                          key={index}
                          onClick={() => onCopy(color)}
                          className="h-16 rounded cursor-pointer flex items-end justify-center text-xs text-white font-semibold"
                          style={{ background: color }}
                        >
                          {color}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
          <aside className="w-full lg:w-[320px] bg-white rounded-xl shadow p-5 h-fit lg:sticky lg:top-6">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xl font-bold">
                ⭐ Saved Gradients
              </h2>

              {favorites.length > 0 && (
                <button
                  onClick={clearAll}
                  className="text-xs bg-red-500 text-white px-3 py-1 rounded"
                >
                  Clear All
                </button>
              )}
            </div>

            {favorites.length === 0 ? (
              <p className="text-sm text-gray-400">
                No saved gradients yet.
              </p>
            ) : (
              <div className="space-y-4 max-h-[500px] overflow-y-auto">
                {favorites.map((item, index) => (
                  <div
                    key={index}
                    className="h-[90px] rounded-lg relative"
                    style={{ background: item.gradient }}
                  >
                    <button
                      onClick={() => removeFavorite(index)}
                      className="absolute bottom-1 right-1 bg-red-500 text-white px-2 py-1 rounded text-xs"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </aside>

        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default App;
