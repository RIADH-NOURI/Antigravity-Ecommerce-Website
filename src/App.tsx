import { StoreProvider, useStore } from "@/context/StoreContext"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { StoreOverlays } from "@/components/StoreOverlays"
import { HomePage } from "@/pages/HomePage"
import { ShopPage } from "@/pages/ShopPage"
import { ProductDetailPage } from "@/pages/ProductDetailPage"
import { CheckoutPage } from "@/pages/CheckoutPage"

function StorefrontShell() {
  const { page, activeProductId } = useStore()

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#242424]">
      <Header />
      <main className="flex-1">
        {page === "home" && <HomePage />}
        {page === "shop" && <ShopPage />}
        {page === "product" && <ProductDetailPage key={activeProductId} />}
        {page === "checkout" && <CheckoutPage />}
      </main>
      <Footer />
      <StoreOverlays />
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <StorefrontShell />
    </StoreProvider>
  )
}
