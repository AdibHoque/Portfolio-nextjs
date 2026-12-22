import Image from "next/image";
import css from "./PinFan.module.css";
import type {Pin} from "@/lib/blog";

// A post's pins, dealt out like cards. With `hrefs` each pin is a link (on
// the post page, down to that product); without, they are one picture.
export default function PinFan({
  pins,
  hrefs,
  sizes,
  priority,
  className = "",
}: {
  pins: Pin[];
  hrefs?: string[];
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const shown = pins.slice(0, 3);
  return (
    <ul className={`${css.fan} ${className}`} style={{"--n": shown.length} as React.CSSProperties} aria-hidden={hrefs ? undefined : true}>
      {shown.map((pin, i) => {
        const picture = (
          <Image src={pin.image} alt={hrefs ? pin.alt : ""} width={pin.width} height={pin.height} sizes={sizes} priority={priority} />
        );
        const place = {"--i": i - (shown.length - 1) / 2} as React.CSSProperties;
        return (
          <li key={pin.image} style={place}>
            {hrefs ? (
              <a href={hrefs[i]} className={css.pin}>
                {picture}
              </a>
            ) : (
              <span className={css.pin}>{picture}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
