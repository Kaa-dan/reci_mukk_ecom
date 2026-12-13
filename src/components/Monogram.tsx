/** The round RM mark shown beside the name. Swap it for an image once there is a real logo. */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`flex shrink-0 items-center justify-center rounded-full bg-ink font-serif leading-none tracking-normal text-gold ring-1 ring-gold/40 ${className}`}>
      RM
    </span>
  );
}
