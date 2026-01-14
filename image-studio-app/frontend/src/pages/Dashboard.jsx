// src/pages/Dashboard.jsx
import { useState } from "react";
import { generateImage, editImage } from "../api/imageApi";

const MODELS = [
  { id: "flux-2-flex", label: "Flux 2 Flex (dummy)" },
  { id: "seedream-v4.5", label: "SeeDream v4.5" },
];

const ASPECTS = [
  { id: "1:1", label: "1:1" },
  { id: "16:9", label: "16:9" },
  { id: "3:4", label: "3:4" },
];

const SIZES = [
  { id: "512x512", label: "512 x 512" },
  { id: "768x768", label: "768 x 768" },
  { id: "1024x1024", label: "1024 x 1024" },
];

export default function Dashboard({ user }) {
  const [model, setModel] = useState(MODELS[0].id);
  const [aspectRatio, setAspectRatio] = useState(ASPECTS[0].id);
  const [size, setSize] = useState(SIZES[2].id);
  const [prompt, setPrompt] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  const [activeImage, setActiveImage] = useState(null);
  const [editing, setEditing] = useState(false);
  const [editPrompt, setEditPrompt] = useState("");
  const [editLoading, setEditLoading] = useState(false);

  async function handleGenerate() {
    if (!prompt.trim()) return;

    setLoading(true);
    setProgress(0);
    setError("");

    const interval = setInterval(() => {
      setProgress((p) => (p >= 90 ? 90 : p + 5));
    }, 200);

    try {
      const img = await generateImage({ model, aspectRatio, size, prompt });
      clearInterval(interval);
      setProgress(100);
      setImages((prev) => [img, ...prev]);
    } catch (e) {
      clearInterval(interval);
      setError(e.message);
    } finally {
      setTimeout(() => {
        setLoading(false);
        setProgress(0);
      }, 500);
    }
  }

  async function handleApplyEdit() {
    if (!activeImage || !editPrompt.trim()) return;
    setEditLoading(true);
    try {
      const updated = await editImage({
        image: activeImage.url,
        prompt: editPrompt,
      });
      const newImg = {
        ...activeImage,
        url: updated.url,
        prompt: updated.prompt,
      };
      setActiveImage(newImg);
      setImages((prev) =>
        prev.map((img) => (img.id === activeImage.id ? newImg : img))
      );
      setEditing(false);
      setEditPrompt("");
    } catch (e) {
      alert(e.message);
    } finally {
      setEditLoading(false);
    }
  }

  function handleDownloadJpg(image) {
    const link = document.createElement("a");
    link.href = image.url.replace("image/png", "image/jpeg");
    link.download = "generation.jpg";
    link.click();
  }

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden">
      {/* glowing background */}
      <div className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl" />

      {/* layout */}
      <aside className="relative z-10 w-80 border-r border-slate-800/80 bg-slate-950/70 backdrop-blur-md p-4 space-y-6">
        {/* advanced header with bullets */}
        <div className="rounded-xl bg-slate-900/80 border border-slate-800 px-3 py-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">
              Logged in as{" "}
              <span className="text-violet-300 font-medium">{user.email}</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300 border border-emerald-400/40">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Live
            </span>
          </div>

          <ul className="mt-1 text-[11px] text-slate-300 space-y-1 list-disc list-inside">
            <li>Current model: {MODELS.find((m) => m.id === model)?.label}</li>
            <li>Best results with 10–40 word descriptive prompts.</li>
            <li>Supports square, cinematic, and portrait aspect ratios.</li>
          </ul>
        </div>

        {/* model buttons */}
        <section>
          <p className="text-xs uppercase text-slate-400 mb-2 tracking-[0.2em]">
            Model
          </p>
          <div className="space-y-2">
            {MODELS.map((m) => (
              <button
                key={m.id}
                onClick={() => setModel(m.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm border transition
                ${
                  model === m.id
                    ? "bg-violet-600 border-violet-400 text-white shadow-[0_0_18px_rgba(129,140,248,0.6)]"
                    : "bg-slate-900/70 border-slate-700 text-slate-200 hover:bg-slate-800/80 hover:border-violet-500/60"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </section>

        {/* aspect ratio */}
        <section>
          <p className="text-xs uppercase text-slate-400 mb-2 tracking-[0.2em]">
            Aspect ratio
          </p>
          <div className="flex gap-2">
            {ASPECTS.map((a) => (
              <button
                key={a.id}
                onClick={() => setAspectRatio(a.id)}
                className={`flex-1 py-1.5 rounded-md text-xs border transition
                ${
                  aspectRatio === a.id
                    ? "bg-violet-600 border-violet-400 text-white"
                    : "bg-slate-900/70 border-slate-700 text-slate-200 hover:bg-slate-800/80 hover:border-violet-500/60"
                }`}
              >
                {a.label}
              </button>
            ))}
          </div>
        </section>

        {/* size */}
        <section>
          <p className="text-xs uppercase text-slate-400 mb-2 tracking-[0.2em]">
            Size
          </p>
          <div className="flex flex-wrap gap-2">
            {SIZES.map((s) => (
              <button
                key={s.id}
                onClick={() => setSize(s.id)}
                className={`flex-1 py-1.5 rounded-md text-xs border transition
                ${
                  size === s.id
                    ? "bg-violet-600 border-violet-400 text-white"
                    : "bg-slate-900/70 border-slate-700 text-slate-200 hover:bg-slate-800/80 hover:border-violet-500/60"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </section>

        {/* prompt */}
        <section className="space-y-2">
          <label className="text-xs uppercase text-slate-400 tracking-[0.2em]">
            Prompt
          </label>
          <textarea
            className="w-full h-28 rounded-lg bg-slate-900/70 border border-slate-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 resize-none"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Cyberpunk Mumbai street at night, heavy rain, neon Hindi signs, reflections on wet road, wide‑angle shot"
          />
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full rounded-lg bg-violet-600 py-2 text-sm font-medium hover:bg-violet-500 disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_0_18px_rgba(129,140,248,0.7)]"
          >
            {loading ? "Generating..." : "Generate Image"}
          </button>
          {error && <p className="text-xs text-red-400">• {error}</p>}
        </section>
      </aside>

      {/* gallery */}
      <main className="relative z-10 flex-1 p-6">
        <div className="flex justify-between text-sm mb-4">
          <h2 className="font-semibold tracking-wide text-slate-50">
            Gallery
          </h2>
          <span className="text-slate-400">
            {images.length} generation{images.length === 1 ? "" : "s"}
          </span>
        </div>

        {images.length === 0 ? (
          <p className="mt-40 text-center text-slate-500 text-sm">
            Start by entering a prompt on the left and clicking{" "}
            <span className="text-violet-400">Generate Image</span>.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {images.map((img) => (
              <figure
                key={img.id}
                className="group rounded-2xl overflow-hidden bg-slate-900/80 border border-slate-800 hover:border-violet-500/70 hover:shadow-[0_0_25px_rgba(129,140,248,0.4)] transition cursor-pointer"
                onClick={() => {
                  setActiveImage(img);
                  setEditing(false);
                  setEditPrompt("");
                }}
              >
                <div className="relative">
                  <img
                    src={img.url}
                    alt={img.prompt}
                    className="w-full aspect-square object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
                </div>
                <figcaption className="p-3 text-xs text-slate-300 line-clamp-2">
                  {img.prompt}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </main>

      {/* image modal with Edit + Download JPG */}
      {activeImage && (
        <div
          className="fixed inset-0 z-40 bg-black/70 flex items-center justify-center"
          onClick={() => {
            setActiveImage(null);
            setEditing(false);
            setEditPrompt("");
          }}
        >
          <div
            className="bg-slate-900 rounded-xl border border-slate-700 max-w-5xl w-full mx-4 p-4 md:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-3">
              <div>
                <div className="text-[11px] text-slate-400">Model</div>
                <div className="text-xs font-semibold text-slate-100">
                  {activeImage.model}
                </div>
              </div>
              <button
                className="text-slate-400 hover:text-slate-100 text-lg"
                onClick={() => {
                  setActiveImage(null);
                  setEditing(false);
                  setEditPrompt("");
                }}
              >
                ✕
              </button>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <img
                  src={activeImage.url}
                  alt={activeImage.prompt}
                  className="w-full max-h-[70vh] object-contain rounded"
                />
              </div>

              <div className="w-full md:w-64 flex flex-col gap-3">
                <div className="text-[11px] text-slate-300 bg-slate-800/80 p-2 rounded">
                  {activeImage.prompt}
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => setEditing((v) => !v)}
                    className="w-full py-1.5 text-xs rounded bg-violet-600 hover:bg-violet-500"
                  >
                    {editing ? "Close edit panel" : "Edit via prompt"}
                  </button>
                  <button
                    onClick={() => handleDownloadJpg(activeImage)}
                    className="w-full py-1.5 text-xs rounded border border-slate-600 hover:border-slate-300"
                  >
                    Download JPG
                  </button>
                </div>

                {editing && (
                  <div className="mt-1 space-y-2">
                    <textarea
                      className="w-full h-20 text-[11px] rounded bg-slate-900/80 border border-slate-700 px-2 py-1 outline-none focus:ring-1 focus:ring-violet-500"
                      placeholder='Describe how to edit this image (e.g. "add a red car", "remove people from the street").'
                      value={editPrompt}
                      onChange={(e) => setEditPrompt(e.target.value)}
                    />
                    <button
                      onClick={handleApplyEdit}
                      disabled={editLoading}
                      className="w-full py-1.5 text-xs rounded bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60"
                    >
                      {editLoading ? "Applying edit..." : "Apply edit"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AI loading overlay */}
      {loading && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/70 backdrop-blur">
          <div className="relative w-80 rounded-3xl bg-slate-900/90 border border-violet-500/40 p-6 shadow-[0_0_40px_rgba(129,140,248,0.5)]">
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-r from-violet-500/30 via-fuchsia-500/30 to-sky-500/30 blur-xl opacity-60" />
            <div className="relative space-y-4">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400 text-center">
                Generating with AI
              </p>

              <div className="flex justify-center">
                <div className="relative h-16 w-16">
                  <div className="absolute inset-0 rounded-full border border-violet-500/60 animate-spin-slow" />
                  <div className="absolute inset-3 rounded-full border border-fuchsia-500/50 animate-spin-slow-reverse" />
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(129,140,248,0.9)]" />
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-fuchsia-400 shadow-[0_0_12px_rgba(244,114,182,0.9)]" />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Thinking up pixels...</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-400 transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <p className="text-[11px] text-slate-500 text-center">
                This may take a few seconds. Sit back while the model paints
                your idea.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
