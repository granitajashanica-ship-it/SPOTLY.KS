export default function SpotModal({ spot, onClose }) {
  if (!spot) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-lg w-full overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56">
          <img
            src={spot.image}
            alt={spot.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-black/70 hover:bg-black text-white px-3 py-1 rounded-full text-sm cursor-pointer"
          >
            Mbyll ✕
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <p className="text-xs text-lime-400 font-semibold">
              {spot.city} • {spot.category}
            </p>
            <h2 className="text-2xl font-bold mt-1">{spot.name}</h2>
          </div>

          <p className="text-zinc-300 text-sm">{spot.description}</p>

          <div className="grid grid-cols-2 gap-3 text-sm bg-zinc-950 p-3 rounded-xl">
            <div>
              <span className="text-zinc-500 text-xs block">ÇMIMI</span>
              <strong>{spot.price}</strong>
            </div>
            <div>
              <span className="text-zinc-500 text-xs block">VLERËSIMI</span>
              <strong>★ {spot.rating}</strong>
            </div>
          </div>

          <a
            href={spot.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="block w-full bg-lime-400 hover:bg-lime-300 text-zinc-950 font-semibold py-2.5 rounded-xl text-center transition"
          >
            ↗ Hape në Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}