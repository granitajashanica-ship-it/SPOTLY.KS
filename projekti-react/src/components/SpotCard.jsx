export default function SpotCard({ spot, isSaved, onToggleSave, onOpenDetails }) {
  return (
    <article className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col hover:border-lime-400/50 transition">
      <div className="relative h-52">
        <img
          src={spot.image}
          alt={spot.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="bg-black/70 text-white text-xs px-2.5 py-1 rounded-full">
            {spot.city}
          </span>
          <span className="bg-black/70 text-white text-xs px-2.5 py-1 rounded-full">
            {spot.category}
          </span>
        </div>

        <button
          onClick={() => onToggleSave(spot.id)}
          className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
            isSaved
              ? "bg-lime-400 text-black"
              : "bg-black/70 text-white hover:bg-black"
          }`}
        >
          {isSaved ? "U ruajt" : "Ruaj"}
        </button>

        <span className="absolute bottom-3 left-3 bg-black/75 text-yellow-400 text-xs font-semibold px-2.5 py-1 rounded-full">
          ★ {spot.rating}
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1 gap-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold text-white">{spot.name}</h3>
          <span className="text-lime-400 text-xs font-semibold whitespace-nowrap">
            {spot.price}
          </span>
        </div>

        <p className="text-zinc-400 text-sm line-clamp-2">{spot.description}</p>

        <div className="text-xs text-zinc-400 bg-zinc-950/60 p-3 rounded-xl space-y-1">
          <p className="text-sky-400 font-medium">{spot.distance}</p>
          <p>{spot.car} • {spot.walk}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {spot.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-zinc-800 text-zinc-300 px-2.5 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-2 flex gap-2">
          <button
            onClick={() => onOpenDetails(spot)}
            className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium py-2 rounded-xl transition cursor-pointer"
          >
            Detajet
          </button>
          <a
            href={spot.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex-1 bg-lime-400 hover:bg-lime-300 text-zinc-950 text-sm font-semibold py-2 rounded-xl text-center transition"
          >
            Google Maps
          </a>
        </div>
      </div>
    </article>
  );
}