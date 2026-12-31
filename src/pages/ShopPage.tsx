import { useMemo, useState } from "react"
import {
  Search,
  List,
  LayoutGrid,
  Grid2x2,
  Grid3x3,
  ChevronDown,
  Star,
  SlidersHorizontal,
  X,
  Check,
} from "lucide-react"
import { useStore, type ShopFilterState } from "@/context/StoreContext"
import { BRANDS, CATEGORIES, COLOR_FILTERS, type BrandId } from "@/data/catalog"
import { BrandWordmark } from "@/components/BrandLogos"
import { ProductCard } from "@/components/ProductCard"

const SIDEBAR_BRANDS: BrandId[] = ["alessi", "evasolo", "flos", "klober", "roshults", "hay"]

const SORT_OPTIONS: Array<{ value: ShopFilterState["sortBy"]; label: string }> = [
  { value: "default", label: "Default sorting" },
  { value: "popularity", label: "Sort by popularity" },
  { value: "rating", label: "Sort by average rating" },
  { value: "latest", label: "Sort by latest" },
  { value: "price-asc", label: "Sort by price: low to high" },
  { value: "price-desc", label: "Sort by price: high to low" },
]

export function ShopPage() {
  const {
    products,
    filters,
    updateFilters,
    resetFilters,
    navigateHome,
    navigateProduct,
  } = useStore()

  const [brandSearch, setBrandSearch] = useState("")
  const [sortMenuOpen, setSortMenuOpen] = useState(false)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const filteredBrands = useMemo(() => {
    const q = brandSearch.trim().toLowerCase()
    const list = BRANDS.filter((b) =>
      SIDEBAR_BRANDS.includes(b.id) || q.length > 0
    )
    if (!q) return list
    return list.filter((b) => b.name.toLowerCase().includes(q))
  }, [brandSearch])

  const colorCounts = useMemo(() => {
    const map: Record<string, number> = {}
    for (const c of COLOR_FILTERS) {
      map[c.name] = products.filter((p) =>
        p.colors.some((pc) => pc.name === c.name)
      ).length
    }
    return map
  }, [products])

  const filteredProducts = useMemo(() => {
    let list = [...products]

    if (filters.category !== "All") {
      list = list.filter((p) => p.categories.includes(filters.category))
    }
    if (filters.brand) {
      list = list.filter((p) => p.brand === filters.brand)
    }
    if (filters.color) {
      list = list.filter((p) => p.colors.some((c) => c.name === filters.color))
    }
    if (filters.maxPrice < 1300) {
      list = list.filter((p) => p.price <= filters.maxPrice)
    }
    if (filters.onSaleOnly) {
      list = list.filter((p) => p.onSale)
    }
    if (filters.inStockOnly) {
      list = list.filter((p) => p.inStock)
    }
    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.trim().toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.categories.some((c) => c.toLowerCase().includes(q))
      )
    }

    switch (filters.sortBy) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        list.sort((a, b) => b.price - a.price)
        break
      case "rating":
        list.sort((a, b) => b.rating - a.rating)
        break
      case "popularity":
        list.sort((a, b) => b.reviewCount - a.reviewCount)
        break
      case "latest":
        list.sort((a, b) => Number(Boolean(b.newArrival)) - Number(Boolean(a.newArrival)))
        break
      default:
        break
    }

    return list.slice(0, filters.perPage)
  }, [products, filters])

  const topRatedProducts = useMemo(
    () =>
      [...products]
        .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
        .slice(0, 3),
    [products]
  )

  const hasActiveFilters =
    filters.category !== "All" ||
    Boolean(filters.brand) ||
    Boolean(filters.color) ||
    filters.maxPrice < 1300 ||
    filters.onSaleOnly ||
    filters.inStockOnly ||
    Boolean(filters.searchQuery.trim())

  const activeSortLabel =
    SORT_OPTIONS.find((o) => o.value === filters.sortBy)?.label || "Default sorting"

  const gridClass =
    filters.gridCols === 1
      ? "grid-cols-1"
      : filters.gridCols === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : filters.gridCols === 4
      ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"

  const SidebarContent = (
    <div className="space-y-8">
      {/* Categories */}
      <div className="border-b border-[#efefef] pb-7">
        <h3 className="font-heading text-[13.5px] font-bold uppercase tracking-[0.06em] text-[#242424]">
          Product Categories
        </h3>
        <ul className="mt-4 space-y-2">
          {CATEGORIES.map((cat) => {
            const active = filters.category === cat.id
            return (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => updateFilters({ category: cat.id })}
                  className={`flex w-full items-center justify-between text-left text-[14px] transition-colors ${
                    active
                      ? "font-semibold text-[#d81b60]"
                      : "text-[#666] hover:text-[#242424]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] ${
                      active
                        ? "border-[#d81b60] bg-[#d81b60] text-white"
                        : "border-[#e5e5e5] text-[#888]"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Filter by Price */}
      <div className="border-b border-[#efefef] pb-7">
        <h3 className="font-heading text-[13.5px] font-bold uppercase tracking-[0.06em] text-[#242424]">
          Filter by Price
        </h3>
        <div className="mt-4">
          <input
            type="range"
            min={150}
            max={1300}
            step={25}
            value={filters.maxPrice}
            onChange={(e) => updateFilters({ maxPrice: Number(e.target.value) })}
            className="wm-range w-full"
          />
          <div className="mt-3 flex items-center justify-between text-xs text-[#767676]">
            <span>
              Price: <strong className="text-[#242424]">$0 — ${filters.maxPrice}</strong>
            </span>
            {filters.maxPrice < 1300 && (
              <button
                type="button"
                onClick={() => updateFilters({ maxPrice: 1300 })}
                className="font-semibold text-[#d81b60] hover:underline"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filter by Color (Matches Image 2 top-left circular swatch + pill count) */}
      <div className="border-b border-[#efefef] pb-7">
        <h3 className="font-heading text-[13.5px] font-bold uppercase tracking-[0.06em] text-[#242424]">
          Filter by Color
        </h3>
        <ul className="mt-4 space-y-2.5">
          {COLOR_FILTERS.map((c) => {
            const active = filters.color === c.name
            return (
              <li key={c.name}>
                <button
                  type="button"
                  onClick={() =>
                    updateFilters({ color: active ? null : c.name })
                  }
                  className="group flex w-full items-center justify-between text-left"
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full border border-black/10 transition-transform group-hover:scale-110 ${
                        active ? "ring-2 ring-[#d81b60] ring-offset-2" : ""
                      }`}
                      style={{ backgroundColor: c.hex }}
                    >
                      {active && (
                        <Check
                          className={`h-3 w-3 ${
                            c.name === "Charcoal" || c.name === "Warm Walnut"
                              ? "text-white"
                              : "text-[#242424]"
                          }`}
                        />
                      )}
                    </span>
                    <span
                      className={`text-[14px] ${
                        active
                          ? "font-semibold text-[#242424]"
                          : "text-[#666] group-hover:text-[#242424]"
                      }`}
                    >
                      {c.name}
                    </span>
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] ${
                      active
                        ? "border-[#d81b60] bg-[#d81b60] text-white"
                        : "border-[#e5e5e5] text-[#888]"
                    }`}
                  >
                    {colorCounts[c.name] ?? 0}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Filter by Brand (Matches Image 2 exactly: Find a Brand pill + ALESSI, eva solo, FLOS, KLÖBER, RÖSHULTS) */}
      <div className="border-b border-[#efefef] pb-7">
        <h3 className="font-heading text-[13.5px] font-bold uppercase tracking-[0.06em] text-[#242424]">
          FILTER BY BRAND
        </h3>
        <div className="relative mt-4">
          <input
            type="text"
            value={brandSearch}
            onChange={(e) => setBrandSearch(e.target.value)}
            placeholder="Find a Brand"
            className="h-10 w-full rounded-full border border-[#e2e2e2] bg-white pr-9 pl-4 text-sm text-[#242424] outline-none transition-colors focus:border-[#d81b60]"
          />
          <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#777]" />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4">
          {filteredBrands.map((brand) => {
            const active = filters.brand === brand.id
            return (
              <button
                key={brand.id}
                type="button"
                onClick={() =>
                  updateFilters({ brand: active ? null : brand.id })
                }
                className={`flex h-10 items-center justify-start rounded-md px-2 text-left text-[17px] transition-all ${
                  active
                    ? "bg-[#fdf2f6] ring-1 ring-[#d81b60]"
                    : "opacity-85 hover:opacity-100 hover:bg-[#f7f7f7]"
                }`}
              >
                <BrandWordmark brand={brand.id} colored />
              </button>
            )
          })}
        </div>
      </div>

      {/* Product Status (Matches Image 2: On sale / In stock checkboxes) */}
      <div className="border-b border-[#efefef] pb-7">
        <h3 className="font-heading text-[13.5px] font-bold uppercase tracking-[0.06em] text-[#242424]">
          PRODUCT STATUS
        </h3>
        <div className="mt-4 space-y-3">
          <label className="flex cursor-pointer items-center gap-2.5 text-[14px] text-[#666] hover:text-[#242424]">
            <input
              type="checkbox"
              checked={filters.onSaleOnly}
              onChange={(e) => updateFilters({ onSaleOnly: e.target.checked })}
              className="h-4 w-4 rounded border-[#d4d4d4] accent-[#d81b60]"
            />
            <span>On sale</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2.5 text-[14px] text-[#666] hover:text-[#242424]">
            <input
              type="checkbox"
              checked={filters.inStockOnly}
              onChange={(e) => updateFilters({ inStockOnly: e.target.checked })}
              className="h-4 w-4 rounded border-[#d4d4d4] accent-[#d81b60]"
            />
            <span>In stock</span>
          </label>
        </div>
      </div>

      {/* Top Rated Products (Matches Image 2 bottom-left: Classic wooden chair + gold stars) */}
      <div>
        <h3 className="font-heading text-[13.5px] font-bold uppercase tracking-[0.06em] text-[#242424]">
          TOP RATED PRODUCTS
        </h3>
        <div className="mt-4 space-y-4">
          {topRatedProducts.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => navigateProduct(p.id)}
              className="group flex w-full items-center gap-3.5 text-left"
            >
              <img
                src={p.images[0]}
                alt={p.name}
                className="h-16 w-16 shrink-0 bg-[#f7f7f7] object-cover transition-transform group-hover:scale-105"
              />
              <div className="min-w-0">
                <p className="truncate font-heading text-[13.5px] font-semibold text-[#242424] transition-colors group-hover:text-[#d81b60]">
                  {p.name}
                </p>
                <div className="mt-1 flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-3 w-3 fill-[#f5b301] text-[#f5b301]"
                    />
                  ))}
                </div>
                <p className="mt-1 font-heading text-xs font-bold text-[#d81b60]">
                  ${p.price.toFixed(2)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <div className="animate-wm-fade-in mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Desktop Left Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">{SidebarContent}</aside>

        {/* Main Products Column */}
        <div className="lg:col-span-9">
          {/* Top Shop Toolbar (Matches Image 2 exactly) */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-[#efefef] pb-4">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-[14px]">
              <button
                type="button"
                onClick={navigateHome}
                className="text-[#888] transition-colors hover:text-[#242424]"
              >
                Home
              </button>
              <span className="text-[#bbb]">/</span>
              <span className="font-heading font-semibold text-[#242424]">
                {filters.category === "All" ? "Shop" : filters.category}
              </span>
            </div>

            {/* Right Controls: Mobile Filters + Show 9/12/18/24 + Grid Switcher + Animated Sorting Dropdown */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {/* Mobile filter drawer trigger */}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e0e0e0] px-3.5 py-1.5 text-xs font-semibold text-[#242424] lg:hidden"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Filters
              </button>

              {/* Show: 9 / 12 / 18 / 24 */}
              <div className="hidden items-center gap-1.5 text-[13.5px] text-[#888] sm:flex">
                <span className="font-heading font-semibold text-[#242424]">Show :</span>
                {([9, 12, 18, 24] as const).map((count, i) => (
                  <span key={count} className="inline-flex items-center gap-1.5">
                    {i > 0 && <span className="text-[#d0d0d0]">/</span>}
                    <button
                      type="button"
                      onClick={() => updateFilters({ perPage: count })}
                      className={`cursor-pointer transition-colors ${
                        filters.perPage === count
                          ? "font-bold text-[#242424]"
                          : "text-[#888] hover:text-[#242424]"
                      }`}
                    >
                      {count}
                    </button>
                  </span>
                ))}
              </div>

              {/* Grid View Toggles */}
              <div className="hidden items-center gap-1.5 md:flex">
                {[
                  { cols: 1 as const, icon: List, title: "List view" },
                  { cols: 2 as const, icon: Grid2x2, title: "2 columns" },
                  { cols: 3 as const, icon: Grid3x3, title: "3 columns" },
                  { cols: 4 as const, icon: LayoutGrid, title: "4 columns" },
                ].map(({ cols, icon: Icon, title }) => (
                  <button
                    key={cols}
                    type="button"
                    title={title}
                    onClick={() => updateFilters({ gridCols: cols })}
                    className={`p-1 transition-colors ${
                      filters.gridCols === cols
                        ? "text-[#242424]"
                        : "text-[#b8b8b8] hover:text-[#555]"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </button>
                ))}
              </div>

              {/* Animated Custom Sorting Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setSortMenuOpen((o) => !o)}
                  className="flex min-w-[185px] items-center justify-between gap-3 border-b-2 border-[#e5e5e5] pb-1.5 text-[13.5px] font-medium text-[#242424] transition-colors hover:border-[#242424]"
                >
                  <span>{activeSortLabel}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#777] transition-transform duration-200 ${
                      sortMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {sortMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-20"
                      onClick={() => setSortMenuOpen(false)}
                    />
                    <div className="animate-wm-dropdown absolute right-0 top-full z-30 mt-2 w-56 rounded-xl border border-[#ececec] bg-white p-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.14)]">
                      {SORT_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            updateFilters({ sortBy: opt.value })
                            setSortMenuOpen(false)
                          }}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] transition-colors ${
                            filters.sortBy === opt.value
                              ? "bg-[#fdf2f6] font-semibold text-[#d81b60]"
                              : "text-[#444] hover:bg-[#f7f7f7]"
                          }`}
                        >
                          <span>{opt.label}</span>
                          {filters.sortBy === opt.value && (
                            <Check className="h-3.5 w-3.5" />
                          )}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Active Filters Chips */}
          {hasActiveFilters && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              {filters.category !== "All" && (
                <button
                  type="button"
                  onClick={() => updateFilters({ category: "All" })}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f5] px-3 py-1 text-xs font-medium text-[#333] hover:bg-[#ebebeb]"
                >
                  Category: {filters.category}
                  <X className="h-3 w-3" />
                </button>
              )}
              {filters.brand && (
                <button
                  type="button"
                  onClick={() => updateFilters({ brand: null })}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f5] px-3 py-1 text-xs font-medium text-[#333] hover:bg-[#ebebeb]"
                >
                  Brand: {BRANDS.find((b) => b.id === filters.brand)?.name}
                  <X className="h-3 w-3" />
                </button>
              )}
              {filters.color && (
                <button
                  type="button"
                  onClick={() => updateFilters({ color: null })}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f5] px-3 py-1 text-xs font-medium text-[#333] hover:bg-[#ebebeb]"
                >
                  Color: {filters.color}
                  <X className="h-3 w-3" />
                </button>
              )}
              {filters.maxPrice < 1300 && (
                <button
                  type="button"
                  onClick={() => updateFilters({ maxPrice: 1300 })}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f5] px-3 py-1 text-xs font-medium text-[#333] hover:bg-[#ebebeb]"
                >
                  Under ${filters.maxPrice}
                  <X className="h-3 w-3" />
                </button>
              )}
              {filters.onSaleOnly && (
                <button
                  type="button"
                  onClick={() => updateFilters({ onSaleOnly: false })}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#fdf2f6] px-3 py-1 text-xs font-medium text-[#d81b60]"
                >
                  On Sale
                  <X className="h-3 w-3" />
                </button>
              )}
              {filters.inStockOnly && (
                <button
                  type="button"
                  onClick={() => updateFilters({ inStockOnly: false })}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f5] px-3 py-1 text-xs font-medium text-[#333]"
                >
                  In Stock
                  <X className="h-3 w-3" />
                </button>
              )}
              {filters.searchQuery && (
                <button
                  type="button"
                  onClick={() => updateFilters({ searchQuery: "" })}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f5] px-3 py-1 text-xs font-medium text-[#333]"
                >
                  Search: "{filters.searchQuery}"
                  <X className="h-3 w-3" />
                </button>
              )}
              <button
                type="button"
                onClick={resetFilters}
                className="ml-1 text-xs font-semibold text-[#d81b60] hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#e0e0e0] py-20 text-center">
              <p className="font-heading text-lg font-bold text-[#242424]">
                No products match your filters
              </p>
              <p className="mt-1.5 text-sm text-[#888]">
                Try removing a filter or resetting to browse our full Scandinavian collection.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-full bg-[#d81b60] px-7 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-white hover:bg-[#be1553]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className={`grid gap-x-6 gap-y-10 ${gridClass}`}>
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  layout={filters.gridCols === 1 ? "list" : "grid"}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Slide-Over Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="animate-wm-fade-in fixed inset-0 bg-black/45 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 flex w-[320px] max-w-[88vw] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#efefef] px-6 py-4">
              <span className="font-heading text-sm font-bold uppercase tracking-wider text-[#242424]">
                Filter Products
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f5f5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">{SidebarContent}</div>
          </div>
        </div>
      )}
    </div>
  )
}
