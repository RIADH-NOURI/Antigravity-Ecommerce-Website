import { useState, useRef, useEffect } from "react"
import {
  Search,
  Heart,
  ShoppingCart,
  ChevronDown,
  Menu,
  X,
  User,
  LogOut,
  Shuffle,
  Package,
} from "lucide-react"
import { useStore } from "@/context/StoreContext"
import { WoodmartLogo, BrandWordmark } from "@/components/BrandLogos"
import { BLOG_POSTS, BRANDS, CATEGORIES, COLOR_FILTERS, PRODUCTS } from "@/data/catalog"

function MenuRibbon({
  text,
  color = "pink",
}: {
  text: string
  color?: "pink" | "red" | "amber"
}) {
  const bg =
    color === "red"
      ? "bg-[#e22d2d]"
      : color === "amber"
      ? "bg-[#e8a628] text-[#1a1a1a]"
      : "bg-[#d81b60]"
  return (
    <span
      className={`ml-2 inline-block px-1.5 py-[2px] font-heading text-[9px] font-bold uppercase leading-none tracking-wider text-white ${bg}`}
    >
      {text}
    </span>
  )
}

export function Header() {
  const {
    page,
    navigateHome,
    navigateShop,
    navigateProduct,
    navigateCheckout,
    cartCount,
    cartSubtotal,
    cartBadgeTick,
    wishlist,
    wishlistBadgeTick,
    compareIds,
    setCartOpen,
    setWishlistOpen,
    setSearchOpen,
    setAuthOpen,
    setCompareOpen,
    setSizeGuideOpen,
    setActiveBlogId,
    user,
    logoutUser,
  } = useStore()

  const [openMenu, setOpenMenu] = useState<"shop" | "blog" | "pages" | "elements" | null>(null)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleMouseEnter = (menu: "shop" | "blog" | "pages" | "elements") => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    setOpenMenu(menu)
  }

  const handleMouseLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null)
    }, 140)
  }

  const closeAllDropdowns = () => {
    setOpenMenu(null)
    setUserMenuOpen(false)
  }

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-[#1a1a1a] text-white transition-colors duration-300 ${
        scrolled ? "border-b border-white/10" : ""
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile trigger + Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-md text-white/85 transition-colors hover:bg-white/10 lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => {
              closeAllDropdowns()
              navigateHome()
            }}
            className="cursor-pointer text-white transition-opacity hover:opacity-90"
          >
            <WoodmartLogo />
          </button>
        </div>

        {/* Center Navigation (Dark WoodMart Mega-Menus matching Image 4) */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          <button
            type="button"
            onClick={() => {
              closeAllDropdowns()
              navigateHome()
            }}
            className={`relative py-6 font-heading text-[12px] font-bold uppercase tracking-[0.07em] transition-colors ${
              page === "home" ? "text-white" : "text-white/80 hover:text-white"
            }`}
          >
            HOME
            {page === "home" && (
              <span className="absolute right-0 bottom-4 left-0 h-[2px] bg-[#d81b60]" />
            )}
          </button>

          {/* SHOP Dark Mega-Menu */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter("shop")}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => {
                closeAllDropdowns()
                navigateShop({ category: "All" })
              }}
              className={`relative inline-flex items-center gap-1 py-6 font-heading text-[12px] font-bold uppercase tracking-[0.07em] transition-colors ${
                page === "shop" || page === "product"
                  ? "text-white"
                  : "text-white/80 hover:text-white"
              }`}
            >
              SHOP
              <ChevronDown
                className={`h-3.5 w-3.5 opacity-60 transition-transform duration-200 ${
                  openMenu === "shop" ? "rotate-180 opacity-100" : ""
                }`}
              />
              {(page === "shop" || page === "product") && (
                <span className="absolute right-0 bottom-4 left-0 h-[2px] bg-[#d81b60]" />
              )}
            </button>

            {openMenu === "shop" && (
              <div className="animate-wm-dropdown absolute top-full left-1/2 z-50 grid w-[820px] -translate-x-1/2 grid-cols-12 border-t border-white/10 bg-[#101010] text-white shadow-[0_24px_55px_rgba(0,0,0,0.45)]">
                {/* Col 1: Shop Categories */}
                <div className="col-span-4 px-7 py-7">
                  <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-white">
                    SHOP CATEGORIES
                  </p>
                  <ul className="mt-4 space-y-2.5 text-[13.5px]">
                    {CATEGORIES.map((cat, idx) => (
                      <li key={cat.id}>
                        <button
                          type="button"
                          onClick={() => {
                            closeAllDropdowns()
                            navigateShop({ category: cat.id })
                          }}
                          className="flex w-full items-center justify-between text-left text-[#a8a8a8] transition-colors hover:text-white"
                        >
                          <span className="inline-flex items-center">
                            {cat.label}
                            {idx === 1 && <MenuRibbon text="HOT" color="red" />}
                          </span>
                          <span className="text-[11px] text-[#666]">{cat.count}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Col 2: Product Layouts & Filters */}
                <div className="col-span-4 px-7 py-7">
                  <p className="inline-flex items-center font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-white">
                    CURATED VIEWS
                    <MenuRibbon text="NEW" color="amber" />
                  </p>
                  <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#a8a8a8]">
                    {[
                      {
                        label: "On Sale Offers",
                        ribbon: { text: "SALE", color: "pink" as const },
                        action: () => navigateShop({ onSaleOnly: true }),
                      },
                      {
                        label: "Top Rated Pieces",
                        action: () => navigateShop({ sortBy: "rating" }),
                      },
                      {
                        label: "Ready In Stock",
                        action: () => navigateShop({ inStockOnly: true }),
                      },
                      {
                        label: "2-Column Gallery",
                        action: () => navigateShop({ gridCols: 2 }),
                      },
                      {
                        label: "4-Column Grid",
                        action: () => navigateShop({ gridCols: 4 }),
                      },
                      {
                        label: "List View Catalog",
                        action: () => navigateShop({ gridCols: 1 }),
                      },
                    ].map((item) => (
                      <li key={item.label}>
                        <button
                          type="button"
                          onClick={() => {
                            closeAllDropdowns()
                            item.action()
                          }}
                          className="inline-flex items-center text-left transition-colors hover:text-white"
                        >
                          {item.label}
                          {item.ribbon && (
                            <MenuRibbon
                              text={item.ribbon.text}
                              color={item.ribbon.color}
                            />
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Col 3: Right Dark Sidebar - Featured Products */}
                <div className="col-span-4 border-l border-white/10 bg-[#161616] px-7 py-7">
                  <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-white">
                    FEATURED PRODUCTS
                  </p>
                  <div className="mt-4 divide-y divide-white/10">
                    {PRODUCTS.slice(0, 3).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          closeAllDropdowns()
                          navigateProduct(item.id)
                        }}
                        className="group flex w-full items-center gap-3.5 py-3 first:pt-0 last:pb-0 text-left"
                      >
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="h-14 w-14 shrink-0 bg-white object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-heading text-[13px] font-semibold text-white transition-colors group-hover:text-[#f06292]">
                            {item.name}
                          </p>
                          <p className="mt-1 font-heading text-xs font-bold text-[#d81b60]">
                            ${item.price.toFixed(2)}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* BLOG Dark Mega-Menu (Exact match to Image 4) */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter("blog")}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "blog" ? null : "blog")}
              className="inline-flex items-center gap-1 py-6 font-heading text-[12px] font-bold uppercase tracking-[0.07em] text-white/80 transition-colors hover:text-white"
            >
              BLOG
              <ChevronDown
                className={`h-3.5 w-3.5 opacity-60 transition-transform duration-200 ${
                  openMenu === "blog" ? "rotate-180 opacity-100" : ""
                }`}
              />
            </button>

            {openMenu === "blog" && (
              <div className="animate-wm-dropdown absolute top-full left-1/2 z-50 grid w-[820px] -translate-x-1/2 grid-cols-12 border-t border-white/10 bg-[#101010] text-white shadow-[0_24px_55px_rgba(0,0,0,0.45)]">
                {/* Column 1: BLOG TYPES */}
                <div className="col-span-4 px-7 py-7">
                  <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-white">
                    BLOG TYPES
                  </p>
                  <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#a8a8a8]">
                    {[
                      { label: "Alternative" },
                      { label: "Small images" },
                      { label: "Blog chess" },
                      { label: "Grid" },
                      { label: "Meta on image", ribbon: { text: "FEATURES", color: "red" as const } },
                      { label: "Infinite scrolling" },
                      { label: "Blog flat" },
                      { label: "Default flat", ribbon: { text: "NEW", color: "amber" as const } },
                      { label: "Blog mask" },
                    ].map((entry, idx) => (
                      <li key={entry.label}>
                        <button
                          type="button"
                          onClick={() => {
                            closeAllDropdowns()
                            setActiveBlogId(BLOG_POSTS[idx % BLOG_POSTS.length].id)
                          }}
                          className="inline-flex items-center text-left transition-colors hover:text-white"
                        >
                          {entry.label}
                          {entry.ribbon && (
                            <MenuRibbon
                              text={entry.ribbon.text}
                              color={entry.ribbon.color}
                            />
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2: SINGLE POSTS */}
                <div className="col-span-3 px-5 py-7">
                  <div className="flex items-center gap-2">
                    <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-white">
                      SINGLE POSTS
                    </p>
                    <MenuRibbon text="EXAMPLES" color="pink" />
                  </div>
                  <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#a8a8a8]">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                      <li key={num}>
                        <button
                          type="button"
                          onClick={() => {
                            closeAllDropdowns()
                            setActiveBlogId(BLOG_POSTS[(num - 1) % BLOG_POSTS.length].id)
                          }}
                          className="text-left transition-colors hover:text-white"
                        >
                          Post example #{num}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 3: RECENT POSTS (Right dark surface matching Image 4) */}
                <div className="col-span-5 border-l border-white/10 bg-[#161616] px-7 py-7">
                  <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-white">
                    RECENT POSTS
                  </p>
                  <div className="mt-5 divide-y divide-white/10">
                    {BLOG_POSTS.map((post) => (
                      <button
                        key={post.id}
                        type="button"
                        onClick={() => {
                          closeAllDropdowns()
                          setActiveBlogId(post.id)
                        }}
                        className="group flex w-full items-start gap-4 py-3.5 first:pt-0 last:pb-0 text-left"
                      >
                        <img
                          src={post.image}
                          alt={post.title}
                          className="h-[58px] w-[72px] shrink-0 object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="min-w-0">
                          <p className="font-heading text-[13.5px] font-semibold leading-snug text-white transition-colors group-hover:text-[#f06292]">
                            {post.title}
                          </p>
                          <p className="mt-1.5 text-[12px] text-[#888]">{post.date}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* PAGES Dark Mega-Menu */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter("pages")}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "pages" ? null : "pages")}
              className="inline-flex items-center gap-1 py-6 font-heading text-[12px] font-bold uppercase tracking-[0.07em] text-white/80 transition-colors hover:text-white"
            >
              PAGES
              <ChevronDown
                className={`h-3.5 w-3.5 opacity-60 transition-transform duration-200 ${
                  openMenu === "pages" ? "rotate-180 opacity-100" : ""
                }`}
              />
            </button>

            {openMenu === "pages" && (
              <div className="animate-wm-dropdown absolute top-full left-1/2 z-50 grid w-[520px] -translate-x-1/2 grid-cols-2 border-t border-white/10 bg-[#101010] text-white shadow-[0_24px_55px_rgba(0,0,0,0.45)]">
                <div className="px-7 py-7">
                  <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-white">
                    STOREFRONT PAGES
                  </p>
                  <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#a8a8a8]">
                    {[
                      { label: "Home Editorial", action: () => navigateHome() },
                      { label: "Shop Catalog", action: () => navigateShop({ category: "All" }) },
                      {
                        label: "Product Details",
                        ribbon: { text: "HOT", color: "red" as const },
                        action: () => navigateProduct("smart-watches-wood-edition"),
                      },
                      { label: "Shopping Cart", action: () => setCartOpen(true) },
                      { label: "Checkout", action: () => navigateCheckout() },
                    ].map((item) => (
                      <li key={item.label}>
                        <button
                          type="button"
                          onClick={() => {
                            closeAllDropdowns()
                            item.action()
                          }}
                          className="inline-flex items-center text-left transition-colors hover:text-white"
                        >
                          {item.label}
                          {item.ribbon && (
                            <MenuRibbon
                              text={item.ribbon.text}
                              color={item.ribbon.color}
                            />
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-l border-white/10 bg-[#161616] px-7 py-7">
                  <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-white">
                    CUSTOMER UTILITIES
                  </p>
                  <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#a8a8a8]">
                    {[
                      {
                        label: `Wishlist (${wishlist.length})`,
                        action: () => setWishlistOpen(true),
                      },
                      {
                        label: `Compare Products (${compareIds.length})`,
                        action: () => setCompareOpen(true),
                      },
                      {
                        label: "Size & Dimension Guide",
                        action: () => setSizeGuideOpen(true),
                      },
                      {
                        label: "Product Search",
                        action: () => setSearchOpen(true),
                      },
                      {
                        label: "My Account / Sign In",
                        action: () => setAuthOpen(true),
                      },
                    ].map((item) => (
                      <li key={item.label}>
                        <button
                          type="button"
                          onClick={() => {
                            closeAllDropdowns()
                            item.action()
                          }}
                          className="text-left transition-colors hover:text-white"
                        >
                          {item.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* ELEMENTS Dark Mega-Menu */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter("elements")}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "elements" ? null : "elements")}
              className="inline-flex items-center gap-1 py-6 font-heading text-[12px] font-bold uppercase tracking-[0.07em] text-white/80 transition-colors hover:text-white"
            >
              ELEMENTS
              <ChevronDown
                className={`h-3.5 w-3.5 opacity-60 transition-transform duration-200 ${
                  openMenu === "elements" ? "rotate-180 opacity-100" : ""
                }`}
              />
            </button>

            {openMenu === "elements" && (
              <div className="animate-wm-dropdown absolute top-full left-1/2 z-50 grid w-[580px] -translate-x-1/2 grid-cols-12 border-t border-white/10 bg-[#101010] text-white shadow-[0_24px_55px_rgba(0,0,0,0.45)]">
                <div className="col-span-7 px-7 py-7">
                  <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-white">
                    DESIGN HOUSES
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {BRANDS.map((brand) => (
                      <button
                        key={brand.id}
                        type="button"
                        onClick={() => {
                          closeAllDropdowns()
                          navigateShop({ brand: brand.id })
                        }}
                        className="flex flex-col items-start border border-white/10 px-3 py-2.5 text-left text-white/80 transition-colors hover:border-[#d81b60] hover:text-white"
                      >
                        <span className="text-sm">
                          <BrandWordmark brand={brand.id} />
                        </span>
                        <span className="mt-1 text-[11px] text-[#777]">
                          {brand.origin}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="col-span-5 border-l border-white/10 bg-[#161616] px-7 py-7">
                  <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-white">
                    SHOP BY FINISH
                  </p>
                  <ul className="mt-4 space-y-3 text-[13.5px] text-[#a8a8a8]">
                    {COLOR_FILTERS.map((c) => (
                      <li key={c.name}>
                        <button
                          type="button"
                          onClick={() => {
                            closeAllDropdowns()
                            navigateShop({ color: c.name })
                          }}
                          className="flex items-center gap-3 transition-colors hover:text-white"
                        >
                          <span
                            className="h-4 w-4 rounded-full border border-white/25"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span>{c.name}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              closeAllDropdowns()
              navigateShop({ onSaleOnly: true })
            }}
            className="py-6 font-heading text-[12px] font-bold uppercase tracking-[0.07em] text-white/80 transition-colors hover:text-[#f06292]"
          >
            BUY
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen((v) => !v)}
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/15"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#d81b60] text-[10px] font-bold">
                  {user.avatarInitials}
                </span>
                <span className="max-w-[90px] truncate">{user.name}</span>
                <ChevronDown className="h-3 w-3 opacity-75" />
              </button>
              {userMenuOpen && (
                <div className="animate-wm-dropdown absolute right-0 top-full z-50 mt-2 w-56 border border-white/10 bg-[#111111] p-2 text-white shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                  <div className="border-b border-white/10 px-3 py-2.5">
                    <p className="font-heading text-xs font-bold text-white">{user.name}</p>
                    <p className="truncate text-[11px] text-[#888]">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false)
                      setWishlistOpen(true)
                    }}
                    className="mt-1 flex w-full items-center gap-2.5 px-3 py-2 text-xs text-[#b8b8b8] transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <Heart className="h-3.5 w-3.5 text-[#d81b60]" />
                    My Wishlist ({wishlist.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false)
                      navigateCheckout()
                    }}
                    className="flex w-full items-center gap-2.5 px-3 py-2 text-xs text-[#b8b8b8] transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <Package className="h-3.5 w-3.5" />
                    Checkout &amp; Orders
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false)
                      logoutUser()
                    }}
                    className="mt-1 flex w-full items-center gap-2.5 border-t border-white/10 px-3 py-2 text-xs text-[#f06292] transition-colors hover:bg-white/5"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setAuthOpen(true)}
              className="hidden sm:inline-block font-heading text-[11.5px] font-bold uppercase tracking-[0.07em] text-white/90 transition-colors hover:text-white"
            >
              LOGIN / REGISTER
            </button>
          )}

          {/* Fullscreen Search Trigger */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Search products"
            title="Search (Ctrl+K)"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          {/* Compare Icon */}
          {compareIds.length > 0 && (
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              className="relative hidden sm:flex h-9 w-9 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Compare products"
              title="Compare products"
            >
              <Shuffle className="h-[17px] w-[17px]" />
              <span className="absolute -top-0.5 -right-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#d81b60] px-1 font-heading text-[10px] font-bold text-white">
                {compareIds.length}
              </span>
            </button>
          )}

          {/* Wishlist Heart Icon + Magenta Badge */}
          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Wishlist"
            title="Wishlist"
          >
            <Heart className="h-[18px] w-[18px]" />
            <span
              key={wishlistBadgeTick}
              className="animate-wm-badge-pop absolute top-0.5 right-0 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[#d81b60] px-1 font-heading text-[9.5px] font-bold text-white"
            >
              {wishlist.length}
            </span>
          </button>

          {/* Shopping Cart Icon + Magenta Badge + Subtotal */}
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="group flex items-center gap-2 rounded-full py-1 pl-1.5 pr-2 text-white/95 transition-colors hover:bg-white/10"
            aria-label="Shopping cart"
          >
            <span className="relative flex h-8 w-8 items-center justify-center">
              <ShoppingCart className="h-[18px] w-[18px] transition-transform group-hover:scale-105" />
              <span
                key={cartBadgeTick}
                className="animate-wm-badge-pop absolute -top-0.5 -right-1 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[#d81b60] px-1 font-heading text-[9.5px] font-bold text-white"
              >
                {cartCount}
              </span>
            </span>
            <span className="hidden sm:inline font-heading text-[13px] font-semibold tracking-tight">
              ${cartSubtotal.toFixed(2)}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="animate-wm-fade-in fixed inset-0 bg-black/60"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 flex w-[300px] max-w-[85vw] flex-col bg-[#111111] p-6 text-white">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <WoodmartLogo />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-5 flex flex-col gap-1">
              {[
                { label: "Home", action: () => navigateHome() },
                { label: "Shop All Products", action: () => navigateShop({ category: "All" }) },
                { label: "Accessories", action: () => navigateShop({ category: "Accessories" }) },
                { label: "Furniture", action: () => navigateShop({ category: "Furniture" }) },
                { label: "Lighting", action: () => navigateShop({ category: "Lighting" }) },
                {
                  label: "Featured Watch Edition",
                  action: () => navigateProduct("smart-watches-wood-edition"),
                },
                { label: "Seasonal Sale", action: () => navigateShop({ onSaleOnly: true }) },
                { label: "Checkout", action: () => navigateCheckout() },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    item.action()
                  }}
                  className="px-3 py-2.5 text-left font-heading text-sm font-semibold text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="mt-auto border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false)
                  setAuthOpen(true)
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#d81b60] py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-white"
              >
                <User className="h-4 w-4" />
                {user ? user.name : "Login / Register"}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
