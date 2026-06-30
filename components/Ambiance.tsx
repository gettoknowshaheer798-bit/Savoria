function FlameIcon() {
  return (
    <svg viewBox="0 0 100 100" className="h-16 w-16" aria-hidden="true">
      <path
        d="M50 8 C35 28 28 42 28 58 C28 76 38 90 50 90 C62 90 72 76 72 58 C72 48 67 40 60 32 C61 44 55 50 50 50 C44 50 42 44 46 36 C42 38 38 44 38 52 C38 64 44 72 50 72 C56 72 60 66 58 58 C63 62 65 68 65 58 C65 36 58 18 50 8 Z"
        fill="currentColor"
      />
    </svg>
  );
}

function GrapesIcon() {
  return (
    <svg viewBox="0 0 100 100" className="h-16 w-16" aria-hidden="true">
      <path d="M48 10 L52 10 L50 28 Z" fill="currentColor" />
      <circle cx="50" cy="38" r="10" fill="currentColor" />
      <circle cx="38" cy="50" r="10" fill="currentColor" />
      <circle cx="62" cy="50" r="10" fill="currentColor" />
      <circle cx="32" cy="64" r="10" fill="currentColor" />
      <circle cx="50" cy="64" r="10" fill="currentColor" />
      <circle cx="68" cy="64" r="10" fill="currentColor" />
      <circle cx="41" cy="78" r="10" fill="currentColor" />
      <circle cx="59" cy="78" r="10" fill="currentColor" />
    </svg>
  );
}

function FishIcon() {
  return (
    <svg viewBox="0 0 100 100" className="h-16 w-16" aria-hidden="true">
      <path
        d="M12 50 C28 32 52 28 70 38 L90 26 L82 50 L90 74 L70 62 C52 72 28 68 12 50 Z"
        fill="currentColor"
      />
      <circle cx="30" cy="46" r="3" fill="#F4E9CF" />
    </svg>
  );
}

const panels = [
  { label: "The Hearth", bg: "bg-terracotta", Icon: FlameIcon },
  { label: "The Cellar", bg: "bg-cobalt", Icon: GrapesIcon },
  { label: "The Catch", bg: "bg-campari", Icon: FishIcon },
];

export default function Ambiance() {
  return (
    <section className="grid grid-cols-1 border-y-4 border-ink sm:grid-cols-3">
      {panels.map(({ label, bg, Icon }) => (
        <div
          key={label}
          className={`halftone flex h-56 flex-col items-center justify-center gap-4 ${bg} text-paper`}
        >
          <Icon />
          <span className="font-poster text-xl tracking-[0.2em]">
            {label.toUpperCase()}
          </span>
        </div>
      ))}
    </section>
  );
}
