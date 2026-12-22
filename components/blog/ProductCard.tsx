import Image from "next/image";
import css from "./ProductCard.module.css";
import {productAnchor, productHref, type Product} from "@/lib/blog";

// A product mentioned in a post. With a Velvet & Vanity pin, the pin graphic
// hangs on the card at its real 2:3 shape; without one, the card is a swing
// tag from the shop. Our own pins are the only pictures: Amazon's rules don't
// allow its product photos outside its own widgets, and prices go stale, so
// neither appears here. Every shopping link carries the store ID and is
// marked sponsored.
export default function ProductCard({product}: {product: Product}) {
  const href = productHref(product);
  const {pin} = product;

  return (
    <aside
      id={productAnchor(product)}
      aria-label={product.name}
      className={`room-shop ${css.product} ${pin ? css.pinned : css.tag}`}
    >
      {pin ? (
        <a href={href} target="_blank" rel="sponsored nofollow noopener" className={css.pin}>
          <Image src={pin.image} alt={pin.alt} width={pin.width} height={pin.height} sizes="(min-width: 640px) 16rem, 15rem" />
          <span className="sr-only"> (affiliate link, opens in a new tab)</span>
        </a>
      ) : (
        <svg aria-hidden viewBox="0 0 60 120" className={css.string}>
          <path d="M58 108C30 96 10 70 12 34 13 12 26 2 36 6c12 5 10 26 4 48-5 18-2 40 18 54" />
        </svg>
      )}
      <div className={css.sheet}>
        {product.brand && <p className={css.brand}>{product.brand}</p>}
        <p className={css.name}>{product.name}</p>
        <p className={css.about}>{product.note}</p>
        <p className={css.actions}>
          <a href={href} target="_blank" rel="sponsored nofollow noopener" className="btn">
            View on {product.merchant}
            <span className="sr-only"> (affiliate link, opens in a new tab)</span>
          </a>
          {pin && (
            <a href={pin.url} target="_blank" rel="noopener" className="link font-semibold">
              Save the pin
              <span className="sr-only"> on Pinterest (opens in a new tab)</span>
            </a>
          )}
        </p>
      </div>
    </aside>
  );
}
