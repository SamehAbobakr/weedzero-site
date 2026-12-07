import { mediaUrl } from '../services/content.js'

/** Uniform neutral avatar used when a person has no photo. */
export default function Avatar({ src, alt = '' }) {
  const url = mediaUrl(src)
  if (url) return <img className="avatar" src={url} alt={alt} loading="lazy" decoding="async" width="160" height="160" />
  return (
    <span className="avatar avatar--blank" role="img" aria-label={alt}>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="24" r="11" fill="currentColor" />
        <path d="M10 58c2-13 11-20 22-20s20 7 22 20z" fill="currentColor" />
      </svg>
    </span>
  )
}
