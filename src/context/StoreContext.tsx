import React, { createContext, useContext, useState, useCallback, useEffect } from "react"
import { PRODUCTS, PROMO_CODES, type BrandId, type Product, type ProductReview } from "@/data/catalog"

export type PageView = "home" | "shop" | "product" | "checkout"

export interface CartItem {
  productId: string
  colorName: string
  colorHex: string
  quantity: number
}

export interface ToastNotice {
  id: string
  title: string
  description?: string
  type?: "success" | "info" | "error"
}

export interface ShopFilterState {
  category: string
  brand: BrandId | null
  color: string | null
  maxPrice: number
  onSaleOnly: boolean
  inStockOnly: boolean
  searchQuery: string
  sortBy: "default" | "popularity" | "rating" | "latest" | "price-asc" | "price-desc"
  perPage: 9 | 12 | 18 | 24
  gridCols: 1 | 2 | 3 | 4
}

export interface UserProfile {
  name: string
  email: string
  avatarInitials: string
}

export interface OrderConfirmation {
  orderNumber: string
  date: string
  customerName: string
  email: string
  address: string
  shippingMethod: string
  total: number
  items: Array<{
    name: string
    colorName: string
    quantity: number
    price: number
    image: string
  }>
}

interface StoreContextValue {
  // Navigation
  page: PageView
  activeProductId: string
  navigateHome: () => void
  navigateShop: (overrides?: Partial<ShopFilterState>) => void
  navigateProduct: (productId: string) => void
  navigateCheckout: () => void

  // Catalog & Reviews
  products: Product[]
  getProduct: (id: string) => Product | undefined
  addReview: (productId: string, review: Omit<ProductReview, "id" | "date">) => void

  // Filters
  filters: ShopFilterState
  updateFilters: (partial: Partial<ShopFilterState>) => void
  resetFilters: () => void

  // Cart
  cart: CartItem[]
  cartCount: number
  cartSubtotal: number
  promoCode: string | null
  discountAmount: number
  cartTotal: number
  shippingCost: number
  addToCart: (productId: string, quantity?: number, colorName?: string, openDrawer?: boolean) => void
  updateCartQty: (productId: string, colorName: string, quantity: number) => void
  removeFromCart: (productId: string, colorName: string) => void
  clearCart: () => void
  applyPromoCode: (code: string) => boolean
  removePromoCode: () => void
  cartBadgeTick: number

  // Wishlist & Compare
  wishlist: string[]
  toggleWishlist: (productId: string) => void
  isWishlisted: (productId: string) => boolean
  wishlistBadgeTick: number

  compareIds: string[]
  toggleCompare: (productId: string) => void
  isCompared: (productId: string) => boolean
  clearCompare: () => void

  // Dialogs & Drawers
  isCartOpen: boolean
  setCartOpen: (open: boolean) => void
  isWishlistOpen: boolean
  setWishlistOpen: (open: boolean) => void
  isSearchOpen: boolean
  setSearchOpen: (open: boolean) => void
  isAuthOpen: boolean
  setAuthOpen: (open: boolean) => void
  isCompareOpen: boolean
  setCompareOpen: (open: boolean) => void
  isSizeGuideOpen: boolean
  setSizeGuideOpen: (open: boolean) => void
  quickViewProductId: string | null
  setQuickViewProductId: (id: string | null) => void
  activeBlogId: string | null
  setActiveBlogId: (id: string | null) => void

  // User Auth
  user: UserProfile | null
  loginUser: (email: string, name?: string) => void
  logoutUser: () => void

  // Order confirmation
  lastOrder: OrderConfirmation | null
  placeOrder: (details: {
    customerName: string
    email: string
    address: string
    shippingMethod: string
    shippingFee: number
  }) => OrderConfirmation

  // Toasts
  toasts: ToastNotice[]
  pushToast: (title: string, description?: string, type?: ToastNotice["type"]) => void
  dismissToast: (id: string) => void
}

const DEFAULT_FILTERS: ShopFilterState = {
  category: "All",
  brand: null,
  color: null,
  maxPrice: 1300,
  onSaleOnly: false,
  inStockOnly: false,
  searchQuery: "",
  sortBy: "default",
  perPage: 12,
  gridCols: 3,
}

const StoreContext = createContext<StoreContextValue | null>(null)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [page, setPage] = useState<PageView>("home")
  const [activeProductId, setActiveProductId] = useState<string>("smart-watches-wood-edition")
  const [products, setProducts] = useState<Product[]>(PRODUCTS)
  const [filters, setFilters] = useState<ShopFilterState>(DEFAULT_FILTERS)

  const [cart, setCart] = useState<CartItem[]>([])
  const [promoCode, setPromoCode] = useState<string | null>(null)
  const [cartBadgeTick, setCartBadgeTick] = useState(0)

  const [wishlist, setWishlist] = useState<string[]>([])
  const [wishlistBadgeTick, setWishlistBadgeTick] = useState(0)

  const [compareIds, setCompareIds] = useState<string[]>([])

  // Overlays & Dialogs
  const [isCartOpen, setCartOpen] = useState(false)
  const [isWishlistOpen, setWishlistOpen] = useState(false)
  const [isSearchOpen, setSearchOpen] = useState(false)
  const [isAuthOpen, setAuthOpen] = useState(false)
  const [isCompareOpen, setCompareOpen] = useState(false)
  const [isSizeGuideOpen, setSizeGuideOpen] = useState(false)
  const [quickViewProductId, setQuickViewProductId] = useState<string | null>(null)
  const [activeBlogId, setActiveBlogId] = useState<string | null>(null)

  const [user, setUser] = useState<UserProfile | null>(null)
  const [lastOrder, setLastOrder] = useState<OrderConfirmation | null>(null)
  const [toasts, setToasts] = useState<ToastNotice[]>([])

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const pushToast = useCallback(
    (title: string, description?: string, type: ToastNotice["type"] = "success") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      setToasts((prev) => [...prev.slice(-2), { id, title, description, type }])
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
      }, 3400)
    },
    []
  )

  const getProduct = useCallback(
    (id: string) => products.find((p) => p.id === id),
    [products]
  )

  // Keyboard shortcut Ctrl/Cmd + K for Search Dialog
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  const navigateHome = useCallback(() => {
    setPage("home")
    scrollToTop()
  }, [])

  const navigateShop = useCallback((overrides?: Partial<ShopFilterState>) => {
    if (overrides) {
      setFilters({ ...DEFAULT_FILTERS, ...overrides })
    }
    setPage("shop")
    scrollToTop()
  }, [])

  const navigateProduct = useCallback((productId: string) => {
    setActiveProductId(productId)
    setPage("product")
    scrollToTop()
  }, [])

  const navigateCheckout = useCallback(() => {
    setCartOpen(false)
    setPage("checkout")
    scrollToTop()
  }, [])

  const updateFilters = useCallback((partial: Partial<ShopFilterState>) => {
    setFilters((prev) => ({ ...prev, ...partial }))
  }, [])

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS)
  }, [])

  const addReview = useCallback(
    (productId: string, review: Omit<ProductReview, "id" | "date">) => {
      const newReview: ProductReview = {
        ...review,
        id: `rev-${Date.now()}`,
        date: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      }
      setProducts((prev) =>
        prev.map((p) => {
          if (p.id !== productId) return p
          const nextReviews = [newReview, ...p.reviews]
          const avg =
            nextReviews.reduce((sum, r) => sum + r.rating, 0) / nextReviews.length
          return {
            ...p,
            reviews: nextReviews,
            reviewCount: nextReviews.length,
            rating: Number(avg.toFixed(1)),
          }
        })
      )
      pushToast("Review published", "Thank you for sharing your craftsmanship feedback.")
    },
    [pushToast]
  )

  const addToCart = useCallback(
    (productId: string, quantity = 1, colorName?: string, openDrawer = true) => {
      const product = products.find((p) => p.id === productId)
      if (!product) return
      if (!product.inStock) {
        pushToast("Currently sold out", `${product.name} is temporarily out of stock.`, "error")
        return
      }
      const chosenColor =
        product.colors.find((c) => c.name === colorName) ?? product.colors[0]

      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === productId && item.colorName === chosenColor.name
        )
        if (idx >= 0) {
          const next = [...prev]
          next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity }
          return next
        }
        return [
          ...prev,
          {
            productId,
            colorName: chosenColor.name,
            colorHex: chosenColor.hex,
            quantity,
          },
        ]
      })
      setCartBadgeTick((t) => t + 1)
      pushToast("Added to shopping cart", `${quantity} × ${product.name} (${chosenColor.name})`)
      if (openDrawer) {
        setCartOpen(true)
      }
    },
    [products, pushToast]
  )

  const updateCartQty = useCallback((productId: string, colorName: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) =>
        prev.filter((i) => !(i.productId === productId && i.colorName === colorName))
      )
      return
    }
    setCart((prev) =>
      prev.map((i) =>
        i.productId === productId && i.colorName === colorName
          ? { ...i, quantity }
          : i
      )
    )
  }, [])

  const removeFromCart = useCallback((productId: string, colorName: string) => {
    setCart((prev) =>
      prev.filter((i) => !(i.productId === productId && i.colorName === colorName))
    )
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
    setPromoCode(null)
  }, [])

  const applyPromoCode = useCallback(
    (code: string) => {
      const normalized = code.trim().toUpperCase()
      if (PROMO_CODES[normalized]) {
        setPromoCode(normalized)
        pushToast("Promo code applied", `${normalized} — ${PROMO_CODES[normalized].label}`)
        return true
      }
      pushToast("Invalid promo code", "Try WOOD20 or NORDIC10 for a discount.", "error")
      return false
    },
    [pushToast]
  )

  const removePromoCode = useCallback(() => {
    setPromoCode(null)
  }, [])

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = products.find((p) => p.id === productId)
      setWishlist((prev) => {
        const exists = prev.includes(productId)
        if (exists) {
          pushToast("Removed from wishlist", product?.name, "info")
          return prev.filter((id) => id !== productId)
        }
        pushToast("Saved to wishlist", product?.name)
        return [...prev, productId]
      })
      setWishlistBadgeTick((t) => t + 1)
    },
    [products, pushToast]
  )

  const isWishlisted = useCallback((id: string) => wishlist.includes(id), [wishlist])

  const toggleCompare = useCallback(
    (productId: string) => {
      const product = products.find((p) => p.id === productId)
      setCompareIds((prev) => {
        if (prev.includes(productId)) {
          pushToast("Removed from compare", product?.name, "info")
          return prev.filter((id) => id !== productId)
        }
        if (prev.length >= 4) {
          pushToast("Compare limit reached", "You can compare up to 4 products at once.", "info")
          return prev
        }
        pushToast("Added to compare", product?.name)
        return [...prev, productId]
      })
    },
    [products, pushToast]
  )

  const isCompared = useCallback((id: string) => compareIds.includes(id), [compareIds])
  const clearCompare = useCallback(() => setCompareIds([]), [])

  const loginUser = useCallback(
    (email: string, name?: string) => {
      const derivedName =
        name?.trim() ||
        email
          .split("@")[0]
          .replace(/[._-]+/g, " ")
          .replace(/\b\w/g, (l) => l.toUpperCase())
      const parts = derivedName.split(" ").filter(Boolean)
      const initials =
        parts.length >= 2
          ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
          : derivedName.slice(0, 2).toUpperCase()
      setUser({ name: derivedName, email, avatarInitials: initials })
      setAuthOpen(false)
      pushToast(`Welcome back, ${derivedName}`, "You are now signed in to WoodMart.")
    },
    [pushToast]
  )

  const logoutUser = useCallback(() => {
    setUser(null)
    pushToast("Signed out", "Come back soon!", "info")
  }, [pushToast])

  // Cart math
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartSubtotal = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId)
    return sum + (product ? product.price * item.quantity : 0)
  }, 0)
  const discountRate = promoCode && PROMO_CODES[promoCode] ? PROMO_CODES[promoCode].discountPercent / 100 : 0
  const discountAmount = Number((cartSubtotal * discountRate).toFixed(2))
  const shippingCost = cartSubtotal === 0 || cartSubtotal >= 500 ? 0 : 25
  const cartTotal = Math.max(0, Number((cartSubtotal - discountAmount + shippingCost).toFixed(2)))

  const placeOrder = useCallback(
    (details: {
      customerName: string
      email: string
      address: string
      shippingMethod: string
      shippingFee: number
    }): OrderConfirmation => {
      const orderNumber = `WM-${Math.floor(100000 + Math.random() * 900000)}`
      const orderItems = cart
        .map((item) => {
          const product = products.find((p) => p.id === item.productId)
          if (!product) return null
          const color = product.colors.find((c) => c.name === item.colorName)
          return {
            name: product.name,
            colorName: item.colorName,
            quantity: item.quantity,
            price: product.price,
            image: color?.image || product.images[0],
          }
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x))

      const finalTotal = Math.max(
        0,
        Number((cartSubtotal - discountAmount + details.shippingFee).toFixed(2))
      )

      const confirmation: OrderConfirmation = {
        orderNumber,
        date: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        customerName: details.customerName,
        email: details.email,
        address: details.address,
        shippingMethod: details.shippingMethod,
        total: finalTotal,
        items: orderItems,
      }

      setLastOrder(confirmation)
      setCart([])
      setPromoCode(null)
      pushToast("Order confirmed!", `Order #${orderNumber} has been placed.`)
      return confirmation
    },
    [cart, products, cartSubtotal, discountAmount, pushToast]
  )

  return (
    <StoreContext.Provider
      value={{
        page,
        activeProductId,
        navigateHome,
        navigateShop,
        navigateProduct,
        navigateCheckout,
        products,
        getProduct,
        addReview,
        filters,
        updateFilters,
        resetFilters,
        cart,
        cartCount,
        cartSubtotal,
        promoCode,
        discountAmount,
        cartTotal,
        shippingCost,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        applyPromoCode,
        removePromoCode,
        cartBadgeTick,
        wishlist,
        toggleWishlist,
        isWishlisted,
        wishlistBadgeTick,
        compareIds,
        toggleCompare,
        isCompared,
        clearCompare,
        isCartOpen,
        setCartOpen,
        isWishlistOpen,
        setWishlistOpen,
        isSearchOpen,
        setSearchOpen,
        isAuthOpen,
        setAuthOpen,
        isCompareOpen,
        setCompareOpen,
        isSizeGuideOpen,
        setSizeGuideOpen,
        quickViewProductId,
        setQuickViewProductId,
        activeBlogId,
        setActiveBlogId,
        user,
        loginUser,
        logoutUser,
        lastOrder,
        placeOrder,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider")
  }
  return ctx
}
