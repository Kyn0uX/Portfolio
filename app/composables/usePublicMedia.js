/** Resolve optional media paths; hide broken assets gracefully in the UI. */
export function usePublicMedia() {
  const failed = useState('public-media-failed', () => ({}))
  const baseURL = useRuntimeConfig().app.baseURL || '/'

  function mediaUrl(path) {
    if (!path || typeof path !== 'string') return null
    if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
      return path
    }
    const normalized = path.startsWith('/') ? path : `/${path}`
    const base = baseURL.endsWith('/') ? baseURL : `${baseURL}/`
    return `${base}${normalized.slice(1)}`
      .split('/')
      .map((segment, i) => (i === 0 || segment === '' ? segment : encodeURIComponent(segment)))
      .join('/')
  }

  function isVisible(path) {
    const url = mediaUrl(path)
    if (!url) return false
    return !failed.value[url]
  }

  function onMediaError(path) {
    const url = mediaUrl(path)
    if (url && !failed.value[url]) {
      failed.value = { ...failed.value, [url]: true }
    }
  }

  /** Vite asset URL or `/uploads/…` path → resolved src for `<img>`. */
  function resolveSrc(source) {
    if (!source) return null
    if (typeof source !== 'string') return source
    if (source.startsWith('/uploads/')) return mediaUrl(source)
    return source
  }

  return { mediaUrl, isVisible, onMediaError, resolveSrc }
}
