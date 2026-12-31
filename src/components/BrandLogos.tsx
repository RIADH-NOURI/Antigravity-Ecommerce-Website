import type { BrandId } from "@/data/catalog"

export function WoodmartLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <circle cx="18" cy="18" r="16.25" stroke="currentColor" strokeWidth="2.2" />
        <path
          d="M18 7.5L11.2 19.8H15.2L12.6 25H23.4L20.8 19.8H24.8L18 7.5Z"
          fill="currentColor"
        />
        <rect x="16.9" y="24.5" width="2.2" height="4.5" rx="0.6" fill="currentColor" />
      </svg>
      <span className="font-heading text-[24px] font-bold tracking-[-0.03em] leading-none">
        woodmart<span className="text-white">.</span>
      </span>
    </span>
  )
}

export function BrandWordmark({
  brand,
  colored = false,
  className = "",
}: {
  brand: BrandId
  colored?: boolean
  className?: string
}) {
  switch (brand) {
    case "alessi":
      return (
        <span
          className={`font-heading font-black tracking-[0.04em] uppercase leading-none ${
            colored ? "text-[#d91a21]" : "text-current"
          } ${className}`}
        >
          ALESSI
        </span>
      )
    case "evasolo":
      return (
        <span
          className={`font-heading tracking-[-0.04em] lowercase leading-none ${
            colored ? "text-[#1a1a1a]" : "text-current"
          } ${className}`}
        >
          <span className="font-normal">eva</span>
          <span className="font-extrabold">solo</span>
        </span>
      )
    case "flos":
      return (
        <span
          className={`font-serif font-light tracking-[0.08em] uppercase leading-none ${
            colored ? "text-[#1a1a1a]" : "text-current"
          } ${className}`}
        >
          FLOS
        </span>
      )
    case "hay":
      return (
        <span
          className={`font-heading font-bold tracking-[0.12em] uppercase leading-none ${
            colored ? "text-[#1a1a1a]" : "text-current"
          } ${className}`}
        >
          HAY
        </span>
      )
    case "joseph":
      return (
        <span
          className={`inline-flex flex-col font-heading font-normal leading-[0.9] tracking-[-0.02em] ${
            colored ? "text-[#333333]" : "text-current"
          } ${className}`}
        >
          <span>Joseph</span>
          <span className="font-semibold">Joseph</span>
        </span>
      )
    case "klober":
      return (
        <span
          className={`font-heading font-extrabold tracking-[0.02em] uppercase leading-none ${
            colored ? "text-[#d91a21]" : "text-current"
          } ${className}`}
        >
          KLÖBER
        </span>
      )
    case "louispoulsen":
      return (
        <span
          className={`inline-flex flex-col font-heading font-bold leading-[0.92] tracking-[-0.03em] lowercase ${
            colored ? "text-[#222222]" : "text-current"
          } ${className}`}
        >
          <span>louis</span>
          <span>poulsen</span>
        </span>
      )
    case "roshults":
      return (
        <span
          className={`inline-flex flex-col items-center font-serif tracking-[0.14em] uppercase leading-tight ${
            colored ? "text-[#242424]" : "text-current"
          } ${className}`}
        >
          <span className="text-[0.75em] font-semibold">RÖSHULTS</span>
        </span>
      )
  }
}
