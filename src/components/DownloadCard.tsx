import type { DownloadItem } from "@/lib/downloads";

function FileIcon({ muted = false }: { muted?: boolean }) {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden
      className={`transition-transform duration-500 group-hover:-translate-y-1 motion-reduce:transform-none ${
        muted ? "text-stone/40" : "text-forest"
      }`}
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M12 18v-6" />
      <path d="m9 15 3 3 3-3" />
    </svg>
  );
}

export default function DownloadCard({ item }: { item: DownloadItem }) {
  const available = Boolean(item.file);

  const body = (
    <>
      <div className="flex items-start justify-between">
        <FileIcon muted={!available} />
        <span
          className={`border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] ${
            available
              ? "border-forest/20 text-forest/70"
              : "border-line text-stone/50"
          }`}
        >
          {available ? item.format : "Coming Soon"}
        </span>
      </div>
      <p
        className={`mt-6 text-[10px] font-medium uppercase tracking-[0.2em] ${
          available ? "text-forest/70" : "text-stone/60"
        }`}
      >
        {item.brand}
      </p>
      <h3
        className={`mt-1.5 font-serif text-xl leading-snug ${
          available ? "text-forest" : "text-stone/60"
        }`}
      >
        {item.title}
      </h3>
      <p
        className={`mt-3 flex-1 text-sm leading-relaxed ${
          available ? "text-stone" : "text-stone/50"
        }`}
      >
        {item.description}
      </p>
      <span
        className={`mt-6 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] ${
          available ? "text-forest" : "text-stone/40"
        }`}
      >
        {available ? (
          <>
            Download
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </>
        ) : (
          "Not Yet Available"
        )}
      </span>
    </>
  );

  if (available) {
    return (
      <a
        href={item.file}
        download
        className="group flex flex-col border border-line bg-ivory p-7 transition-all duration-500 hover:-translate-y-1 hover:border-forest/30 hover:shadow-[0_20px_44px_-20px_rgba(14,36,26,0.4)] motion-reduce:transform-none"
      >
        {body}
      </a>
    );
  }

  return (
    <div
      aria-disabled
      className="flex flex-col border border-dashed border-line bg-cream p-7"
    >
      {body}
    </div>
  );
}
