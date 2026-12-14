export const ZOOM_MIN = 0.8
export const ZOOM_MAX = 1.6
export const ZOOM_STEP = 0.1

/** Mức phóng to nội dung bài học (1 = 100%), lưu trong cookie để giữ qua các lần tải trang. */
export function useContentZoom() {
  const zoom = useCookie<number>('content-zoom', { default: () => 1, maxAge: 60 * 60 * 24 * 365 })

  function set(value: number) {
    const clamped = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, value))
    zoom.value = Math.round(clamped * 10) / 10
  }

  return {
    zoom,
    zoomIn: () => set(zoom.value + ZOOM_STEP),
    zoomOut: () => set(zoom.value - ZOOM_STEP),
    zoomReset: () => set(1)
  }
}
