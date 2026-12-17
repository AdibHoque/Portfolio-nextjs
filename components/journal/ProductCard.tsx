import {productHref, type Product} from "@/lib/journal";

// A product mentioned in a post. Text only: Amazon's rules don't allow its
// product photos outside its own widgets, and prices go stale, so neither
// appears here. The link carries the store ID and is marked sponsored.
export default function ProductCard({product}: {product: Product}) {
  const href = productHref(product);

  return (
    <aside
      aria-label={product.name}
      className="foil-border glass my-10 rounded-2xl px-6 py-6 font-sans sm:px-7"
    >
      {product.brand && <p className="text-sm font-bold text-lime">{product.brand}</p>}
      <p className="title mt-1 text-[1.45rem] leading-[1.2] text-text">{product.name}</p>
      <p className="mt-3 font-serif text-[17px] leading-[1.6] text-dim">{product.note}</p>
      <a
        href={href}
        target="_blank"
        rel="sponsored nofollow noopener"
        className="btn-foil mt-5 px-5 py-2.5 text-sm"
      >
        View on {product.merchant}
        <span className="sr-only"> (affiliate link, opens in a new tab)</span>
      </a>
    </aside>
  );
}
