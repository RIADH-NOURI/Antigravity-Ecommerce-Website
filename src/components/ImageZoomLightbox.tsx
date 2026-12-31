import { useState, useEffect, useRef, useCallback } from "react"
import { createPortal } from "react-dom"
import {
  ZoomIn,
  ZoomOut,
  Maximize,
  Minimize,
  Forward,
  X,
  ArrowLeft,
  ArrowRight,
  Link2,
  Download,
} from "lucide-react"

interface ImageZoomLightboxProps {
  open: boolean
  images: string[]
  activeIndex: number
  title: string
  onClose: () => void
  onChangeIndex: (index: number) => void
  onNotify?: (title: string, description?: string) => void
}

export function ImageZoomLightbox({
  open,
  images,
  activeIndex,
  title,
  onClose,
  onChangeIndex,
  onNotify,
}: ImageZoomLightboxProps) {
  const [zoomed, setZoomed] = useState(false)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [slideDir, setSlideDir] = useState<"none" | "next" | "prev">("none")

  const containerRef = useRef<HTMLDivElement | null>(null)
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0, moved: false })

  const resetZoom = useCallback(() => {
    setZoomed(false)
    setPan({ x: 0, y: 0 })
    setDragging(false)
  }, [])

  const goPrev = useCallback(() => {
    if (images.length <= 1) return
    resetZoom()
    setSlideDir("prev")
    onChangeIndex((activeIndex - 1 + images.length) % images.length)
  }, [activeIndex, images.length, onChangeIndex, resetZoom])

  const goNext = useCallback(() => {
    if (images.length <= 1) return
    resetZoom()
    setSlideDir("next")
    onChangeIndex((activeIndex + 1) % images.length)
  }, [activeIndex, images.length, onChangeIndex, resetZoom])

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await containerRef.current?.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch {
      // Ignore if fullscreen is blocked by browser environment
    }
  }, [])

  // Sync fullscreen state & lock scroll while open
  useEffect(() => {
    if (!open) {
      resetZoom()
      setShareOpen(false)
      setSlideDir("none")
      return
    }

    document.body.style.overflow = "hidden"

    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (shareOpen) {
          setShareOpen(false)
        } else if (zoomed) {
          resetZoom()
        } else {
          onClose()
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault()
        goPrev()
      } else if (e.key === "ArrowRight") {
        e.preventDefault()
        goNext()
      } else if (e.key === "+" || e.key === "=") {
        setZoomed(true)
      } else if (e.key === "-") {
        resetZoom()
      }
    }

    document.addEventListener("fullscreenchange", onFsChange)
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = ""
      document.removeEventListener("fullscreenchange", onFsChange)
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open, zoomed, shareOpen, goPrev, goNext, onClose, resetZoom])

  if (!open || images.length === 0) return null

  const currentSrc = images[activeIndex] ?? images[0]

  const handleToggleZoom = () => {
    if (zoomed) {
      resetZoom()
    } else {
      setZoomed(true)
    }
  }

  const handleWheel = (e: React.WheelEvent) => {
    if (e.deltaY < 0 && !zoomed) {
      setZoomed(true)
    } else if (e.deltaY > 0 && zoomed) {
      resetZoom()
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLImageElement>) => {
    if (!zoomed) return
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
      moved: false,
    }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLImageElement>) => {
    if (!dragging || !zoomed) return
    const dx = e.clientX - dragStartRef.current.x
    const dy = e.clientY - dragStartRef.current.y
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragStartRef.current.moved = true
    }
    const limit = 260
    setPan({
      x: Math.max(-limit, Math.min(limit, dragStartRef.current.panX + dx)),
      y: Math.max(-limit, Math.min(limit, dragStartRef.current.panY + dy)),
    })
  }

  const handlePointerUp = () => {
    if (!dragging) return
    setDragging(false)
  }

  const handleImageClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (dragStartRef.current.moved) {
      dragStartRef.current.moved = false
      return
    }
    handleToggleZoom()
  }

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {})
    setShareOpen(false)
    onNotify?.("Link copied", `Copied link for ${title}.`)
  }

  const slideAnimClass =
    slideDir === "next"
      ? "animate-wm-slide-next"
      : slideDir === "prev"
      ? "animate-wm-slide-prev"
      : "animate-wm-lightbox-in"

  return createPortal(
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} image gallery`}
      onClick={() => {
        if (shareOpen) {
          setShareOpen(false)
        } else {
          onClose()
        }
      }}
      onWheel={handleWheel}
      className="animate-wm-fade-in fixed inset-0 z-[9999] flex flex-col bg-black text-white select-none"
    >
      {/* Top Minimal Toolbar (Matches Reference Screenshot Exactly) */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-30 flex h-14 w-full items-center justify-between px-4 sm:px-6"
      >
        {/* Top-left Counter (e.g. 2/4) */}
        <span className="font-sans text-[13px] font-normal tracking-wide text-white/85">
          {activeIndex + 1}/{images.length}
        </span>

        {/* Top-right Minimal Utility Icons: Zoom | Fullscreen | Share | Close */}
        <div className="relative flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={handleToggleZoom}
            title={zoomed ? "Zoom out (-)" : "Zoom in (+)"}
            className="flex h-10 w-10 items-center justify-center text-white/80 transition-colors hover:text-white"
          >
            {zoomed ? (
              <ZoomOut className="h-[18px] w-[18px] stroke-[1.7]" />
            ) : (
              <ZoomIn className="h-[18px] w-[18px] stroke-[1.7]" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            title={isFullscreen ? "Exit fullscreen" : "Toggle fullscreen"}
            className="flex h-10 w-10 items-center justify-center text-white/80 transition-colors hover:text-white"
          >
            {isFullscreen ? (
              <Minimize className="h-[17px] w-[17px] stroke-[1.7]" />
            ) : (
              <Maximize className="h-[17px] w-[17px] stroke-[1.7]" />
            )}
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShareOpen((v) => !v)}
              title="Share"
              className="flex h-10 w-10 items-center justify-center text-white/80 transition-colors hover:text-white"
            >
              <Forward className="h-[18px] w-[18px] stroke-[1.7]" />
            </button>

            {shareOpen && (
              <div className="animate-wm-dropdown absolute right-0 top-full mt-1 w-48 border border-white/12 bg-[#141414] py-1.5 text-xs text-white shadow-2xl">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Link2 className="h-3.5 w-3.5" />
                  Copy product link
                </button>
                <a
                  href={currentSrc}
                  download={`${title.toLowerCase().replace(/\s+/g, "-")}.jpg`}
                  onClick={() => setShareOpen(false)}
                  className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download image
                </a>
                {["Share on Facebook", "Share on X", "Pin on Pinterest"].map((label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      setShareOpen(false)
                      onNotify?.(label, `Ready to share ${title}.`)
                    }}
                    className="flex w-full items-center px-4 py-2 text-left text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            title="Close (Esc)"
            className="flex h-10 w-10 items-center justify-center text-white/80 transition-colors hover:text-white"
          >
            <X className="h-[20px] w-[20px] stroke-[1.7]" />
          </button>
        </div>
      </div>

      {/* Main Centered Studio Stage */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-6 sm:px-16">
        {/* Left Minimal Thin Arrow */}
        {images.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              goPrev()
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-white/75 transition-all hover:-translate-x-0.5 hover:text-white sm:left-6"
          >
            <ArrowLeft className="h-5 w-5 stroke-[1.6]" />
          </button>
        )}

        {/* Centered Crisp Image with Smooth 1-Click Zoom & Drag Pan */}
        <div
          key={`${currentSrc}-${activeIndex}`}
          className={`flex max-h-[84vh] max-w-[88vw] items-center justify-center ${slideAnimClass}`}
        >
          <img
            src={currentSrc}
            alt={`${title} view ${activeIndex + 1}`}
            draggable={false}
            onClick={handleImageClick}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{
              transform: zoomed
                ? `translate3d(${pan.x}px, ${pan.y}px, 0) scale(2)`
                : "translate3d(0, 0, 0) scale(1)",
            }}
            className={`max-h-[84vh] max-w-[88vw] bg-white object-contain ${
              dragging
                ? "cursor-grabbing transition-none"
                : zoomed
                ? "cursor-grab transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                : "cursor-zoom-in transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            }`}
          />
        </div>

        {/* Right Minimal Thin Arrow */}
        {images.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              goNext()
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-white/75 transition-all hover:translate-x-0.5 hover:text-white sm:right-6"
          >
            <ArrowRight className="h-5 w-5 stroke-[1.6]" />
          </button>
        )}
      </div>
    </div>,
    document.body
  )
}
