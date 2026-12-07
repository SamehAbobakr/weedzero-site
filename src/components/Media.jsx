import { mediaUrl } from '../services/content.js'

/** Lazy, size-stable image. Renders nothing when there is no source (never a fake image). */
export default function Media({ src, alt = '', ratio, className = '', priority = false, ...rest }) {
  const url = mediaUrl(src)
  if (!url) return null
  return (
    <img
      className={`media ${className}`}
      src={url}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      style={ratio ? { aspectRatio: ratio } : undefined}
      {...rest}
    />
  )
}
