import { useState } from "react"
import { ArrowRight, Plus } from "lucide-react"
import { useStore } from "@/context/StoreContext"

interface HotspotItem {
  id: string
  productId: string
  label: string
  category: string
  price: number
  image: string
  x: string
  y: string
  popoverAlign: "left" | "right"
}

const ROOM_HOTSPOTS: HotspotItem[] = [
  {
    id: "chair",
    productId: "nordic-lounge-oak-suite",
    label: "Nordic oak lounge armchair",
    category: "Furniture",
    price: 1249.0,
    image: "/images/wooden-chair.jpg",
    x: "60%",
    y: "64%",
    popoverAlign: "left",
  },
  {
    id: "table",
    productId: "beechwood-citrus-reamer",
    label: "Honed travertine side table",
    category: "Furniture",
    price: 429.0,
    image: "/images/travertine-table.jpg",
    x: "79%",
    y: "69%",
    popoverAlign: "right",
  },
]

export function HeroShowcase() {
  const { navigateProduct, navigateShop, addToCart } = useStore()
  const [activeHotspot, setActiveHotspot] = useState<string>("")

  return (
    <section className="relative flex min-h-[560px] w-full items-center overflow-hidden bg-[#1a1a1a] text-white lg:min-h-[640px]">
      {/* Full-bleed Architectural Interior Photo with Clean Flat Tint */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/images/hero-interior.jpg"
          alt="Scandinavian architectural living room"
          className="animate-wm-hero-img h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#141414]/42" />
      </div>

      {/* Interactive Shop-the-Look Hotspots (Desktop) */}
      <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
        {ROOM_HOTSPOTS.map((spot) => {
          const isOpen = activeHotspot === spot.id
          return (
            <div
              key={spot.id}
              style={{ left: spot.x, top: spot.y }}
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
            >
              <button
                type="button"
                onClick={() => setActiveHotspot(isOpen ? "" : spot.id)}
                onMouseEnter={() => setActiveHotspot(spot.id)}
                aria-label={`Inspect ${spot.label}`}
                className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#e5e5e5] bg-white text-[#242424] transition-transform duration-200 hover:scale-110"
              >
                <span className="animate-wm-hotspot-ping absolute inset-0 rounded-full bg-white/60" />
                <Plus
                  className={`relative z-10 h-4 w-4 transition-transform duration-200 ${
                    isOpen ? "rotate-45 text-[#d81b60]" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div
                  className={`animate-wm-dropdown absolute bottom-12 z-30 w-[256px] border border-[#e8e8e8] bg-white p-3.5 text-[#242424] ${
                    spot.popoverAlign === "right"
                      ? "right-0"
                      : "left-1/2 -translate-x-1/2"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={spot.image}
                      alt={spot.label}
                      onClick={() => navigateProduct(spot.productId)}
                      className="h-14 w-14 shrink-0 cursor-pointer bg-[#f7f7f7] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] text-[#9a9a9a]">{spot.category}</p>
                      <p
                        onClick={() => navigateProduct(spot.productId)}
                        className="mt-0.5 cursor-pointer truncate font-heading text-[13px] font-semibold text-[#242424] hover:text-[#d81b60]"
                      >
                        {spot.label}
                      </p>
                      <p className="mt-0.5 font-heading text-sm font-bold text-[#d81b60]">
                        ${spot.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2 border-t border-[#efefef] pt-2.5">
                    <button
                      type="button"
                      onClick={() => addToCart(spot.productId, 1, undefined, true)}
                      className="flex flex-1 items-center justify-center rounded-full bg-[#d81b60] py-1.5 font-heading text-[10.5px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#be1553]"
                    >
                      Add to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateProduct(spot.productId)}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-[#e0e0e0] text-[#242424] transition-colors hover:border-[#242424]"
                      title="View product details"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Foreground Copy & Flat Buttons */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="animate-wm-fade-up max-w-[540px]">
          <h1 className="font-heading text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl lg:text-[58px]">
            Quiet Nordic craft for modern living.
          </h1>

          <p className="mt-5 max-w-[450px] text-[15.5px] leading-[1.75] text-white/85">
            Discover our curated collection of solid white oak furniture,
            minimalist wooden accessories, and warm architectural lighting.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => navigateShop({ category: "All" })}
              className="inline-flex items-center gap-2 rounded-full bg-[#d81b60] px-8 py-3.5 font-heading text-xs font-bold uppercase tracking-[0.09em] text-white transition-colors hover:bg-[#be1553]"
            >
              Shop Collection
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => navigateProduct("smart-watches-wood-edition")}
              className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-transparent px-7 py-3.5 font-heading text-xs font-bold uppercase tracking-[0.09em] text-white transition-colors hover:bg-white hover:text-[#242424]"
            >
              View Watch Edition
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
