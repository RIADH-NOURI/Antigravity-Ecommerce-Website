import { useState, useEffect, useMemo } from "react"
import {
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  LayoutGrid,
  Maximize2,
  Shuffle,
  Heart,
  Ruler,
  BadgeCheck,
  PencilRuler,
  Earth,
  Compass,
  Star,
  Truck,
  ShieldCheck,
  Clock,
  Send,
} from "lucide-react"
import { useStore } from "@/context/StoreContext"
import { BRANDS } from "@/data/catalog"
import { BrandWordmark } from "@/components/BrandLogos"
import { ProductCard } from "@/components/ProductCard"
import { ImageZoomLightbox } from "@/components/ImageZoomLightbox"

type DetailTab = "description" | "additional" | "reviews" | "brand" | "shipping"

export function ProductDetailPage() {
  const {
    products,
    activeProductId,
    getProduct,
    navigateHome,
    navigateShop,
    navigateProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
    toggleCompare,
    isCompared,
    setCompareOpen,
    setSizeGuideOpen,
    addReview,
    pushToast,
  } = useStore()

  const product = getProduct(activeProductId) ?? products[0]
  const productIndex = products.findIndex((p) => p.id === product.id)
  const prevProduct = products[(productIndex - 1 + products.length) % products.length]
  const nextProduct = products[(productIndex + 1) % products.length]
  const brandInfo = BRANDS.find((b) => b.id === product.brand)

  const [activeImageIdx, setActiveImageIdx] = useState(0)
  const [selectedColorIdx, setSelectedColorIdx] = useState(0)
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState<DetailTab>("description")
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [relatedPage, setRelatedPage] = useState(0)

  // Review form state
  const [reviewName, setReviewName] = useState("")
  const [reviewTitle, setReviewTitle] = useState("")
  const [reviewComment, setReviewComment] = useState("")
  const [reviewRating, setReviewRating] = useState(5)

  useEffect(() => {
    setActiveImageIdx(0)
    setSelectedColorIdx(0)
    setQty(1)
    setActiveTab("description")
    setRelatedPage(0)
  }, [product.id])

  const gallery = useMemo(() => {
    const imgs = [...product.images]
    return imgs.length > 0 ? imgs : ["/images/watch-oak.jpg"]
  }, [product.images])

  const relatedProducts = useMemo(() => {
    const others = products.filter((p) => p.id !== product.id)
    // Prioritize Image 4 showcase items first when viewing the Smart Watch!
    const preferredIds = [
      "photo-camera-wooden-model",
      "decoration-for-table-pen",
      "interdum-elit-vestibulum",
      "keys-wood-accessories",
    ]
    const preferred = preferredIds
      .map((id) => others.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
    const remaining = others.filter((p) => !preferredIds.includes(p.id))
    return [...preferred, ...remaining].slice(0, 8)
  }, [products, product.id])

  const visibleRelated = relatedProducts.slice(relatedPage * 4, relatedPage * 4 + 4)
  const wishlisted = isWishlisted(product.id)
  const compared = isCompared(product.id)

  const handleSelectColor = (idx: number) => {
    setSelectedColorIdx(idx)
    const colorImg = product.colors[idx]?.image
    if (colorImg) {
      const foundIdx = gallery.indexOf(colorImg)
      if (foundIdx >= 0) setActiveImageIdx(foundIdx)
    }
  }

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!reviewName.trim() || !reviewComment.trim()) return
    addReview(product.id, {
      author: reviewName.trim(),
      title: reviewTitle.trim() || "Verified purchase review",
      comment: reviewComment.trim(),
      rating: reviewRating,
      verified: true,
    })
    setReviewName("")
    setReviewTitle("")
    setReviewComment("")
    setReviewRating(5)
  }

  return (
    <div className="animate-wm-fade-in w-full bg-white">
      {/* =================================================
          TOP PRODUCT HERO (MATCHES IMAGE 3)
         ================================================= */}
      <section className="mx-auto max-w-[1280px] px-4 pt-10 pb-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Gallery: Vertical Thumbnails + Main Studio Photo */}
          <div className="flex flex-col-reverse gap-4 sm:flex-row lg:col-span-6">
            {/* Vertical Thumbnail Rail */}
            <div className="flex flex-row items-center gap-3 sm:w-[96px] sm:flex-col">
              <div className="flex flex-1 flex-row gap-3 sm:w-full sm:flex-col">
                {gallery.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative aspect-square w-20 overflow-hidden bg-[#f7f7f7] transition-all sm:w-full ${
                      activeImageIdx === idx
                        ? "opacity-100 ring-2 ring-[#d81b60]"
                        : "opacity-65 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Up / Down Thumbnail Controls (Matches Image 1 & 3) */}
              <div className="hidden w-full grid-cols-2 gap-1.5 sm:grid">
                <button
                  type="button"
                  onClick={() =>
                    setActiveImageIdx((i) => (i - 1 + gallery.length) % gallery.length)
                  }
                  className="flex h-9 items-center justify-center bg-[#f6f6f6] text-[#555] transition-colors hover:bg-[#eaeaea] hover:text-[#242424]"
                  aria-label="Previous image"
                >
                  <ChevronUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImageIdx((i) => (i + 1) % gallery.length)}
                  className="flex h-9 items-center justify-center bg-[#f6f6f6] text-[#555] transition-colors hover:bg-[#eaeaea] hover:text-[#242424]"
                  aria-label="Next image"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Main Large Studio Display */}
            <div className="group relative flex flex-1 items-center justify-center overflow-hidden bg-[#f7f7f7]">
              {product.badge && (
                <span
                  className={`absolute top-5 left-5 z-10 flex h-12 w-12 items-center justify-center rounded-full font-heading text-[11px] font-bold shadow-sm ${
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
                key={gallery[activeImageIdx]}
                src={gallery[activeImageIdx]}
                alt={product.name}
                onClick={() => setLightboxOpen(true)}
                className="animate-wm-fade-in aspect-square w-full cursor-zoom-in object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Circular Lightbox Zoom Button (Bottom-left, matching Image 3) */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                title="Click to enlarge"
                className="absolute bottom-5 left-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#444] shadow-[0_6px_18px_rgba(0,0,0,0.12)] transition-all hover:scale-110 hover:text-[#d81b60]"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Product Summary Column (Matches Image 3) */}
          <div className="flex flex-col lg:col-span-6">
            {/* Breadcrumb + Prev / Grid / Next Nav */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <nav className="flex flex-wrap items-center gap-2 text-[13.5px]">
                <button
                  type="button"
                  onClick={navigateHome}
                  className="text-[#888] transition-colors hover:text-[#242424]"
                >
                  Home
                </button>
                <span className="text-[#ccc]">/</span>
                <button
                  type="button"
                  onClick={() => navigateShop({ category: product.categories[0] || "All" })}
                  className="text-[#888] transition-colors hover:text-[#242424]"
                >
                  {product.categories[0] || "Shop"}
                </button>
                <span className="text-[#ccc]">/</span>
                <span className="font-heading font-semibold text-[#242424]">
                  {product.name}
                </span>
              </nav>

              <div className="flex items-center gap-1.5 text-[#555]">
                <button
                  type="button"
                  onClick={() => navigateProduct(prevProduct.id)}
                  title={`Previous: ${prevProduct.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-md transition-colors hover:bg-[#f5f5f5] hover:text-[#242424]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateShop({ category: "All" })}
                  title="Back to shop"
                  className="flex h-8 w-8 items-center justify-center rounded-md transition-colors hover:bg-[#f5f5f5] hover:text-[#242424]"
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateProduct(nextProduct.id)}
                  title={`Next: ${nextProduct.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-md transition-colors hover:bg-[#f5f5f5] hover:text-[#242424]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Title + Right Brand Badge Box (eva solo) */}
            <div className="mt-5 flex items-start justify-between gap-4">
              <h1 className="font-heading text-3xl font-semibold leading-[1.2] tracking-[-0.02em] text-[#242424] sm:text-[36px]">
                {product.name}
              </h1>
              <button
                type="button"
                onClick={() => navigateShop({ brand: product.brand })}
                title={`View all ${brandInfo?.name} pieces`}
                className="flex h-16 min-w-[104px] shrink-0 items-center justify-center border border-[#efefef] bg-white px-4 text-xl shadow-[0_4px_14px_rgba(0,0,0,0.03)] transition-all hover:border-[#d81b60]"
              >
                <BrandWordmark brand={product.brand} colored />
              </button>
            </div>

            {/* Signature Magenta Price */}
            <div className="mt-4 flex items-baseline gap-3">
              {product.originalPrice && (
                <span className="font-heading text-lg text-[#b0b0b0] line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              <span className="font-heading text-[26px] font-bold text-[#d81b60]">
                ${product.price.toFixed(2)}
              </span>
            </div>

            {/* Short Description */}
            <p className="mt-5 text-[15px] leading-[1.75] text-[#767676]">
              {product.shortDescription}
            </p>

            {/* Color Selector (Matches Image 3 circular swatches) */}
            <div className="mt-7 flex items-center gap-3.5">
              <span className="font-heading text-[14px] font-semibold text-[#242424]">
                Color :
              </span>
              <div className="flex items-center gap-2.5">
                {product.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => handleSelectColor(idx)}
                    title={c.name}
                    className={`h-7 w-7 rounded-full border border-black/10 transition-all duration-200 ${
                      selectedColorIdx === idx
                        ? "scale-110 ring-2 ring-[#242424] ring-offset-2"
                        : "opacity-85 hover:scale-105 hover:opacity-100"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
              <span className="text-xs text-[#888]">
                {product.colors[selectedColorIdx]?.name}
              </span>
            </div>

            {/* Quantity Stepper + Vibrant Magenta Pill ADD TO CART */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <div className="inline-flex h-12 items-center rounded-full border border-[#e0e0e0] bg-white">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-full w-10 items-center justify-center rounded-l-full text-base text-[#777] transition-colors hover:bg-[#f7f7f7] hover:text-[#242424]"
                >
                  -
                </button>
                <span className="flex h-full w-10 items-center justify-center border-x border-[#efefef] font-heading text-sm font-semibold text-[#242424]">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="flex h-full w-10 items-center justify-center rounded-r-full text-base text-[#777] transition-colors hover:bg-[#f7f7f7] hover:text-[#242424]"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                disabled={!product.inStock}
                onClick={() =>
                  addToCart(product.id, qty, product.colors[selectedColorIdx]?.name, true)
                }
                className="h-12 rounded-full bg-[#d81b60] px-9 font-heading text-[12.5px] font-bold uppercase tracking-[0.09em] text-white transition-colors hover:bg-[#be1553] disabled:cursor-not-allowed disabled:bg-[#cccccc]"
              >
                {product.inStock ? "ADD TO CART" : "SOLD OUT"}
              </button>
            </div>

            {/* Utility Links Row: Compare | Add to wishlist | Size guide */}
            <div className="mt-7 flex flex-wrap items-center gap-6 border-b border-[#efefef] pb-7 text-[13.5px] font-medium text-[#333]">
              <button
                type="button"
                onClick={() => {
                  toggleCompare(product.id)
                  setCompareOpen(true)
                }}
                className={`inline-flex items-center gap-2 transition-colors hover:text-[#d81b60] ${
                  compared ? "text-[#d81b60]" : ""
                }`}
              >
                <Shuffle className="h-4 w-4" />
                <span>{compared ? "Comparing" : "Compare"}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`inline-flex items-center gap-2 transition-colors hover:text-[#d81b60] ${
                  wishlisted ? "text-[#d81b60]" : ""
                }`}
              >
                <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
                <span>{wishlisted ? "In wishlist" : "Add to wishlist"}</span>
              </button>

              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#d81b60]"
              >
                <Ruler className="h-4 w-4" />
                <span>Size guide</span>
              </button>
            </div>

            {/* Meta Info: SKU, Categories, Share */}
            <div className="mt-6 space-y-2.5 text-[13.5px]">
              <p className="text-[#767676]">
                <strong className="font-heading font-semibold text-[#242424]">SKU:</strong>{" "}
                {product.sku}
              </p>
              <p className="text-[#767676]">
                <strong className="font-heading font-semibold text-[#242424]">
                  Categories:
                </strong>{" "}
                {product.categories.map((cat, idx) => (
                  <span key={cat}>
                    {idx > 0 && ", "}
                    <button
                      type="button"
                      onClick={() => navigateShop({ category: cat })}
                      className="transition-colors hover:text-[#d81b60]"
                    >
                      {cat}
                    </button>
                  </span>
                ))}
              </p>
              <div className="flex items-center gap-3 pt-1">
                <strong className="font-heading font-semibold text-[#242424]">
                  Share:
                </strong>
                {[
                  { label: "Facebook", glyph: "f" },
                  { label: "X", glyph: "𝕏" },
                  { label: "Pinterest", glyph: "P" },
                  { label: "LinkedIn", glyph: "in" },
                ].map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() =>
                      pushToast("Link copied", `Share ${product.name} on ${s.label}.`, "info")
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-[#666] transition-colors hover:bg-[#f5f5f5] hover:text-[#d81b60]"
                    title={`Share on ${s.label}`}
                  >
                    {s.glyph}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    pushToast("Link copied", `Product link for ${product.name} copied.`, "info")
                  }
                  className="flex h-7 w-7 items-center justify-center rounded-full text-[#666] transition-colors hover:bg-[#f5f5f5] hover:text-[#d81b60]"
                  title="Share via Telegram"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          PRODUCT INFO TABS SECTION (MATCHES IMAGE 1 EXACTLY)
         ================================================= */}
      <section className="border-y border-[#ebebeb] bg-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {/* Centered Tabs with Top Magenta Active Bar */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {(
              [
                { id: "description", label: "DESCRIPTION" },
                { id: "additional", label: "ADDITIONAL INFORMATION" },
                { id: "reviews", label: `REVIEWS (${product.reviews.length})` },
                { id: "brand", label: "ABOUT BRAND" },
                { id: "shipping", label: "SHIPPING & DELIVERY" },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pt-6 pb-5 font-heading text-[13.5px] font-bold uppercase tracking-[0.06em] transition-colors ${
                    active ? "text-[#242424]" : "text-[#7a7a7a] hover:text-[#242424]"
                  }`}
                >
                  {/* Top Magenta Indicator Line (Matches Image 1) */}
                  <span
                    className={`absolute top-0 right-0 left-0 h-[3px] bg-[#d81b60] transition-all duration-300 ${
                      active ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                    }`}
                  />
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Tab Panel Content */}
          <div key={activeTab} className="animate-wm-fade-up py-10 pb-16">
            {activeTab === "description" && (
              <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
                {/* Left Editorial Prose + Vertical Magenta Quote (Matches Image 1) */}
                <div className="space-y-6 text-[15px] leading-[1.85] text-[#767676] lg:col-span-6">
                  <p>{product.descriptionLead}</p>
                  <blockquote className="border-l-[2.5px] border-[#d81b60] py-1 pl-6 text-[15.5px] leading-[1.8] text-[#666]">
                    {product.descriptionQuote}
                  </blockquote>
                  <p>{product.descriptionClosing}</p>
                </div>

                {/* Right 2x2 Feature Icon Grid (Matches Image 1) */}
                <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-6">
                  {[
                    {
                      icon: BadgeCheck,
                      title: "Premium Quality",
                      desc: "Only the finest selected materials for maximum longevity.",
                    },
                    {
                      icon: PencilRuler,
                      title: "Ergonomic Precision",
                      desc: "Engineered for balanced comfort and effortless everyday usability.",
                    },
                    {
                      icon: Earth,
                      title: "Eco-Friendly",
                      desc: "Responsibly sourced and built with sustainable practices.",
                    },
                    {
                      icon: Compass,
                      title: "Timeless Design",
                      desc: "A sleek aesthetic crafted to elevate modern living spaces.",
                    },
                  ].map(({ icon: Icon, title, desc }) => (
                    <div key={title} className="flex flex-col items-center text-center">
                      <Icon className="h-12 w-12 stroke-[1.35] text-[#1a1a1a]" />
                      <h4 className="mt-4 font-heading text-[16px] font-bold text-[#242424]">
                        {title}
                      </h4>
                      <p className="mt-2 max-w-[230px] text-[14px] leading-relaxed text-[#767676]">
                        {desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "additional" && (
              <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-[#efefef]">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-[#efefef]">
                    {[
                      ["Dimensions", product.dimensions],
                      ["Weight", product.weight],
                      ["Materials", product.materials],
                      ["Color Finishes", product.colors.map((c) => c.name).join(", ")],
                      ["SKU", product.sku],
                      ["Warranty", product.warranty],
                    ].map(([label, val]) => (
                      <tr key={label}>
                        <th className="w-48 bg-[#fafafa] px-5 py-3.5 font-heading font-semibold text-[#242424]">
                          {label}
                        </th>
                        <td className="px-5 py-3.5 text-[#666]">{val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                {/* Existing Reviews */}
                <div className="space-y-5 lg:col-span-7">
                  <h3 className="font-heading text-lg font-bold text-[#242424]">
                    Customer Reviews ({product.reviews.length})
                  </h3>
                  {product.reviews.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-[#e2e2e2] p-6 text-sm text-[#888]">
                      There are no reviews yet. Be the first to review "{product.name}".
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {product.reviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="rounded-xl border border-[#efefef] p-5"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-heading text-sm font-bold text-[#242424]">
                                {rev.author}
                              </p>
                              <p className="text-xs text-[#999]">{rev.date}</p>
                            </div>
                            <div className="flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className={`h-3.5 w-3.5 ${
                                    s <= rev.rating
                                      ? "fill-[#f5b301] text-[#f5b301]"
                                      : "text-[#ddd]"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="mt-3 font-heading text-sm font-semibold text-[#242424]">
                            {rev.title}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-[#666]">
                            {rev.comment}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Write a Review Form */}
                <form
                  onSubmit={handleReviewSubmit}
                  className="rounded-2xl bg-[#fafafa] p-6 lg:col-span-5"
                >
                  <h4 className="font-heading text-base font-bold text-[#242424]">
                    Add a Review
                  </h4>
                  <p className="mt-1 text-xs text-[#888]">
                    Share your experience with the materials, finish, and daily usability.
                  </p>

                  <div className="mt-4">
                    <label className="mb-1.5 block font-heading text-xs font-bold uppercase text-[#555]">
                      Your Rating
                    </label>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className="p-0.5 transition-transform hover:scale-115"
                        >
                          <Star
                            className={`h-5 w-5 ${
                              star <= reviewRating
                                ? "fill-[#f5b301] text-[#f5b301]"
                                : "text-[#ccc]"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 space-y-3">
                    <input
                      type="text"
                      required
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      placeholder="Your name *"
                      className="h-10 w-full rounded-lg border border-[#e0e0e0] bg-white px-3.5 text-sm outline-none focus:border-[#d81b60]"
                    />
                    <input
                      type="text"
                      value={reviewTitle}
                      onChange={(e) => setReviewTitle(e.target.value)}
                      placeholder="Review headline"
                      className="h-10 w-full rounded-lg border border-[#e0e0e0] bg-white px-3.5 text-sm outline-none focus:border-[#d81b60]"
                    />
                    <textarea
                      required
                      rows={4}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Write your review *"
                      className="w-full rounded-lg border border-[#e0e0e0] bg-white p-3.5 text-sm outline-none focus:border-[#d81b60]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-4 rounded-full bg-[#d81b60] px-7 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-[#be1553]"
                  >
                    Submit Review
                  </button>
                </form>
              </div>
            )}

            {activeTab === "brand" && brandInfo && (
              <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-2xl bg-[#fafafa] p-8 text-center sm:flex-row sm:text-left">
                <div className="flex h-24 w-44 shrink-0 items-center justify-center rounded-xl border border-[#ececec] bg-white px-6 text-2xl">
                  <BrandWordmark brand={brandInfo.id} colored />
                </div>
                <div>
                  <p className="font-heading text-xs font-bold uppercase tracking-widest text-[#d81b60]">
                    {brandInfo.origin} · Est. {brandInfo.founded}
                  </p>
                  <h3 className="mt-1 font-heading text-xl font-bold text-[#242424]">
                    {brandInfo.tagline}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#666]">
                    {brandInfo.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigateShop({ brand: brandInfo.id })}
                    className="mt-4 font-heading text-xs font-bold uppercase tracking-wider text-[#d81b60] hover:underline"
                  >
                    Browse all {brandInfo.name} pieces →
                  </button>
                </div>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
                {[
                  {
                    icon: Truck,
                    title: "Express Worldwide Dispatch",
                    body: "Orders placed before 2:00 PM ship same business day in climate-neutral protective packaging. Free shipping over $500.",
                  },
                  {
                    icon: Clock,
                    title: "Estimated Arrival",
                    body: "UK & EU: 2–4 business days. North America: 3–6 business days with live DHL Express courier tracking.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "30-Day Home Trial",
                    body: "Experience the craftsmanship in your own light. Return unused pieces within 30 days with complimentary prepaid pickup.",
                  },
                ].map(({ icon: Icon, title, body }) => (
                  <div
                    key={title}
                    className="rounded-xl border border-[#efefef] p-6 text-center"
                  >
                    <Icon className="mx-auto h-8 w-8 stroke-[1.5] text-[#d81b60]" />
                    <h4 className="mt-3 font-heading text-sm font-bold text-[#242424]">
                      {title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#767676]">
                      {body}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =================================================
          "YOU MAY ALSO LIKE..." CAROUSEL (MATCHES IMAGE 4)
         ================================================= */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-heading text-[24px] font-bold tracking-[-0.01em] text-[#242424]">
            You may also like...
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRelatedPage((p) => (p === 0 ? 1 : 0))}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e5e5e5] text-[#555] transition-colors hover:border-[#242424] hover:text-[#242424]"
              aria-label="Previous related products"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setRelatedPage((p) => (p === 0 ? 1 : 0))}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e5e5e5] text-[#555] transition-colors hover:border-[#242424] hover:text-[#242424]"
              aria-label="Next related products"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          key={relatedPage}
          className="animate-wm-fade-in grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visibleRelated.map((rel) => (
            <ProductCard key={rel.id} product={rel} />
          ))}
        </div>

        {/* Pagination Dots (Matches Image 4 bottom center dots) */}
        <div className="mt-10 flex items-center justify-center gap-2.5">
          {[0, 1].map((dot) => (
            <button
              key={dot}
              type="button"
              onClick={() => setRelatedPage(dot)}
              aria-label={`Related page ${dot + 1}`}
              className={`h-2.5 w-2.5 rounded-full transition-all ${
                relatedPage === dot
                  ? "bg-[#242424]"
                  : "border border-[#b8b8b8] bg-transparent hover:border-[#242424]"
              }`}
            />
          ))}
        </div>
      </section>

      {/* =================================================
          FULLSCREEN IMAGE ZOOM LIGHTBOX (MATCHES PHOTOSWIPE)
         ================================================= */}
      <ImageZoomLightbox
        open={lightboxOpen}
        images={gallery}
        activeIndex={activeImageIdx}
        title={product.name}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={setActiveImageIdx}
        onNotify={(t, d) => pushToast(t, d, "info")}
      />
    </div>
  )
}
