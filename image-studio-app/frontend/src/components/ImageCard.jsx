// src/components/ImageCard.jsx
export default function ImageCard({ image, onClick }) {
  return (
    <button
      onClick={onClick}
      className="relative group overflow-hidden rounded-xl bg-slate-900 border border-slate-800 hover:border-violet-400 transition"
    >
      <img
        src={image.url}
        alt={image.prompt}
        className="w-full h-40 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
      <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center text-xs text-slate-200">
        <span className="truncate">{image.prompt}</span>
      </div>
    </button>
  );
}
