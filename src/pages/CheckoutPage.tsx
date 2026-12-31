import { useState } from "react"
import {
  CheckCircle2,
  ChevronDown,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Check,
} from "lucide-react"
import { useStore, type OrderConfirmation } from "@/context/StoreContext"

const COUNTRIES = [
  "Algeria",
  "United Kingdom",
  "France",
  "Denmark",
  "Germany",
  "Italy",
  "United States",
  "Canada",
  "Spain",
  "Morocco",
  "Tunisia",
]

type PaymentMethodId = "bank" | "cheque" | "cod" | "card"

export function CheckoutPage() {
  const {
    cart,
    getProduct,
    cartSubtotal,
    promoCode,
    discountAmount,
    applyPromoCode,
    removePromoCode,
    updateCartQty,
    placeOrder,
    navigateHome,
    navigateShop,
    user,
  } = useStore()

  // Billing details fields matching Image 3
  const [email, setEmail] = useState(user?.email || "")
  const [firstName, setFirstName] = useState(user?.name.split(" ")[0] || "")
  const [lastName, setLastName] = useState(user?.name.split(" ").slice(1).join(" ") || "")
  const [company, setCompany] = useState("")
  const [country, setCountry] = useState("Algeria")
  const [countryOpen, setCountryOpen] = useState(false)
  const [street, setStreet] = useState("")
  const [apartment, setApartment] = useState("")
  const [city, setCity] = useState("")
  const [postal, setPostal] = useState("")
  const [phone, setPhone] = useState("")
  const [notes, setNotes] = useState("")

  // Shipment & Payment matching Image 3
  const [shipment, setShipment] = useState<"flat" | "pickup">("flat")
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>("bank")
  const [cardNumber, setCardNumber] = useState("")
  const [cardExpiry, setCardExpiry] = useState("")
  const [cardCvc, setCardCvc] = useState("")
  const [couponOpen, setCouponOpen] = useState(false)
  const [promoInput, setPromoInput] = useState("")
  const [acceptedTerms, setAcceptedTerms] = useState(true)
  const [completedOrder, setCompletedOrder] = useState<OrderConfirmation | null>(null)

  const freeShippingThreshold = 1500
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal)
  const progressPercent = Math.min(
    100,
    Math.max(cartSubtotal > 0 ? 5 : 0, (cartSubtotal / freeShippingThreshold) * 100)
  )

  const shippingFee =
    remainingForFreeShipping === 0 ? 0 : shipment === "flat" ? 20.0 : 25.0
  const grandTotal = Math.max(
    0,
    Number((cartSubtotal - discountAmount + shippingFee).toFixed(2))
  )

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault()
    if (!promoInput.trim()) return
    if (applyPromoCode(promoInput)) {
      setPromoInput("")
    }
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault()
    const fullName = `${firstName} ${lastName}`.trim() || "Valued Client"
    const fullAddr = [street, apartment, city, postal, country].filter(Boolean).join(", ")
    const confirmation = placeOrder({
      customerName: fullName,
      email: email || "client@woodmart.store",
      address: fullAddr || country,
      shippingMethod:
        shippingFee === 0
          ? "Free Shipping"
          : shipment === "flat"
          ? "Flat rate ($20.00)"
          : "Local pickup ($25.00)",
      shippingFee,
    })
    setCompletedOrder(confirmation)
  }

  // Order Confirmation View
  if (completedOrder) {
    return (
      <div className="animate-wm-fade-up mx-auto max-w-[740px] px-4 py-16 sm:px-6">
        <div className="border border-[#ebebeb] bg-white p-8 text-center sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#fdf2f6] text-[#d81b60]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <p className="mt-5 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#d81b60]">
            Order Received
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#242424]">
            Thank you, {completedOrder.customerName}.
          </h1>
          <p className="mt-2 text-sm text-[#767676]">
            Order <strong className="text-[#242424]">#{completedOrder.orderNumber}</strong>{" "}
            has been confirmed. Receipt sent to{" "}
            <strong className="text-[#242424]">{completedOrder.email}</strong>.
          </p>

          <div className="mt-8 border border-[#efefef] bg-[#fafafa] p-6 text-left text-sm">
            <div className="grid grid-cols-1 gap-4 border-b border-[#ececec] pb-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase text-[#999]">Billing / Shipping</p>
                <p className="mt-1 font-medium text-[#242424]">{completedOrder.address}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-[#999]">Shipment</p>
                <p className="mt-1 font-medium text-[#242424]">
                  {completedOrder.shippingMethod}
                </p>
              </div>
            </div>

            <div className="mt-4 divide-y divide-[#efefef]">
              {completedOrder.items.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 bg-white object-cover"
                    />
                    <div>
                      <p className="font-heading text-sm font-semibold text-[#242424]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#888]">
                        {item.colorName} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-heading font-bold text-[#242424]">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#e5e5e5] pt-4 text-base font-bold">
              <span className="font-heading text-[#242424]">Total</span>
              <span className="font-heading text-xl text-[#d81b60]">
                ${completedOrder.total.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigateShop({ category: "All" })}
              className="rounded-full bg-[#d81b60] px-8 py-3 font-heading text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#be1553]"
            >
              Return to Shop
            </button>
            <button
              type="button"
              onClick={navigateHome}
              className="rounded-full border border-[#d8d8d8] px-7 py-3 font-heading text-xs font-bold uppercase tracking-wider text-[#242424] transition-colors hover:border-[#242424]"
            >
              Home
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Empty cart fallback
  if (cart.length === 0) {
    return (
      <div className="animate-wm-fade-in mx-auto max-w-[600px] px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f7f7f7] text-[#aaa]">
          <ShoppingBag className="h-7 w-7" />
        </div>
        <h1 className="mt-4 font-heading text-2xl font-bold text-[#242424]">
          Your shopping cart is empty
        </h1>
        <p className="mt-2 text-sm text-[#767676]">
          Add products to your cart before proceeding to checkout.
        </p>
        <button
          type="button"
          onClick={() => navigateShop({ category: "All" })}
          className="mt-6 rounded-full bg-[#d81b60] px-8 py-3 font-heading text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#be1553]"
        >
          Return to Shop
        </button>
      </div>
    )
  }

  return (
    <div className="animate-wm-fade-in mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Coupon Bar */}
      <div className="mb-6">
        <p className="text-sm text-[#666]">
          Have a coupon?{" "}
          <button
            type="button"
            onClick={() => setCouponOpen((v) => !v)}
            className="font-semibold text-[#242424] underline underline-offset-4 hover:text-[#d81b60]"
          >
            Click here to enter your code
          </button>
        </p>
        {couponOpen && (
          <form
            onSubmit={handlePromo}
            className="animate-wm-dropdown mt-4 flex max-w-md items-center gap-2 border border-dashed border-[#dcdcdc] p-4"
          >
            <div className="relative flex-1">
              <Tag className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#999]" />
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Coupon code (try WOOD20)"
                className="h-10 w-full rounded-full border border-[#e0e0e0] pr-3 pl-9 text-sm outline-none focus:border-[#242424]"
              />
            </div>
            <button
              type="submit"
              className="h-10 rounded-full bg-[#d81b60] px-6 font-heading text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#be1553]"
            >
              Apply Coupon
            </button>
          </form>
        )}
      </div>

      {/* Main 2-Column WoodMart Checkout Grid (Matches Images 3 & 4) */}
      <form
        onSubmit={handlePlaceOrder}
        className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12"
      >
        {/* LEFT COLUMN: Free Shipping Box + BILLING DETAILS */}
        <div className="lg:col-span-6">
          {/* Free Shipping Progress Dashed Box (Matches Image 4 top-left) */}
          <div className="mb-8 border border-dashed border-[#e0e0e0] px-5 py-4">
            <p className="text-[14px] text-[#333]">
              {remainingForFreeShipping > 0 ? (
                <>
                  Add{" "}
                  <span className="font-heading font-bold text-[#d81b60]">
                    ${remainingForFreeShipping.toFixed(2)}
                  </span>{" "}
                  to cart and get{" "}
                  <strong className="font-bold text-[#242424]">free shipping!</strong>
                </>
              ) : (
                <strong className="font-bold text-[#242424]">
                  Congratulations! You unlocked free shipping!
                </strong>
              )}
            </p>
            <div className="mt-3 h-2 w-full overflow-hidden bg-[#f0f0f0]">
              <div
                className="wm-striped-progress h-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <h1 className="font-heading text-[22px] font-bold uppercase tracking-[0.02em] text-[#242424]">
            BILLING DETAILS
          </h1>

          <div className="mt-6 space-y-5">
            {/* Email address * */}
            <div>
              <label className="mb-2 block text-[14px] text-[#333]">
                Email address <span className="text-[#e22d2d]">*</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 w-full rounded-full border border-[#e0e0e0] bg-white px-5 text-sm text-[#242424] outline-none transition-colors focus:border-[#242424]"
              />
            </div>

            {/* First name * / Last name * */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-[14px] text-[#333]">
                  First name <span className="text-[#e22d2d]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="h-11 w-full rounded-full border border-[#e0e0e0] bg-white px-5 text-sm text-[#242424] outline-none transition-colors focus:border-[#242424]"
                />
              </div>
              <div>
                <label className="mb-2 block text-[14px] text-[#333]">
                  Last name <span className="text-[#e22d2d]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="h-11 w-full rounded-full border border-[#e0e0e0] bg-white px-5 text-sm text-[#242424] outline-none transition-colors focus:border-[#242424]"
                />
              </div>
            </div>

            {/* Company name (optional) */}
            <div>
              <label className="mb-2 block text-[14px] text-[#333]">
                Company name{" "}
                <span className="text-[12.5px] text-[#9a9a9a]">(optional)</span>
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="h-11 w-full rounded-full border border-[#e0e0e0] bg-white px-5 text-sm text-[#242424] outline-none transition-colors focus:border-[#242424]"
              />
            </div>

            {/* Country / Region * (Animated Custom Pill Dropdown matching Image 3) */}
            <div className="relative">
              <label className="mb-2 block text-[14px] text-[#333]">
                Country / Region <span className="text-[#e22d2d]">*</span>
              </label>
              <button
                type="button"
                onClick={() => setCountryOpen((o) => !o)}
                className="flex h-11 w-full items-center justify-between rounded-full border border-[#e0e0e0] bg-white px-5 text-left text-sm text-[#555] outline-none transition-colors hover:border-[#242424]"
              >
                <span>{country}</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#888] transition-transform duration-200 ${
                    countryOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {countryOpen && (
                <>
                  <div
                    className="fixed inset-0 z-20"
                    onClick={() => setCountryOpen(false)}
                  />
                  <div className="animate-wm-dropdown absolute right-0 left-0 top-full z-30 mt-1.5 max-h-56 overflow-y-auto border border-[#e5e5e5] bg-white py-1 shadow-lg">
                    {COUNTRIES.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => {
                          setCountry(c)
                          setCountryOpen(false)
                        }}
                        className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm transition-colors ${
                          country === c
                            ? "bg-[#fdf2f6] font-semibold text-[#d81b60]"
                            : "text-[#444] hover:bg-[#f7f7f7]"
                        }`}
                      >
                        <span>{c}</span>
                        {country === c && <Check className="h-3.5 w-3.5" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Street address * */}
            <div>
              <label className="mb-2 block text-[14px] text-[#333]">
                Street address <span className="text-[#e22d2d]">*</span>
              </label>
              <div className="space-y-3">
                <input
                  type="text"
                  required
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="House number and street name"
                  className="h-11 w-full rounded-full border border-[#e0e0e0] bg-white px-5 text-sm text-[#242424] outline-none transition-colors placeholder:text-[#9a9a9a] focus:border-[#242424]"
                />
                <input
                  type="text"
                  value={apartment}
                  onChange={(e) => setApartment(e.target.value)}
                  placeholder="Apartment, suite, unit, etc. (optional)"
                  className="h-11 w-full rounded-full border border-[#e0e0e0] bg-white px-5 text-sm text-[#242424] outline-none transition-colors placeholder:text-[#9a9a9a] focus:border-[#242424]"
                />
              </div>
            </div>

            {/* Town / City & Postcode */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-[14px] text-[#333]">
                  Town / City <span className="text-[#e22d2d]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="h-11 w-full rounded-full border border-[#e0e0e0] bg-white px-5 text-sm text-[#242424] outline-none transition-colors focus:border-[#242424]"
                />
              </div>
              <div>
                <label className="mb-2 block text-[14px] text-[#333]">
                  Postcode / ZIP <span className="text-[#e22d2d]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={postal}
                  onChange={(e) => setPostal(e.target.value)}
                  className="h-11 w-full rounded-full border border-[#e0e0e0] bg-white px-5 text-sm text-[#242424] outline-none transition-colors focus:border-[#242424]"
                />
              </div>
            </div>

            {/* Phone * */}
            <div>
              <label className="mb-2 block text-[14px] text-[#333]">
                Phone <span className="text-[#e22d2d]">*</span>
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-11 w-full rounded-full border border-[#e0e0e0] bg-white px-5 text-sm text-[#242424] outline-none transition-colors focus:border-[#242424]"
              />
            </div>

            {/* Order notes */}
            <div>
              <label className="mb-2 block text-[14px] text-[#333]">
                Order notes{" "}
                <span className="text-[12.5px] text-[#9a9a9a]">(optional)</span>
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Notes about your order, e.g. special notes for delivery."
                className="w-full rounded-2xl border border-[#e0e0e0] bg-white px-5 py-3 text-sm text-[#242424] outline-none transition-colors placeholder:text-[#9a9a9a] focus:border-[#242424]"
              />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: ORDER SUMMARY & PAYMENT METHODS (EXACT MATCH TO IMAGE 3) */}
        <div className="lg:col-span-6">
          <div className="bg-[#f8f8f8] p-6 sm:p-8">
            <h2 className="mb-5 text-center font-heading text-[20px] font-bold uppercase tracking-[0.03em] text-[#242424]">
              YOUR ORDER
            </h2>

            {/* Inner Pure White Product Summary Card */}
            <div className="border border-[#efefef] bg-white px-6 py-5">
              {/* Header: PRODUCT / SUBTOTAL */}
              <div className="flex items-center justify-between border-b border-[#efefef] pb-3.5 font-heading text-[13px] font-bold uppercase tracking-[0.04em] text-[#242424]">
                <span>PRODUCT</span>
                <span>SUBTOTAL</span>
              </div>

              {/* Cart Items with Inline Pill Qty Stepper */}
              <div className="divide-y divide-[#f2f2f2]">
                {cart.map((item) => {
                  const product = getProduct(item.productId)
                  if (!product) return null
                  const color = product.colors.find((c) => c.name === item.colorName)
                  return (
                    <div
                      key={`${item.productId}-${item.colorName}`}
                      className="flex items-center justify-between gap-4 py-5"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={color?.image || product.images[0]}
                          alt={product.name}
                          className="h-16 w-16 shrink-0 bg-[#f7f7f7] object-cover"
                        />
                        <div>
                          <p className="text-[14px] text-[#666]">{product.name}</p>
                          {/* Pill Qty Stepper inside Checkout (Matches Image 3!) */}
                          <div className="mt-2.5 inline-flex h-8 items-center rounded-full border border-[#e0e0e0]">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQty(item.productId, item.colorName, item.quantity - 1)
                              }
                              className="flex h-full w-7 items-center justify-center text-[#777] hover:text-[#242424]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="flex h-full min-w-[26px] items-center justify-center border-x border-[#efefef] px-1.5 font-heading text-xs font-semibold text-[#242424]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQty(item.productId, item.colorName, item.quantity + 1)
                              }
                              className="flex h-full w-7 items-center justify-center text-[#777] hover:text-[#242424]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                      <span className="font-heading text-[14.5px] font-medium text-[#767676]">
                        ${(product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  )
                })}
              </div>

              {/* Subtotal Row */}
              <div className="flex items-center justify-between border-t border-[#efefef] py-4">
                <span className="font-heading text-[14.5px] font-bold text-[#242424]">
                  Subtotal
                </span>
                <span className="font-heading text-[15px] font-bold text-[#d81b60]">
                  ${cartSubtotal.toFixed(2)}
                </span>
              </div>

              {/* Active Discount Row */}
              {promoCode && discountAmount > 0 && (
                <div className="flex items-center justify-between border-t border-[#efefef] py-3.5 text-sm">
                  <span className="text-[#555]">
                    Coupon: <strong className="text-[#242424]">{promoCode}</strong>{" "}
                    <button
                      type="button"
                      onClick={removePromoCode}
                      className="ml-1 text-xs text-[#d81b60] hover:underline"
                    >
                      [Remove]
                    </button>
                  </span>
                  <span className="font-heading font-bold text-[#2b8a57]">
                    -${discountAmount.toFixed(2)}
                  </span>
                </div>
              )}

              {/* Shipment Radio Row (Matches Image 3 exact alignment!) */}
              <div className="flex items-center justify-between border-t border-[#efefef] py-4">
                <span className="font-heading text-[14.5px] font-bold text-[#242424]">
                  Shipment
                </span>

                {remainingForFreeShipping === 0 ? (
                  <span className="font-heading text-sm font-bold text-[#2b8a57]">
                    Free shipping
                  </span>
                ) : (
                  <div className="flex flex-col items-end gap-2.5 text-[14px]">
                    <label className="flex cursor-pointer items-center gap-2.5 text-[#333]">
                      <span>
                        Flat rate:{" "}
                        <strong className="font-heading font-semibold text-[#d81b60]">
                          $20.00
                        </strong>
                      </span>
                      <input
                        type="radio"
                        name="shipment"
                        checked={shipment === "flat"}
                        onChange={() => setShipment("flat")}
                        className="h-4 w-4 accent-[#1e73be]"
                      />
                    </label>
                    <label className="flex cursor-pointer items-center gap-2.5 text-[#333]">
                      <span>
                        Local pickup:{" "}
                        <strong className="font-heading font-semibold text-[#d81b60]">
                          $25.00
                        </strong>
                      </span>
                      <input
                        type="radio"
                        name="shipment"
                        checked={shipment === "pickup"}
                        onChange={() => setShipment("pickup")}
                        className="h-4 w-4 accent-[#1e73be]"
                      />
                    </label>
                  </div>
                )}
              </div>

              {/* Total Row */}
              <div className="flex items-center justify-between border-t border-[#efefef] pt-4 pb-1">
                <span className="font-heading text-[16px] font-bold text-[#242424]">
                  Total
                </span>
                <span className="font-heading text-[22px] font-bold text-[#d81b60]">
                  ${grandTotal.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Payment Methods Radio List with Animated Speech-Bubble Box (Matches Image 3) */}
            <div className="mt-7 space-y-4">
              {/* 1. Direct bank transfer */}
              <div>
                <label className="flex cursor-pointer items-center gap-3 text-[14.5px] font-medium text-[#242424]">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "bank"}
                    onChange={() => setPaymentMethod("bank")}
                    className="h-4 w-4 accent-[#1e73be]"
                  />
                  <span>Direct bank transfer</span>
                </label>
                {paymentMethod === "bank" && (
                  <div className="animate-wm-dropdown relative mt-3.5 border border-[#efefef] bg-white px-5 py-4 text-[13.5px] leading-[1.7] text-[#767676]">
                    <span className="absolute -top-2 left-6 h-3.5 w-3.5 rotate-45 border-t border-l border-[#efefef] bg-white" />
                    Make your payment directly into our bank account. Please use
                    your Order ID as the payment reference. Your order won't be
                    shipped until the funds have cleared in our account.
                  </div>
                )}
              </div>

              {/* 2. Cheque Payment */}
              <div>
                <label className="flex cursor-pointer items-center gap-3 text-[14.5px] font-medium text-[#242424]">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "cheque"}
                    onChange={() => setPaymentMethod("cheque")}
                    className="h-4 w-4 accent-[#1e73be]"
                  />
                  <span>Cheque Payment</span>
                </label>
                {paymentMethod === "cheque" && (
                  <div className="animate-wm-dropdown relative mt-3.5 border border-[#efefef] bg-white px-5 py-4 text-[13.5px] leading-[1.7] text-[#767676]">
                    <span className="absolute -top-2 left-6 h-3.5 w-3.5 rotate-45 border-t border-l border-[#efefef] bg-white" />
                    Please send a check to WoodMart Flagship Store, 451 Wall
                    Street, UK, London.
                  </div>
                )}
              </div>

              {/* 3. Cash on delivery */}
              <div>
                <label className="flex cursor-pointer items-center gap-3 text-[14.5px] font-medium text-[#242424]">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    className="h-4 w-4 accent-[#1e73be]"
                  />
                  <span>Cash on delivery</span>
                </label>
                {paymentMethod === "cod" && (
                  <div className="animate-wm-dropdown relative mt-3.5 border border-[#efefef] bg-white px-5 py-4 text-[13.5px] leading-[1.7] text-[#767676]">
                    <span className="absolute -top-2 left-6 h-3.5 w-3.5 rotate-45 border-t border-l border-[#efefef] bg-white" />
                    Pay with cash directly upon courier delivery at your doorstep.
                  </div>
                )}
              </div>

              {/* 4. Credit / Debit Card */}
              <div>
                <label className="flex cursor-pointer items-center gap-3 text-[14.5px] font-medium text-[#242424]">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                    className="h-4 w-4 accent-[#1e73be]"
                  />
                  <span>Credit / Debit Card</span>
                </label>
                {paymentMethod === "card" && (
                  <div className="animate-wm-dropdown relative mt-3.5 space-y-3 border border-[#efefef] bg-white px-5 py-4">
                    <span className="absolute -top-2 left-6 h-3.5 w-3.5 rotate-45 border-t border-l border-[#efefef] bg-white" />
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="Card number"
                      className="h-10 w-full rounded-full border border-[#e0e0e0] px-4 text-sm outline-none focus:border-[#242424]"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM / YY"
                        className="h-10 w-full rounded-full border border-[#e0e0e0] px-4 text-sm outline-none focus:border-[#242424]"
                      />
                      <input
                        type="text"
                        required
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        placeholder="CVC"
                        className="h-10 w-full rounded-full border border-[#e0e0e0] px-4 text-sm outline-none focus:border-[#242424]"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Privacy Notice & Terms */}
            <div className="mt-6 border-t border-[#e8e8e8] pt-5 text-[12.5px] leading-relaxed text-[#767676]">
              <p>
                Your personal data will be used to process your order, support
                your experience throughout this website, and for other purposes
                described in our privacy policy.
              </p>
              <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-[#333]">
                <input
                  type="checkbox"
                  required
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#d81b60]"
                />
                <span>
                  I have read and agree to the website{" "}
                  <strong className="font-semibold text-[#242424]">
                    terms and conditions
                  </strong>{" "}
                  <span className="text-[#e22d2d]">*</span>
                </span>
              </label>
            </div>

            {/* Flat Solid Magenta PLACE ORDER Pill Button (Zero Sparkles, Zero Shadow) */}
            <button
              type="submit"
              className="mt-6 h-12 w-full rounded-full bg-[#d81b60] font-heading text-[12.5px] font-bold uppercase tracking-[0.09em] text-white transition-colors hover:bg-[#be1553]"
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
