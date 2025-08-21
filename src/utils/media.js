// src/utils/media.js
const BACKEND_URL = (import.meta.env.VITE_BACKEND_URL || "").replace(/\/+$/, "")
const IMAGE_PATH  = (import.meta.env.VITE_IMAGE_URL  || "").trim().replace(/\/+$/, "")
const ORIGIN_FALLBACK = typeof window !== "undefined" ? window.location.origin : ""

function joinUrl(base, path) {
  if (!base) return path || ""
  const b = String(base).replace(/\/+$/, "")
  const p = String(path || "").replace(/^\/+/, "")
  return `${b}/${p}`
}

export function getProductImageUrl(img) {
  const PLACEHOLDER = "/placeholder-product.png"
  if (!img) return PLACEHOLDER
  if (/^https?:\/\//i.test(img)) return img
  const imageBase = IMAGE_PATH
    ? joinUrl(BACKEND_URL || ORIGIN_FALLBACK, IMAGE_PATH)
    : (BACKEND_URL || ORIGIN_FALLBACK)
  return joinUrl(imageBase, img)
}

export function pickItemImage(item) {
  return item?.image || item?.image_url || item?.imageUrl || item?.product?.image || ""
}
