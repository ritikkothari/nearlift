import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: readonly string[];
  className?: string;
}

/**
 * Endless horizontal ticker (pure CSS, pauses on hover).
 * The list is rendered twice for a seamless loop; the copy is hidden from
 * screen readers so items are announced once.
 */
export function Marquee({ items, className }: MarqueeProps) {
  const renderRow = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((item, index) => (
        <li
          key={`${item}-${index}`}
          className={cn(
            "whitespace-nowrap font-serif text-2xl italic sm:text-3xl",
            index % 4 === 1 ? "text-brand" : "text-ink",
          )}
        >
          {item}
          <span aria-hidden="true" className="ml-10 text-base not-italic text-brand">
            •
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={cn("mask-fade-x group flex overflow-hidden", className)}>
      <div className="flex animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {renderRow(false)}
        {renderRow(true)}
      </div>
    </div>
  );
}
