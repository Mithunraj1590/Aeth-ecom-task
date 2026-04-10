type TestimonialCardProps = {
  name: string;
  quote: string;
  rating?: number;
};

function VerifiedIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" fill="#22C55E" />
      <path d="m8.5 12.2 2.2 2.3 4.8-4.8" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-1 text-[#f5b50a]" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, idx) => (
        <span key={idx} aria-hidden>
          ★
        </span>
      ))}
    </div>
  );
}

export function TestimonialCard({ name, quote, rating = 5 }: TestimonialCardProps) {
  return (
    <article className="h-full min-h-[220px] rounded-[20px] border border-black/10 bg-white p-6 sm:min-h-[240px] sm:p-7 lg:min-h-[252px]">
      <StarRow count={Math.max(1, Math.min(5, rating))} />

      <div className="mt-1 flex items-center gap-1.5">
        <h3 className="m-0 text-xl font-bold text-black">{name}</h3>
        <VerifiedIcon />
      </div>

      <p className="m-0 mt-3 text-[15px] leading-relaxed text-black/60">&quot;{quote}&quot;</p>
    </article>
  );
}
