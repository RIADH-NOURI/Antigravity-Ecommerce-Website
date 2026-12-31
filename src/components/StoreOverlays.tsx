import { useState, useMemo, useEffect } from "react"
import {
  X,
  Plus,
  Minus,
  Heart,
  Shuffle,
  ArrowRight,
  Star,
  Ruler,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Info,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { useStore } from "@/context/StoreContext"
import { BLOG_POSTS, BRANDS } from "@/data/catalog"
import { BrandWordmark } from "@/components/BrandLogos"

export function StoreOverlays() {
  return (
    <>
      <CartDrawer />
      <WishlistDrawer />
      <FullscreenSearchOverlay />
      <QuickViewDialog />
      <AuthDialog />
      <CompareDialog />
      <SizeGuideDialog />
      <BlogReaderDialog />
      <ToastContainer />
    </>
  )
}

/* Minimal outline empty-cart-with-X SVG matching Image 2 */
function EmptyCartIllustration() {
  return (
    <svg
      width="86"
      height="86"
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-white/15"
    >
      <path
        d="M12 18H21L29 58H68L76 28H24"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="34" cy="71" r="4.5" stroke="currentColor" strokeWidth="4" />
      <circle cx="63" cy="71" r="4.5" stroke="currentColor" strokeWidth="4" />
      <path
        d="M44 35L58 49M58 35L44 49"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

/* =========================================================
   1. DARK SLIDE-OVER SHOPPING CART DRAWER (MATCHES IMAGES 2 & 5)
   ========================================================= */
function CartDrawer() {
  const {
    isCartOpen,
    setCartOpen,
    cart,
    getProduct,
    cartSubtotal,
    updateCartQty,
    removeFromCart,
    navigateCheckout,
    navigateProduct,
    navigateShop,
  } = useStore()

  const [openCycle, setOpenCycle] = useState(0)
  const [removingKeys, setRemovingKeys] = useState<string[]>([])
  const [qtyDirections, setQtyDirections] = useState<Record<string, "up" | "down">>({})
  const [highlightedKey, setHighlightedKey] = useState<string | null>(null)

  useEffect(() => {
    if (isCartOpen) {
      setOpenCycle((c) => c + 1)
      setRemovingKeys([])
    }
  }, [isCartOpen])

  const handleAnimatedRemove = (productId: string, colorName: string) => {
    const key = `${productId}-${colorName}`
    if (removingKeys.includes(key)) return
    setRemovingKeys((prev) => [...prev, key])
    window.setTimeout(() => {
      removeFromCart(productId, colorName)
      setRemovingKeys((prev) => prev.filter((k) => k !== key))
    }, 310)
  }

  const handleStepQty = (
    productId: string,
    colorName: string,
    nextQty: number,
    dir: "up" | "down"
  ) => {
    const key = `${productId}-${colorName}`
    if (nextQty <= 0) {
      handleAnimatedRemove(productId, colorName)
      return
    }
    setQtyDirections((prev) => ({ ...prev, [key]: dir }))
    setHighlightedKey(key)
    updateCartQty(productId, colorName, nextQty)
    window.setTimeout(() => {
      setHighlightedKey((prev) => (prev === key ? null : prev))
    }, 750)
  }

  const freeShippingThreshold = 1500
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal)
  const progressPercent = Math.min(100, Math.max(cartSubtotal > 0 ? 6 : 0, (cartSubtotal / freeShippingThreshold) * 100))

  return (
    <Sheet open={isCartOpen} onOpenChange={setCartOpen}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="flex w-full flex-col gap-0 border-l border-white/10 bg-[#101010] p-0 text-white sm:max-w-[380px]"
      >
        {/* Top Dark Header ("Shopping cart" + "✕ Close") */}
        <SheetHeader className="border-b border-white/10 px-6 py-5">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-heading text-[18px] font-bold text-white">
              Shopping cart
            </SheetTitle>
            <button
              type="button"
              onClick={() => setCartOpen(false)}
              className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-white/75 transition-colors hover:text-white"
            >
              <X className="h-4 w-4 transition-transform duration-200 group-hover:rotate-90" />
              <span>Close</span>
            </button>
          </div>
          <SheetDescription className="sr-only">
            View and manage products in your shopping cart.
          </SheetDescription>
        </SheetHeader>

        {/* Empty State (Matches Image 2) */}
        {cart.length === 0 ? (
          <div
            key={`empty-${openCycle}`}
            className="flex flex-1 flex-col items-center px-8 pt-14 text-center"
          >
            <div
              className="animate-wm-cart-item"
              style={{ animationDelay: "90ms" }}
            >
              <EmptyCartIllustration />
            </div>
            <p
              className="animate-wm-cart-item mt-5 font-heading text-[15px] font-semibold text-white"
              style={{ animationDelay: "165ms" }}
            >
              No products in the cart.
            </p>
            <button
              type="button"
              onClick={() => {
                setCartOpen(false)
                navigateShop({ category: "All" })
              }}
              style={{ animationDelay: "235ms" }}
              className="animate-wm-cart-item mt-6 rounded-full bg-[#d81b60] px-7 py-3 font-heading text-[11.5px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#be1553]"
            >
              RETURN TO SHOP
            </button>
          </div>
        ) : (
          <>
            {/* Fluid Kinetic Animated Cart List */}
            <div className="flex-1 overflow-y-auto px-3 py-3">
              <ul className="flex flex-col">
                {cart.map((item, idx) => {
                  const product = getProduct(item.productId)
                  if (!product) return null
                  const colorObj = product.colors.find((c) => c.name === item.colorName)
                  const thumb = colorObj?.image || product.images[0]
                  const itemKey = `${item.productId}-${item.colorName}`
                  const isRemoving = removingKeys.includes(itemKey)
                  const isHighlighted = highlightedKey === itemKey
                  const rollClass =
                    qtyDirections[itemKey] === "down"
                      ? "animate-wm-roll-down"
                      : "animate-wm-roll-up"

                  return (
                    <li
                      key={`${itemKey}-${openCycle}`}
                      style={
                        isRemoving
                          ? undefined
                          : { animationDelay: `${idx * 75 + 90}ms` }
                      }
                      className={`grid transition-[grid-template-rows,opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isRemoving
                          ? "grid-rows-[0fr] translate-x-10 opacity-0"
                          : "animate-wm-cart-item grid-rows-[1fr] translate-x-0 opacity-100"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div
                          className={`group relative flex gap-4 border-b border-white/10 px-3 py-4 transition-colors duration-200 hover:bg-white/[0.04] ${
                            isHighlighted ? "animate-wm-cart-highlight" : ""
                          }`}
                        >
                          {/* Subtle Left Magenta Active Hover Bar */}
                          <span className="pointer-events-none absolute top-3 bottom-3 left-0 w-[2px] origin-center scale-y-0 bg-[#d81b60] transition-transform duration-200 ease-out group-hover:scale-y-100" />

                          <button
                            type="button"
                            onClick={() => {
                              setCartOpen(false)
                              navigateProduct(product.id)
                            }}
                            className="h-[72px] w-[72px] shrink-0 overflow-hidden bg-white"
                          >
                            <img
                              src={thumb}
                              alt={product.name}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </button>

                          <div className="flex min-w-0 flex-1 flex-col">
                            <div className="flex items-start justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setCartOpen(false)
                                  navigateProduct(product.id)
                                }}
                                className="text-left font-heading text-[14px] font-semibold leading-snug text-white transition-colors hover:text-[#f06292]"
                              >
                                {product.name}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleAnimatedRemove(item.productId, item.colorName)}
                                className="mt-0.5 text-white/50 transition-all duration-200 hover:rotate-90 hover:text-white"
                                title="Remove item"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            {/* Dark Rounded Pill Quantity Stepper with Directional Rolling Digit */}
                            <div className="mt-2.5 flex items-center">
                              <div className="inline-flex h-8 items-center rounded-full border border-white/25 transition-colors group-hover:border-white/40">
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleStepQty(
                                      item.productId,
                                      item.colorName,
                                      item.quantity - 1,
                                      "down"
                                    )
                                  }
                                  className="flex h-full w-8 items-center justify-center text-white/70 transition-colors hover:text-white active:scale-90"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="flex h-full min-w-[28px] items-center justify-center overflow-hidden border-x border-white/15 px-1.5 font-heading text-xs font-semibold text-white">
                                  <span key={item.quantity} className={rollClass}>
                                    {item.quantity}
                                  </span>
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleStepQty(
                                      item.productId,
                                      item.colorName,
                                      item.quantity + 1,
                                      "up"
                                    )
                                  }
                                  className="flex h-full w-8 items-center justify-center text-white/70 transition-colors hover:text-white active:scale-90"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                            </div>

                            {/* Qty x Price Line */}
                            <p className="mt-2 font-heading text-[13px] text-white/55">
                              <span key={item.quantity} className={rollClass}>
                                {item.quantity}
                              </span>{" "}
                              ×{" "}
                              <span className="font-bold text-[#d81b60]">
                                ${product.price.toFixed(2)}
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Bottom Sticky Dark Summary & Stacked Buttons (Glides up smoothly) */}
            <div
              key={`footer-${openCycle}`}
              className="animate-wm-cart-footer border-t border-white/10 bg-[#101010] px-6 py-5"
            >
              {/* Subtotal Row */}
              <div className="flex items-center justify-between">
                <span className="font-heading text-[18px] font-bold text-white">
                  Subtotal:
                </span>
                <span
                  key={cartSubtotal}
                  className="animate-wm-qty-pop font-heading text-[18px] font-bold text-[#d81b60]"
                >
                  ${cartSubtotal.toFixed(2)}
                </span>
              </div>

              {/* Free Shipping Progress Notice + Diagonal Striped Pink Bar */}
              <div className="mt-4">
                <p className="text-[13px] text-white/85">
                  {remainingForFreeShipping > 0 ? (
                    <>
                      Add{" "}
                      <span className="font-heading font-bold text-[#d81b60]">
                        ${remainingForFreeShipping.toFixed(2)}
                      </span>{" "}
                      to cart and get{" "}
                      <strong className="font-bold text-white">free shipping!</strong>
                    </>
                  ) : (
                    <span className="font-semibold text-white">
                      Your order qualifies for free shipping!
                    </span>
                  )}
                </p>
                <div className="mt-2.5 h-2 w-full overflow-hidden bg-white/10">
                  <div
                    className="wm-striped-progress h-full transition-all duration-500 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Stacked Full-Width Pill Buttons: White VIEW CART + Magenta CHECKOUT */}
              <div className="mt-5 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={navigateCheckout}
                  className="h-11 w-full rounded-full bg-white font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[#242424] transition-colors hover:bg-white/90"
                >
                  VIEW CART
                </button>
                <button
                  type="button"
                  onClick={navigateCheckout}
                  className="h-11 w-full rounded-full bg-[#d81b60] font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#be1553]"
                >
                  CHECKOUT
                </button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

/* =========================================================
   2. DARK SLIDE-OVER WISHLIST DRAWER
   ========================================================= */
function WishlistDrawer() {
  const {
    isWishlistOpen,
    setWishlistOpen,
    wishlist,
    getProduct,
    toggleWishlist,
    addToCart,
    navigateProduct,
    navigateShop,
  } = useStore()

  return (
    <Sheet open={isWishlistOpen} onOpenChange={setWishlistOpen}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="flex w-full flex-col gap-0 border-l border-white/10 bg-[#101010] p-0 text-white sm:max-w-[380px]"
      >
        <SheetHeader className="border-b border-white/10 px-6 py-5">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-heading text-[18px] font-bold text-white">
              Wishlist ({wishlist.length})
            </SheetTitle>
            <button
              type="button"
              onClick={() => setWishlistOpen(false)}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white/75 transition-colors hover:text-white"
            >
              <X className="h-4 w-4" />
              <span>Close</span>
            </button>
          </div>
          <SheetDescription className="sr-only">
            Manage your saved wishlist items.
          </SheetDescription>
        </SheetHeader>

        {wishlist.length === 0 ? (
          <div className="flex flex-1 flex-col items-center px-8 pt-16 text-center">
            <Heart className="h-14 w-14 stroke-[1.3] text-white/15" />
            <p className="mt-5 font-heading text-[15px] font-semibold text-white">
              Your wishlist is empty.
            </p>
            <button
              type="button"
              onClick={() => {
                setWishlistOpen(false)
                navigateShop({ category: "All" })
              }}
              className="mt-6 rounded-full bg-[#d81b60] px-7 py-3 font-heading text-[11.5px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#be1553]"
            >
              RETURN TO SHOP
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-6 py-4">
            <div className="divide-y divide-white/10">
              {wishlist.map((id, idx) => {
                const product = getProduct(id)
                if (!product) return null
                return (
                  <div
                    key={id}
                    style={{ animationDelay: `${idx * 65 + 100}ms` }}
                    className="animate-wm-cart-item flex items-center gap-4 py-4"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setWishlistOpen(false)
                        navigateProduct(product.id)
                      }}
                      className="h-18 w-18 shrink-0 overflow-hidden bg-white"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </button>
                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => {
                          setWishlistOpen(false)
                          navigateProduct(product.id)
                        }}
                        className="block truncate font-heading text-sm font-semibold text-white hover:text-[#f06292]"
                      >
                        {product.name}
                      </button>
                      <p className="mt-1 font-heading text-sm font-bold text-[#d81b60]">
                        ${product.price.toFixed(2)}
                      </p>
                      <div className="mt-2.5 flex items-center gap-3">
                        <button
                          type="button"
                          disabled={!product.inStock}
                          onClick={() => {
                            setWishlistOpen(false)
                            addToCart(product.id, 1, product.colors[0]?.name, true)
                          }}
                          className="rounded-full bg-[#d81b60] px-4 py-1.5 font-heading text-[10.5px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#be1553] disabled:bg-white/20"
                        >
                          {product.inStock ? "Add to Cart" : "Sold Out"}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.id)}
                          className="text-xs text-white/55 hover:text-white"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}

/* =========================================================
   3. FULLSCREEN DARK SEARCH OVERLAY (EXACT MATCH TO IMAGE 1)
   ========================================================= */
function FullscreenSearchOverlay() {
  const { isSearchOpen, setSearchOpen, products, navigateProduct, navigateShop } =
    useStore()
  const [query, setQuery] = useState("")

  useEffect(() => {
    if (!isSearchOpen) {
      setQuery("")
      return
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false)
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [isSearchOpen, setSearchOpen])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.categories.some((c) => c.toLowerCase().includes(q)) ||
        p.brand.toLowerCase().includes(q)
    )
  }, [products, query])

  if (!isSearchOpen) return null

  return (
    <div
      className="animate-wm-fade-in fixed inset-0 z-50 flex flex-col bg-[#0f0f0f]/98 text-white"
      role="dialog"
      aria-modal="true"
      aria-label="Search for products"
    >
      {/* Top Giant Centered Input Band (Matches Image 1) */}
      <div className="animate-wm-search-drop relative flex items-center justify-center border-b border-white/10 px-6 py-9 sm:py-11">
        <input
          type="text"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for products"
          className="w-full max-w-3xl bg-transparent text-center font-heading text-2xl font-bold tracking-[-0.02em] text-white outline-none placeholder:text-white sm:text-[42px]"
        />
        <button
          type="button"
          onClick={() => setSearchOpen(false)}
          aria-label="Close search"
          className="absolute right-6 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-white/80 transition-all duration-200 hover:rotate-90 hover:text-white sm:right-10"
        >
          <X className="h-8 w-8 stroke-[1.4]" />
        </button>
      </div>

      {/* Results Area */}
      <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-10">
        {!query.trim() ? (
          <p className="text-center text-[14.5px] text-white/65">
            Start typing to see products you are looking for.
          </p>
        ) : results.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-heading text-lg font-semibold text-white">
              No products found for "{query}"
            </p>
            <p className="mt-1.5 text-sm text-white/55">
              Try searching by product title, category, brand, or SKU.
            </p>
          </div>
        ) : (
          <div className="animate-wm-fade-up mx-auto max-w-[1120px]">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {results.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false)
                    navigateProduct(product.id)
                  }}
                  className="group flex flex-col border border-white/10 bg-[#161616] p-3 text-left transition-colors hover:border-[#d81b60]"
                >
                  <div className="aspect-square w-full overflow-hidden bg-white">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 truncate font-heading text-sm font-semibold text-white group-hover:text-[#f06292]">
                    {product.name}
                  </p>
                  <p className="mt-0.5 text-xs text-white/50">
                    {product.categories.join(", ")}
                  </p>
                  <p className="mt-1.5 font-heading text-sm font-bold text-[#d81b60]">
                    ${product.price.toFixed(2)}
                  </p>
                </button>
              ))}
            </div>

            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false)
                  navigateShop({ searchQuery: query })
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#d81b60] px-8 py-3 font-heading text-xs font-bold uppercase tracking-[0.09em] text-white transition-colors hover:bg-[#be1553]"
              >
                View all {results.length} results
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* =========================================================
   4. PRODUCT QUICK VIEW DIALOG
   ========================================================= */
function QuickViewDialog() {
  const {
    quickViewProductId,
    setQuickViewProductId,
    getProduct,
    addToCart,
    navigateProduct,
    toggleWishlist,
    isWishlisted,
  } = useStore()

  const product = quickViewProductId ? getProduct(quickViewProductId) : undefined
  const [selectedColor, setSelectedColor] = useState(0)
  const [qty, setQty] = useState(1)

  useEffect(() => {
    setSelectedColor(0)
    setQty(1)
  }, [quickViewProductId])

  if (!product) return null
  const activeImg = product.colors[selectedColor]?.image || product.images[0]
  const wishlisted = isWishlisted(product.id)

  return (
    <Dialog
      open={Boolean(quickViewProductId)}
      onOpenChange={(open) => !open && setQuickViewProductId(null)}
    >
      <DialogContent className="overflow-hidden rounded-none bg-white p-0 shadow-2xl sm:max-w-[820px]">
        <DialogHeader className="sr-only">
          <DialogTitle>{product.name}</DialogTitle>
          <DialogDescription>Quick view details for {product.name}</DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative flex aspect-square items-center justify-center bg-[#f7f7f7] p-6">
            {product.badge && (
              <span
                className={`absolute top-4 left-4 flex h-11 w-11 items-center justify-center rounded-full font-heading text-[10px] font-bold ${
                  product.badge === "HOT"
                    ? "bg-[#e22d2d] text-white"
                    : product.badge === "SOLD OUT"
                    ? "bg-white text-[#242424]"
                    : "bg-[#d81b60] text-white"
                }`}
              >
                {product.badge}
              </span>
            )}
            <img
              src={activeImg}
              alt={product.name}
              className="max-h-[360px] w-full object-contain transition-all duration-300"
            />
          </div>

          <div className="flex flex-col justify-center p-7">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-[#999]">
                {product.categories.join(", ")}
              </span>
              <span className="text-sm text-[#333]">
                <BrandWordmark brand={product.brand} colored />
              </span>
            </div>

            <h3 className="mt-2 font-heading text-2xl font-bold text-[#242424]">
              {product.name}
            </h3>

            <div className="mt-2 flex items-center gap-3">
              {product.originalPrice && (
                <span className="text-sm text-[#b0b0b0] line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              <span className="font-heading text-2xl font-bold text-[#d81b60]">
                ${product.price.toFixed(2)}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#767676]">
              {product.shortDescription}
            </p>

            <div className="mt-5 flex items-center gap-3">
              <span className="font-heading text-xs font-bold text-[#242424]">
                Color:
              </span>
              <div className="flex items-center gap-2">
                {product.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(idx)}
                    title={c.name}
                    className={`h-6 w-6 rounded-full border border-black/15 transition-all ${
                      selectedColor === idx
                        ? "scale-110 ring-2 ring-[#242424] ring-offset-2"
                        : "opacity-80 hover:opacity-100"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
              <span className="text-xs text-[#888]">
                {product.colors[selectedColor]?.name}
              </span>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div className="inline-flex h-11 items-center rounded-full border border-[#e0e0e0] px-1">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-8 w-8 items-center justify-center text-[#555] hover:text-[#d81b60]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center font-heading text-sm font-semibold">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="flex h-8 w-8 items-center justify-center text-[#555] hover:text-[#d81b60]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => {
                  addToCart(product.id, qty, product.colors[selectedColor]?.name, true)
                  setQuickViewProductId(null)
                }}
                className="h-11 flex-1 rounded-full bg-[#d81b60] font-heading text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#be1553] disabled:bg-[#cccccc]"
              >
                {product.inStock ? "Add to Cart" : "Sold Out"}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
                  wishlisted
                    ? "border-[#d81b60] bg-[#fdf2f6] text-[#d81b60]"
                    : "border-[#e0e0e0] text-[#555] hover:border-[#242424]"
                }`}
              >
                <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#efefef] pt-4 text-xs text-[#888]">
              <span>
                SKU: <strong className="text-[#444]">{product.sku}</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  setQuickViewProductId(null)
                  navigateProduct(product.id)
                }}
                className="inline-flex items-center gap-1 font-heading font-bold text-[#242424] hover:text-[#d81b60]"
              >
                View Full Details <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/* =========================================================
   5. LOGIN / REGISTER DIALOG
   ========================================================= */
function AuthDialog() {
  const { isAuthOpen, setAuthOpen, loginUser } = useStore()
  const [mode, setMode] = useState<"login" | "register">("login")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("clara.moreau@studio.dk")
  const [password, setPassword] = useState("••••••••••")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    loginUser(email, mode === "register" ? name : undefined)
  }

  return (
    <Dialog open={isAuthOpen} onOpenChange={setAuthOpen}>
      <DialogContent className="overflow-hidden rounded-xl bg-white p-0 shadow-2xl sm:max-w-[440px]">
        <div className="bg-[#111111] px-7 py-6 text-white">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl font-bold text-white">
              {mode === "login" ? "Sign in" : "Create account"}
            </DialogTitle>
            <DialogDescription className="text-xs text-white/70">
              {mode === "login"
                ? "Access your saved wishlist, orders, and faster checkout."
                : "Register to save your billing details and receive 20% off with WOOD20."}
            </DialogDescription>
          </DialogHeader>

          <div className="mt-5 grid grid-cols-2 rounded-full bg-white/10 p-1">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`rounded-full py-1.5 font-heading text-xs font-bold uppercase tracking-wider transition-colors ${
                mode === "login" ? "bg-[#d81b60] text-white" : "text-white/70 hover:text-white"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode("register")}
              className={`rounded-full py-1.5 font-heading text-xs font-bold uppercase tracking-wider transition-colors ${
                mode === "register"
                  ? "bg-[#d81b60] text-white"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Register
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-7">
          {mode === "register" && (
            <div>
              <label className="mb-1.5 block font-heading text-xs font-bold uppercase tracking-wider text-[#555]">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Clara Moreau"
                className="h-11 w-full rounded-full border border-[#e0e0e0] px-4 text-sm outline-none transition-colors focus:border-[#242424]"
              />
            </div>
          )}

          <div>
            <label className="mb-1.5 block font-heading text-xs font-bold uppercase tracking-wider text-[#555]">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 w-full rounded-full border border-[#e0e0e0] px-4 text-sm outline-none transition-colors focus:border-[#242424]"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-heading text-xs font-bold uppercase tracking-wider text-[#555]">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 w-full rounded-full border border-[#e0e0e0] px-4 text-sm outline-none transition-colors focus:border-[#242424]"
            />
          </div>

          <button
            type="submit"
            className="mt-2 h-11 w-full rounded-full bg-[#d81b60] font-heading text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#be1553]"
          >
            {mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/* =========================================================
   6. COMPARE PRODUCTS DIALOG
   ========================================================= */
function CompareDialog() {
  const {
    isCompareOpen,
    setCompareOpen,
    compareIds,
    getProduct,
    toggleCompare,
    clearCompare,
    addToCart,
    navigateProduct,
  } = useStore()

  const items = compareIds
    .map((id) => getProduct(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  return (
    <Dialog open={isCompareOpen} onOpenChange={setCompareOpen}>
      <DialogContent className="max-h-[88vh] overflow-y-auto rounded-xl bg-white p-6 shadow-2xl sm:max-w-[920px]">
        <DialogHeader className="border-b border-[#efefef] pb-4">
          <div className="flex items-center justify-between pr-8">
            <div>
              <DialogTitle className="flex items-center gap-2 font-heading text-lg font-bold text-[#242424]">
                <Shuffle className="h-4 w-4 text-[#d81b60]" />
                Compare Products ({items.length})
              </DialogTitle>
              <DialogDescription className="mt-0.5 text-xs text-[#888]">
                Side-by-side comparison of specifications, materials, and pricing.
              </DialogDescription>
            </div>
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCompare}
                className="text-xs font-semibold text-[#888] hover:text-[#d81b60]"
              >
                Clear All
              </button>
            )}
          </div>
        </DialogHeader>

        {items.length === 0 ? (
          <div className="py-12 text-center">
            <Shuffle className="mx-auto h-9 w-9 text-[#ccc]" />
            <p className="mt-3 font-heading text-sm font-semibold text-[#242424]">
              No products selected for comparison yet
            </p>
            <p className="mt-1 text-xs text-[#888]">
              Click the Compare icon on any product card or product detail page.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr>
                  <th className="w-36 border-b border-[#efefef] py-3 font-heading text-xs font-bold uppercase text-[#999]">
                    Product
                  </th>
                  {items.map((p) => (
                    <th key={p.id} className="border-b border-[#efefef] p-3 align-top">
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => toggleCompare(p.id)}
                          className="absolute top-1 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#666] hover:text-[#e22d2d]"
                          title="Remove"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          onClick={() => {
                            setCompareOpen(false)
                            navigateProduct(p.id)
                          }}
                          className="h-36 w-full cursor-pointer bg-[#f7f7f7] object-cover"
                        />
                        <p className="mt-2.5 font-heading text-sm font-semibold text-[#242424]">
                          {p.name}
                        </p>
                        <p className="font-heading text-sm font-bold text-[#d81b60]">
                          ${p.price.toFixed(2)}
                        </p>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f2f2f2] text-xs text-[#555]">
                <tr>
                  <td className="py-3 font-heading font-bold text-[#242424]">Brand</td>
                  {items.map((p) => (
                    <td key={p.id} className="p-3">
                      {BRANDS.find((b) => b.id === p.brand)?.name}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 font-heading font-bold text-[#242424]">Availability</td>
                  {items.map((p) => (
                    <td key={p.id} className="p-3">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 font-semibold ${
                          p.inStock ? "text-[#2b8a57]" : "text-[#888]"
                        }`}
                      >
                        {p.inStock ? "In Stock" : "Sold Out"}
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 font-heading font-bold text-[#242424]">Rating</td>
                  {items.map((p) => (
                    <td key={p.id} className="p-3">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#242424]">
                        <Star className="h-3.5 w-3.5 fill-[#f5b301] text-[#f5b301]" />
                        {p.rating.toFixed(1)}
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 font-heading font-bold text-[#242424]">Dimensions</td>
                  {items.map((p) => (
                    <td key={p.id} className="p-3">
                      {p.dimensions}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 font-heading font-bold text-[#242424]">Materials</td>
                  {items.map((p) => (
                    <td key={p.id} className="p-3 leading-relaxed">
                      {p.materials}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 font-heading font-bold text-[#242424]">Action</td>
                  {items.map((p) => (
                    <td key={p.id} className="p-3">
                      <button
                        type="button"
                        disabled={!p.inStock}
                        onClick={() => {
                          addToCart(p.id, 1, p.colors[0]?.name, true)
                          setCompareOpen(false)
                        }}
                        className="w-full rounded-full bg-[#d81b60] py-2 font-heading text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#be1553] disabled:bg-[#ccc]"
                      >
                        {p.inStock ? "Add to Cart" : "Sold Out"}
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

/* =========================================================
   7. SIZE & DIMENSION GUIDE DIALOG (ZERO SPARKLES)
   ========================================================= */
function SizeGuideDialog() {
  const { isSizeGuideOpen, setSizeGuideOpen } = useStore()

  return (
    <Dialog open={isSizeGuideOpen} onOpenChange={setSizeGuideOpen}>
      <DialogContent className="rounded-xl bg-white p-6 shadow-2xl sm:max-w-[580px]">
        <DialogHeader className="border-b border-[#efefef] pb-4">
          <DialogTitle className="flex items-center gap-2 font-heading text-lg font-bold text-[#242424]">
            <Ruler className="h-4 w-4 text-[#d81b60]" />
            Dimensions &amp; Fit Guide
          </DialogTitle>
          <DialogDescription className="text-xs text-[#888]">
            Precision metric specifications for wooden watches, accessories, and seating.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 pt-2">
          <div className="overflow-hidden border border-[#efefef]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f8f8f8] font-heading uppercase text-[#555]">
                <tr>
                  <th className="px-4 py-3">Edition / Category</th>
                  <th className="px-4 py-3">Case / Width</th>
                  <th className="px-4 py-3">Strap / Height</th>
                  <th className="px-4 py-3">Recommended Fit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0f0f0] text-[#555]">
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#242424]">Wood Smartwatch 40mm</td>
                  <td className="px-4 py-3">40 × 40 mm</td>
                  <td className="px-4 py-3">150–210 mm wrist</td>
                  <td className="px-4 py-3">Unisex Standard</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#242424]">Wooden Bow Tie</td>
                  <td className="px-4 py-3">120 × 52 mm</td>
                  <td className="px-4 py-3">34–48 cm collar</td>
                  <td className="px-4 py-3">Adjustable Clasp</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#242424]">Desk &amp; Entry Trays</td>
                  <td className="px-4 py-3">95–290 mm</td>
                  <td className="px-4 py-3">24–112 mm</td>
                  <td className="px-4 py-3">Standard Console</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#242424]">Scandinavian Chairs</td>
                  <td className="px-4 py-3">540 mm wide</td>
                  <td className="px-4 py-3">450 mm seat height</td>
                  <td className="px-4 py-3">72–76 cm Dining Tables</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="border-l-2 border-[#d81b60] bg-[#fafafa] p-4 text-xs text-[#555]">
            Every watch strap includes an additional sizing micro-perforation kit. Furniture orders include complimentary white-glove measurement consultation.
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/* =========================================================
   8. BLOG ARTICLE DIALOG (FLAT CLEAN OVERLAY, NO GRADIENT)
   ========================================================= */
function BlogReaderDialog() {
  const { activeBlogId, setActiveBlogId, navigateShop } = useStore()
  const post = BLOG_POSTS.find((b) => b.id === activeBlogId)
  if (!post) return null

  return (
    <Dialog
      open={Boolean(activeBlogId)}
      onOpenChange={(open) => !open && setActiveBlogId(null)}
    >
      <DialogContent className="max-h-[88vh] overflow-y-auto rounded-xl bg-white p-0 shadow-2xl sm:max-w-[660px]">
        <div className="relative h-64 w-full overflow-hidden bg-[#1a1a1a]">
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#111111]/55" />
          <div className="absolute bottom-5 left-6 right-6 text-white">
            <span className="inline-flex items-center gap-1.5 bg-[#d81b60] px-2.5 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider">
              <BookOpen className="h-3 w-3" />
              {post.category}
            </span>
            <DialogHeader>
              <DialogTitle className="mt-2 font-heading text-2xl font-bold text-white">
                {post.title}
              </DialogTitle>
              <DialogDescription className="text-xs text-white/80">
                By {post.author} · {post.date} · {post.readTime}
              </DialogDescription>
            </DialogHeader>
          </div>
        </div>

        <div className="space-y-4 p-7 text-[15px] leading-[1.8] text-[#555]">
          {post.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}

          <div className="mt-6 flex items-center justify-between border-t border-[#efefef] pt-5">
            <span className="text-xs text-[#999]">WoodMart Design Journal</span>
            <button
              type="button"
              onClick={() => {
                setActiveBlogId(null)
                navigateShop({ category: "All" })
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#d81b60] px-5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-white hover:bg-[#be1553]"
            >
              Shop Collection <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/* =========================================================
   9. FLOATING TOAST STACK
   ========================================================= */
function ToastContainer() {
  const { toasts, dismissToast } = useStore()
  if (toasts.length === 0) return null

  return (
    <div className="pointer-events-none fixed right-5 bottom-20 z-50 flex flex-col gap-2.5 sm:max-w-[340px]">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="animate-wm-toast pointer-events-auto flex items-start gap-3 border border-white/10 bg-[#141414] px-4 py-3.5 text-white shadow-[0_14px_38px_rgba(0,0,0,0.3)]"
        >
          {toast.type === "error" ? (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#e22d2d]" />
          ) : toast.type === "info" ? (
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-white/80" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d81b60]" />
          )}
          <div className="min-w-0 flex-1">
            <p className="font-heading text-[13px] font-bold text-white">
              {toast.title}
            </p>
            {toast.description && (
              <p className="mt-0.5 text-xs text-white/65">{toast.description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            className="text-white/50 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  )
}
