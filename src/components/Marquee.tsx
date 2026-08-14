export default function Marquee({
  items,
  direction = "left",
  speed = 40,
}: {
  items: string[];
  direction?: "left" | "right";
  speed?: number;
}) {
  const content = [...items, ...items];

  return (
    <div className="group relative flex overflow-hidden py-1">
      <div
        className="flex shrink-0 gap-4 whitespace-nowrap pr-4 [animation-play-state:running] group-hover:[animation-play-state:paused]"
        style={{
          animationName: direction === "left" ? "marquee-left" : "marquee-right",
          animationDuration: `${speed}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
        }}
      >
        {content.map((item, i) => (
          <span
            key={i}
            data-cursor="hover"
            className="rounded-full border border-line px-6 py-3 font-display text-base text-foreground/75 transition-colors duration-300 hover:border-accent hover:text-accent sm:text-lg"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
