import { useState } from "react";
import { spots } from "./data/spots";
import SpotCard from "./components/SpotCard";
import SpotModal from "./components/SpotModal";

export default function App() {
  const [savedIds, setSavedIds] = useState([]);
  const [selectedSpot, setSelectedSpot] = useState(null);
  const [filterCity, setFilterCity] = useState("Të gjitha");

  const cities = ["Të gjitha", ...new Set(spots.map((s) => s.city))];

  const filteredSpots =
    filterCity === "Të gjitha"
      ? spots
      : spots.filter((s) => s.city === filterCity);

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-zinc-800 sticky top-0 bg-zinc-950/90 backdrop-blur z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-extrabold tracking-tight">
            SP<span className="text-lime-400">O</span>TLY
          </h1>
          <span className="bg-zinc-900 border border-zinc-800 px-4 py-1.5 rounded-full text-sm">
            Të ruajtura: <strong className="text-lime-400">{savedIds.length}</strong>
          </span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-10 space-y-8">
        <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 text-center space-y-4">
          <span className="inline-block text-xs font-semibold tracking-wider text-lime-400 bg-lime-400/10 px-3 py-1 rounded-full">
            KËRKUESI I VENDEVE NË KOSOVË
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            Ku po dalim sot në <span className="text-lime-400">Kosovë?</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Zbuloni kafenetë më ikonike, restorantet tradicionale dhe pamjet panoramike në Kosovë — e ndërtuar me React dhe Tailwind CSS.
          </p>
        </section>

        <div className="flex flex-wrap gap-2">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setFilterCity(city)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition cursor-pointer ${
                filterCity === city
                  ? "bg-lime-400 text-zinc-950"
                  : "bg-zinc-900 text-zinc-300 border border-zinc-800 hover:border-zinc-600"
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSpots.map((spot) => (
            <SpotCard
              key={spot.id}
              spot={spot}
              isSaved={savedIds.includes(spot.id)}
              onToggleSave={toggleSave}
              onOpenDetails={setSelectedSpot}
            />
          ))}
        </section>
      </main>

      <SpotModal spot={selectedSpot} onClose={() => setSelectedSpot(null)} />
    </div>
  );
}