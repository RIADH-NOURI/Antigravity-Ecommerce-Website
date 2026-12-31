import { useEffect, useState } from "react"
import { Send, Smartphone, Mail, ChevronUp } from "lucide-react"
import { WoodmartLogo, BrandWordmark } from "@/components/BrandLogos"
import { BLOG_POSTS, type BrandId } from "@/data/catalog"
import { useStore } from "@/context/StoreContext"

const FOOTER_BRANDS: BrandId[] = [
  "alessi",
  "evasolo",
  "flos",
  "hay",
  "joseph",
  "klober",
  "louispoulsen",
]

export function Footer() {
  const { navigateShop, navigateHome, navigateCheckout, setActiveBlogId, setWishlistOpen, pushToast } =
    useStore()
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 360)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  return (
    <footer className="mt-auto w-full">
      {/* Brand Logos Strip (Matches Image 5 exactly) */}
      <div className="border-t border-[#efefef] bg-white py-11">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 items-center justify-items-center gap-8 sm:grid-cols-4 lg:grid-cols-7">
            {FOOTER_BRANDS.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => navigateShop({ brand })}
                className="cursor-pointer text-[22px] text-[#9b9b9b] transition-all duration-200 hover:scale-105 hover:text-[#242424]"
                title={`Filter by ${brand}`}
              >
                <BrandWordmark brand={brand} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Dark Charcoal Footer (Matches Image 5) */}
      <div className="bg-[#1b1b1b] text-[#a5a5a5]">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Column 1: Brand & Contact Info */}
            <div className="lg:col-span-3">
              <button
                type="button"
                onClick={navigateHome}
                className="cursor-pointer text-white transition-opacity hover:opacity-90"
              >
                <WoodmartLogo />
              </button>
              <p className="mt-5 text-[14px] leading-[1.7] text-[#a8a8a8]">
                Discover a curated collection of modern furniture designed to bring
                comfort and elegance into your home.
              </p>
              <ul className="mt-6 space-y-2.5 text-[13.5px] text-[#b4b4b4]">
                <li className="flex items-center gap-2.5">
                  <Send className="h-3.5 w-3.5 shrink-0 text-white/70" />
                  <span>451 Wall Street, UK, London</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Smartphone className="h-3.5 w-3.5 shrink-0 text-white/70" />
                  <span>Phone: (064) 332-1233</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-white/70" />
                  <span>Fax: (099) 453-1357</span>
                </li>
              </ul>
            </div>

            {/* Column 2: RECENT POSTS */}
            <div className="lg:col-span-3">
              <h4 className="font-heading text-[13px] font-bold uppercase tracking-[0.08em] text-white">
                RECENT POSTS
              </h4>
              <div className="mt-5 divide-y divide-white/10">
                {BLOG_POSTS.slice(0, 2).map((post) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => setActiveBlogId(post.id)}
                    className="group flex w-full items-start gap-3.5 py-3.5 first:pt-0 last:pb-0 text-left"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-[58px] w-[72px] shrink-0 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="min-w-0">
                      <p className="font-heading text-[14px] font-semibold leading-snug text-white transition-colors group-hover:text-[#f06292]">
                        {post.title}
                      </p>
                      <p className="mt-1.5 text-[12px] text-[#888]">{post.date}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Column 3: OUR STORES */}
            <div className="lg:col-span-2">
              <h4 className="font-heading text-[13px] font-bold uppercase tracking-[0.08em] text-white">
                OUR STORES
              </h4>
              <ul className="mt-5 space-y-2.5 text-[14px]">
                {[
                  { city: "New York", highlight: false },
                  { city: "London SF", highlight: false },
                  { city: "Edinburgh", highlight: false },
                  { city: "Los Angeles", highlight: true },
                  { city: "Chicago", highlight: false },
                  { city: "Las Vegas", highlight: false },
                ].map((store) => (
                  <li key={store.city}>
                    <button
                      type="button"
                      onClick={() =>
                        pushToast(
                          `${store.city} Flagship Showroom`,
                          "Open Mon–Sat, 10:00 AM – 8:00 PM. Walk-ins welcome.",
                          "info"
                        )
                      }
                      className={`cursor-pointer transition-colors hover:text-white ${
                        store.highlight ? "font-semibold text-white" : "text-[#a5a5a5]"
                      }`}
                    >
                      {store.city}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: USEFUL LINKS */}
            <div className="lg:col-span-2">
              <h4 className="font-heading text-[13px] font-bold uppercase tracking-[0.08em] text-white">
                USEFUL LINKS
              </h4>
              <ul className="mt-5 space-y-2.5 text-[14px]">
                {[
                  {
                    label: "Privacy Policy",
                    action: () =>
                      pushToast("Privacy Policy", "Your personal data is protected with 256-bit encryption.", "info"),
                  },
                  {
                    label: "Returns",
                    action: () =>
                      pushToast("30-Day Easy Returns", "Complimentary return shipping on all orders.", "info"),
                  },
                  {
                    label: "Terms & Conditions",
                    action: () =>
                      pushToast("Terms & Conditions", "All products include our multi-year craft warranty.", "info"),
                  },
                  {
                    label: "Contact Us",
                    action: () =>
                      pushToast("Concierge Support", "Reach us at concierge@woodmart.design or (064) 332-1233.", "info"),
                  },
                  {
                    label: "Latest News",
                    action: () => setActiveBlogId(BLOG_POSTS[2].id),
                  },
                  {
                    label: "Our Sitemap",
                    action: () => navigateShop({ category: "All" }),
                  },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={item.action}
                      className="cursor-pointer text-[#a5a5a5] transition-colors hover:text-white"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 5: FOOTER MENU */}
            <div className="lg:col-span-2">
              <h4 className="font-heading text-[13px] font-bold uppercase tracking-[0.08em] text-white">
                FOOTER MENU
              </h4>
              <ul className="mt-5 space-y-2.5 text-[14px]">
                {[
                  {
                    label: "Instagram profile",
                    action: () =>
                      pushToast("@woodmart.studio", "Follow our latest Scandinavian interiors showcase.", "info"),
                  },
                  {
                    label: "New Collection",
                    action: () => navigateShop({ sortBy: "latest" }),
                  },
                  {
                    label: "Accessories",
                    action: () => navigateShop({ category: "Accessories" }),
                  },
                  {
                    label: "Wishlist",
                    action: () => setWishlistOpen(true),
                  },
                  {
                    label: "Checkout",
                    action: () => navigateCheckout(),
                  },
                  {
                    label: "Shop Catalog",
                    italic: true,
                    action: () => navigateShop({ category: "All" }),
                  },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={item.action}
                      className={`cursor-pointer text-[#a5a5a5] transition-colors hover:text-white ${
                        item.italic ? "italic" : ""
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Payment Icons Bar */}
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
            <p className="text-center font-heading text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9a9a9a] sm:text-left">
              <span className="text-white">WOODMART</span> © 2026 CREATED BY{" "}
              <span className="text-[#e22d2d]">X</span>
              <span className="text-white">TEMOS STUDIO.</span> PREMIUM E-COMMERCE
              SOLUTIONS.
            </p>

            {/* Clean Payment Badges (Matching Image 5) */}
            <div className="flex items-center gap-1.5">
              <span className="inline-flex h-6 items-center rounded-[3px] bg-[#1a1f71] px-2 font-heading text-[10px] font-extrabold italic tracking-wider text-white">
                VISA
              </span>
              <span className="inline-flex h-6 items-center rounded-[3px] bg-[#262626] px-2">
                <span className="h-3.5 w-3.5 rounded-full bg-[#eb001b]" />
                <span className="-ml-1.5 h-3.5 w-3.5 rounded-full bg-[#f79e1b]/90" />
              </span>
              <span className="inline-flex h-6 items-center rounded-[3px] bg-[#0070ba] px-2 font-heading text-[9.5px] font-bold italic text-white">
                PayPal
              </span>
              <span className="inline-flex h-6 items-center rounded-[3px] bg-[#2e77bc] px-1.5 font-heading text-[8px] font-bold leading-none text-white">
                AMEX
              </span>
              <span className="inline-flex h-6 items-center rounded-[3px] bg-[#1a1f71] px-2 font-heading text-[9px] font-bold text-white">
                ELECTRON
              </span>
              <span className="inline-flex h-6 items-center rounded-[3px] bg-[#2b2b2b] px-2">
                <span className="h-3.5 w-3.5 rounded-full bg-[#cc0000]" />
                <span className="-ml-1.5 h-3.5 w-3.5 rounded-full bg-[#0099df]/90" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Scroll-to-Top Button (Matches Image 2 & 5 bottom-right circular white button) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed right-5 bottom-5 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#333] shadow-[0_6px_22px_rgba(0,0,0,0.16)] ring-1 ring-black/5 transition-all duration-300 hover:bg-[#d81b60] hover:text-white ${
          showScrollTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ChevronUp className="h-5 w-5" />
      </button>
    </footer>
  )
}
