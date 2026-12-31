import { useState } from "react"
import { Eye, Heart, Shuffle, ShoppingBag, Check } from "lucide-react"
import type { Product } from "@/data/catalog"
import { useStore } from "@/context/StoreContext"

interface ProductCardProps {
  product: Product
  layout?: "grid" | "list"
}

export function ProductCard({ product, layout = "grid" }: ProductCardProps) {
  const {
    navigateProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
    toggleCompare,
    isCompared,
    setQuickViewProductId,
  } = useStore()

  const [hovered, setHovered] = useState(false)
  const [selectedColorIdx, setSelectedColorIdx] = useState(0)
  const [justAdded, setJustAdded] = useState(false)

  const wishlisted = isWishlisted(product.id)
  const compared = isCompared(product.id)

  const activeImage =
    product.colors[selectedColorIdx]?.image || product.images[0]
  const secondaryImage = product.images[1] || activeImage

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!product.inStock) return
    addToCart(product.id, 1, product.colors[selectedColorIdx]?.name, true)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1200)
  }

  const badgeNode = product.badge ? (
    product.badge === "HOT" ? (
      <span className="absolute top-3.5 left-3.5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#e22d2d] font-heading text-[11px] font-bold tracking-wider text-white shadow-sm">
        HOT
      </span>
    ) : product.badge === "SOLD OUT" ? (
      <span className="absolute top-3.5 left-3.5 z-10 flex h-12 w-12 flex-col items-center justify-center rounded-full bg-white text-center font-heading text-[10px] font-bold leading-[1.1] tracking-wide text-[#242424] shadow-sm">
        <span>SOLD</span>
        <span>OUT</span>
      </span>
    ) : product.badge === "NEW" ? (
      <span className="absolute top-3.5 left-3.5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#2b8a57] font-heading text-[10px] font-bold tracking-wider text-white shadow-sm">
        NEW
      </span>
    ) : (
      <span className="absolute top-3.5 left-3.5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#d81b60] font-heading text-[10px] font-bold tracking-wider text-white shadow-sm">
        SALE
      </span>
    )
  ) : null

  if (layout === "list") {
    return (
      <article
        className="group flex flex-col sm:flex-row gap-6 border-b border-[#efefef] pb-8 pt-2 transition-colors"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div
          onClick={() => navigateProduct(product.id)}
          className="relative aspect-square w-full sm:w-60 shrink-0 cursor-pointer overflow-hidden bg-[#f7f7f7]"
        >
          {badgeNode}
          <img
            src={hovered && product.images[1] ? secondaryImage : activeImage}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col justify-center">
          <p className="text-xs uppercase tracking-wider text-[#8e8e8e]">
            {product.categories.join(", ")}
          </p>
          <h3
            onClick={() => navigateProduct(product.id)}
            className="mt-1 cursor-pointer font-heading text-xl font-semibold text-[#242424] transition-colors hover:text-[#d81b60]"
          >
            {product.name}
          </h3>
          <div className="mt-2 flex items-baseline gap-2.5">
            {product.originalPrice && (
              <span className="text-sm text-[#a5a5a5] line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
            <span className="font-heading text-lg font-bold text-[#d81b60]">
              ${product.price.toFixed(2)}
            </span>
          </div>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#767676]">
            {product.shortDescription}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              onClick={handleQuickAdd}
              disabled={!product.inStock}
              className="inline-flex items-center gap-2 rounded-full bg-[#d81b60] px-6 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-[#be1553] active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-[#cccccc]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              {product.inStock ? "Add to cart" : "Sold out"}
            </button>
            <button
              onClick={() => setQuickViewProductId(product.id)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e5e5e5] px-4 py-2.5 text-xs font-semibold text-[#333] transition-colors hover:border-[#242424]"
            >
              <Eye className="h-3.5 w-3.5" />
              Quick view
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                wishlisted
                  ? "border-[#d81b60] bg-[#fdf2f6] text-[#d81b60]"
                  : "border-[#e5e5e5] text-[#555] hover:border-[#242424]"
              }`}
              title="Add to wishlist"
            >
              <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
            </button>
            <button
              onClick={() => toggleCompare(product.id)}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                compared
                  ? "border-[#d81b60] bg-[#fdf2f6] text-[#d81b60]"
                  : "border-[#e5e5e5] text-[#555] hover:border-[#242424]"
              }`}
              title="Compare"
            >
              <Shuffle className="h-4 w-4" />
            </button>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article
      className="group flex flex-col text-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Studio Image Container */}
      <div
        onClick={() => navigateProduct(product.id)}
        className="relative aspect-[4/4.3] w-full cursor-pointer overflow-hidden bg-[#f7f7f7]"
      >
        {badgeNode}

        {/* Primary Image */}
        <img
          src={activeImage}
          alt={product.name}
          loading="lazy"
          className={`h-full w-full object-cover transition-all duration-700 ease-out ${
            hovered && secondaryImage !== activeImage
              ? "scale-105 opacity-0"
              : "group-hover:scale-105 opacity-100"
          }`}
        />

        {/* Secondary Crossfade Image */}
        {secondaryImage !== activeImage && (
          <img
            src={secondaryImage}
            alt={`${product.name} alternate view`}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
              hovered ? "scale-105 opacity-100" : "scale-100 opacity-0"
            }`}
          />
        )}

        {/* Floating Quick-Actions Column (Right side, slides in on hover) */}
        <div className="pointer-events-none absolute top-3.5 right-3.5 z-10 flex flex-col gap-1.5 opacity-0 translate-x-2 transition-all duration-300 ease-out group-hover:pointer-events-auto group-hover:translate-x-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              toggleWishlist(product.id)
            }}
            title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={`flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition-all hover:scale-110 ${
              wishlisted ? "text-[#d81b60]" : "text-[#333] hover:text-[#d81b60]"
            }`}
          >
            <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setQuickViewProductId(product.id)
            }}
            title="Quick view"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#333] shadow-md transition-all hover:scale-110 hover:text-[#d81b60]"
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              toggleCompare(product.id)
            }}
            title={compared ? "Remove from compare" : "Compare product"}
            className={`flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition-all hover:scale-110 ${
              compared ? "text-[#d81b60]" : "text-[#333] hover:text-[#d81b60]"
            }`}
          >
            <Shuffle className="h-4 w-4" />
          </button>
        </div>

        {/* Bottom Quick-Add Bar (Slides up cleanly on hover) */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 translate-y-3 opacity-0 transition-all duration-300 ease-out group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={!product.inStock}
            className={`flex w-full items-center justify-center gap-2 rounded-full py-2.5 font-heading text-[11px] font-bold uppercase tracking-[0.08em] transition-colors ${
              !product.inStock
                ? "cursor-not-allowed bg-white/95 text-[#888]"
                : justAdded
                ? "bg-[#242424] text-white"
                : "bg-[#d81b60] text-white hover:bg-[#be1553]"
            }`}
          >
            {!product.inStock ? (
              "Sold Out"
            ) : justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Added
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>

      {/* Centered Product Info (Matches Reference Screenshots Exactly) */}
      <div className="mt-4 flex flex-col items-center px-1">
        {/* Optional Color Dots if >1 color */}
        {product.colors.length > 1 && (
          <div className="mb-2 flex items-center gap-1.5">
            {product.colors.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedColorIdx(idx)
                }}
                title={c.name}
                className={`h-3 w-3 rounded-full border border-black/15 transition-transform ${
                  idx === selectedColorIdx
                    ? "scale-115 ring-1 ring-[#242424] ring-offset-1"
                    : "opacity-75 hover:opacity-100"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        )}

        <h3
          onClick={() => navigateProduct(product.id)}
          className="cursor-pointer font-heading text-[15px] font-medium leading-snug text-[#242424] transition-colors hover:text-[#d81b60]"
        >
          {product.name}
        </h3>
        <p className="mt-1 text-[13px] text-[#9a9a9a]">
          {product.categories.join(", ")}
        </p>
        <div className="mt-1.5 flex items-center gap-2">
          {product.originalPrice && (
            <span className="text-[13px] text-[#b0b0b0] line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
          <span className="font-heading text-[15px] font-bold text-[#d81b60]">
            ${product.price.toFixed(2)}
          </span>
        </div>
      </div>
    </article>
  )
}
