import Image from "next/image";
import {productHref, type Product} from "@/lib/blog";

// A product mentioned in a post. The only picture is our own Velvet & Vanity
// pin graphic, shown at its real 2:3 shape; Amazon's rules don't allow its
// product photos outside its own widgets, and prices go stale, so neither
// appears here. Every shopping link carries the store ID and is marked
// sponsored.
export default function ProductCard({product}: {product: Product}) {
  const href = productHref(product);
  const {pin} = product;

  const text = (
    <div className="flex flex-col justify-center">
      {product.brand && <p className="text-sm font-bold text-lime">{product.brand}</p>}
      <p className="title mt-1 text-[1.45rem] leading-[1.2] text-text">{product.name}</p>
      <p className="mt-3 font-serif text-[17px] leading-[1.6] text-dim">{product.note}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <a
          href={href}
          target="_blank"
          rel="sponsored nofollow noopener"
          className="btn-foil px-5 py-2.5 text-sm"
        >
          View on {product.merchant}
          <span className="sr-only"> (affiliate link, opens in a new tab)</span>
        </a>
        {pin && (
          <a href={pin.url} target="_blank" rel="noopener" className="link text-sm text-dim">
            Save the pin
            <span className="sr-only"> on Pinterest (opens in a new tab)</span>
          </a>
        )}
      </div>
    </div>
  );

  if (!pin) {
    return (
      <aside
        aria-label={product.name}
        className="foil-border glass my-10 rounded-2xl px-6 py-6 font-sans sm:px-7"
      >
        {text}
      </aside>
    );
  }

  return (
    <aside
      aria-label={product.name}
      className="foil-border glass my-12 grid gap-6 rounded-2xl p-4 font-sans sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-8 sm:p-5 sm:pr-7"
    >
      <a
        href={href}
        target="_blank"
        rel="sponsored nofollow noopener"
        className="group mx-auto block w-full max-w-[17rem] overflow-hidden rounded-xl sm:max-w-none"
      >
        <Image
          src={pin.image}
          alt={pin.alt}
          width={pin.width}
          height={pin.height}
          sizes="(min-width: 640px) 15rem, 17rem"
          className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
        />
        <span className="sr-only"> (affiliate link, opens in a new tab)</span>
      </a>
      {text}
    </aside>
  );
}
