import Image from "next/image";

/**
 * Screenshot frame with crop marks. Grayscale at rest; when `active`, it goes
 * to full colour and crossfades through the gallery (frames are only mounted
 * once `armed`, so gallery images never load for visitors who don't look).
 * Without frames it renders a styled placeholder.
 */
export default function MediaFrame({
  frames,
  alt,
  caption,
  active = false,
  armed = false,
  index = 0,
  pendingLabel,
  pendingPath,
  sizes,
  preload = false,
  device = "browser",
}: {
  frames: string[];
  alt: string;
  caption: string;
  active?: boolean;
  armed?: boolean;
  index?: number;
  pendingLabel: string;
  pendingPath?: string;
  sizes: string;
  preload?: boolean;
  device?: "browser" | "phone";
}) {
  const phone = device === "phone" && frames.length > 0;
  return (
    <figure className="frame" data-active={active ? "" : undefined} data-device={phone ? "phone" : undefined}>
      <div className="frame__media">
        {phone ? (
          <div className="frame__phones">
            {frames.slice(0, 4).map((src, i) => (
              <div key={src} className="frame__phone">
                <Image
                  src={src}
                  alt={i === 0 ? alt : ""}
                  fill
                  sizes="(min-width: 1360px) 340px, (min-width: 768px) 22vw, 25vw"
                  preload={preload && i === 0}
                  className="frame__img"
                  data-on=""
                />
              </div>
            ))}
          </div>
        ) : frames.length === 0 ? (
          <div className="frame__pending">
            <span>{pendingLabel}</span>
            {process.env.NODE_ENV === "development" && pendingPath && <code>{pendingPath}</code>}
          </div>
        ) : (
          frames.map(
            (src, i) =>
              (i === 0 || armed) && (
                <Image
                  key={src}
                  src={src}
                  alt={i === 0 ? alt : ""}
                  fill
                  sizes={sizes}
                  preload={preload && i === 0}
                  className="frame__img"
                  data-on={i === index ? "" : undefined}
                />
              ),
          )
        )}
        <span className="frame__mark frame__mark--tl" aria-hidden="true" />
        <span className="frame__mark frame__mark--tr" aria-hidden="true" />
        <span className="frame__mark frame__mark--bl" aria-hidden="true" />
        <span className="frame__mark frame__mark--br" aria-hidden="true" />
      </div>
      <figcaption className="frame__cap">
        <span>{caption}</span>
        {frames.length > 1 && !phone && (
          <span className="frame__ticks" aria-hidden="true">
            {frames.map((src, i) => (
              <i key={src} data-on={i === index ? "" : undefined} />
            ))}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
