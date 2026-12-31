import { useState } from "react"
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Leaf,
  RotateCcw,
  BookOpen,
} from "lucide-react"
import { useStore } from "@/context/StoreContext"
import { BLOG_POSTS } from "@/data/catalog"
import { ProductCard } from "@/components/ProductCard"
import { HeroShowcase } from "@/components/HeroShowcase"

const CATEGORY_CARDS = [
  {
    name: "Accessories",
    count: "9 Products",
    image: "/images/wooden-camera.jpg",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    name: "Furniture",
    count: "3 Products",
    image: "/images/wooden-chair.jpg",
    span: "",
  },
  {
    name: "Lighting",
    count: "2 Products",
    image: "/images/pendant-lamp.jpg",
    span: "",
  },
  {
    name: "Clocks",
    count: "2 Products",
    image: "/images/watch-walnut.jpg",
    span: "",
  },
  {
    name: "Cooking",
    count: "1 Product",
    image: "/images/spice-rack.jpg",
    span: "",
  },
]

type HomeTab = "best" | "featured" | "new" | "sale"

export function HomePage() {
  const { products, navigateShop, navigateProduct, setActiveBlogId, pushToast } =
    useStore()
  const [activeTab, setActiveTab] = useState<HomeTab>("featured")
  const [newsletterEmail, setNewsletterEmail] = useState("")

  const tabProducts = (() => {
    switch (activeTab) {
      case "best":
        return products.filter((p) => p.bestSeller).slice(0, 8)
      case "new":
        return products.filter((p) => p.newArrival).slice(0, 8)
      case "sale":
        return products.filter((p) => p.onSale).slice(0, 8)
      default:
        return products.slice(0, 8)
    }
  })()

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newsletterEmail.trim()) return
    pushToast(
      "Welcome to WoodMart",
      "Use code WOOD20 at checkout for 20% off your first order."
    )
    setNewsletterEmail("")
  }

  return (
    <div className="animate-wm-fade-in">
      {/* =================================================
          PRO FLAGSHIP EDITORIAL HERO SHOWCASE
         ================================================= */}
      <HeroShowcase />

      {/* =================================================
          TRUST & CRAFTSMANSHIP PILLARS STRIP
         ================================================= */}
      <section className="border-b border-[#efefef] bg-white">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            {
              icon: Truck,
              title: "Free Express Shipping",
              desc: "Complimentary insured delivery on all orders over $500",
            },
            {
              icon: Leaf,
              title: "FSC-Certified Wood",
              desc: "Sustainably harvested Nordic birch, oak, and European walnut",
            },
            {
              icon: ShieldCheck,
              title: "Multi-Year Warranty",
              desc: "Craftsmanship protection up to 10 years on solid furniture",
            },
            {
              icon: RotateCcw,
              title: "30-Day Hassle-Free Returns",
              desc: "Simple doorstep pickup if a piece isn't right for your space",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f7f7f7] text-[#242424]">
                <Icon className="h-5 w-5 stroke-[1.6]" />
              </div>
              <div>
                <h3 className="font-heading text-[14px] font-bold text-[#242424]">
                  {title}
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#7c7c7c]">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================
          FEATURED CATEGORIES BENTO GRID
         ================================================= */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#d81b60]">
            WOODMART COLLECTIONS
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-[-0.02em] text-[#242424]">
            Featured Categories
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-[#767676]">
            Discover thoughtfully crafted wooden accessories, sculptural furniture, and warm lighting curated from Europe's finest design houses.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2">
          {CATEGORY_CARDS.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => navigateShop({ category: cat.name })}
              className={`group relative flex min-h-[230px] cursor-pointer flex-col justify-end overflow-hidden bg-[#f7f7f7] p-5 text-left ${cat.span}`}
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="relative z-10 inline-flex w-fit flex-col bg-white px-4 py-2.5">
                <h3 className="font-heading text-base font-bold text-[#242424] transition-colors group-hover:text-[#d81b60]">
                  {cat.name}
                </h3>
                <p className="text-[11.5px] text-[#888]">{cat.count}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* =================================================
          FEATURED PRODUCTS TABBED SHOWCASE
         ================================================= */}
      <section className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-center text-center">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#d81b60]">
            CURATED STOREFRONT
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-[-0.02em] text-[#242424]">
            Featured Products
          </h2>

          {/* Animated Tab Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 border-b border-[#efefef] pb-3 sm:gap-9">
            {[
              { id: "featured", label: "ALL FEATURED" },
              { id: "best", label: "BEST SELLERS" },
              { id: "new", label: "NEW ARRIVALS" },
              { id: "sale", label: "ON SALE" },
            ].map((tab) => {
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as HomeTab)}
                  className={`relative pb-3 font-heading text-[12.5px] font-bold uppercase tracking-[0.08em] transition-colors ${
                    active ? "text-[#242424]" : "text-[#8e8e8e] hover:text-[#242424]"
                  }`}
                >
                  {tab.label}
                  <span
                    className={`absolute right-0 -bottom-[13px] left-0 h-[2px] bg-[#d81b60] transition-all duration-300 ${
                      active ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>

        <div
          key={activeTab}
          className="animate-wm-fade-up grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {tabProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => navigateShop({ category: "All" })}
            className="inline-flex items-center gap-2 rounded-full border border-[#242424] px-8 py-3 font-heading text-xs font-bold uppercase tracking-[0.09em] text-[#242424] transition-all hover:bg-[#242424] hover:text-white"
          >
            View All Products
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* =================================================
          EDITORIAL CRAFTSMANSHIP SPOTLIGHT
         ================================================= */}
      <section className="my-16 bg-[#f7f7f7]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden bg-white">
              <img
                src="/images/watch-detail.jpg"
                alt="Smart watches wood edition close-up"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="inline-block font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#d81b60]">
              DESIGN SPOTLIGHT
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-[#242424] sm:text-4xl">
              Designed with a perfect balance of form and function
            </h2>
            <blockquote className="mt-6 border-l-[3px] border-[#d81b60] pl-5 text-[15.5px] leading-relaxed text-[#555]">
              True quality isn't just about how it looks, but how it seamlessly
              integrates into your life and enhances comfort every single day.
            </blockquote>
            <p className="mt-5 text-sm leading-[1.8] text-[#767676]">
              From our signature <strong>Smart watches wood edition</strong> by Eva
              Solo to solid white oak dining chairs and hand-blown glass lanterns,
              every piece in our catalog is selected for tactile honesty and
              multi-decade durability.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigateProduct("smart-watches-wood-edition")}
                className="inline-flex items-center gap-2 rounded-full bg-[#d81b60] px-7 py-3 font-heading text-xs font-bold uppercase tracking-[0.08em] text-white transition-all hover:bg-[#be1553]"
              >
                Inspect Smart Watch
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateShop({ brand: "evasolo" })}
                className="font-heading text-xs font-bold uppercase tracking-[0.08em] text-[#242424] underline underline-offset-4 hover:text-[#d81b60]"
              >
                Explore Eva Solo Collection
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          DESIGN JOURNAL / RECENT POSTS
         ================================================= */}
      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#d81b60]">
              LATEST STORIES
            </p>
            <h2 className="mt-1.5 font-heading text-3xl font-bold text-[#242424]">
              From the WoodMart Journal
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#767676]">
            Interior styling inspiration, workshop notes, and sustainable timber care guides.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              onClick={() => setActiveBlogId(post.id)}
              className="group cursor-pointer overflow-hidden border border-[#f0f0f0] bg-white transition-shadow hover:shadow-[0_18px_40px_rgba(0,0,0,0.07)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#f7f7f7]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-wider text-[#242424] shadow-xs">
                  {post.category}
                </span>
              </div>
              <div className="p-6">
                <p className="text-xs text-[#999]">
                  {post.date} · {post.readTime}
                </p>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#242424] transition-colors group-hover:text-[#d81b60]">
                  {post.title}
                </h3>
                <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#767676]">
                  {post.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-wider text-[#242424] group-hover:text-[#d81b60]">
                  <BookOpen className="h-3.5 w-3.5" />
                  Read Article
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =================================================
          NEWSLETTER SIGNUP STRIP
         ================================================= */}
      <section className="mt-10 border-t border-[#efefef] bg-[#fafafa]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-6 px-4 py-14 text-center sm:px-6 lg:flex-row lg:px-8 lg:text-left">
          <div>
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#d81b60]">
              EXCLUSIVE MEMBER PRIVILEGE
            </p>
            <h3 className="mt-1 font-heading text-2xl font-bold text-[#242424]">
              Join our newsletter &amp; save 20% with code WOOD20
            </h3>
            <p className="mt-1 text-sm text-[#767676]">
              Early access to limited Scandinavian woodcraft releases and seasonal studio sales.
            </p>
          </div>
          <form
            onSubmit={handleNewsletter}
            className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Your email address"
              className="h-12 flex-1 rounded-full border border-[#dcdcdc] bg-white px-5 text-sm outline-none transition-colors focus:border-[#d81b60]"
            />
            <button
              type="submit"
              className="h-12 shrink-0 rounded-full bg-[#d81b60] px-7 font-heading text-xs font-bold uppercase tracking-[0.08em] text-white transition-all hover:bg-[#be1553]"
            >
              Sign Up
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
