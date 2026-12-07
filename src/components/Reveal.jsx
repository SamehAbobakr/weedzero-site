import { useReveal } from '../hooks/useReveal.js'

/** Gentle one-time fade-in on scroll; disabled by prefers-reduced-motion in CSS. */
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useReveal()
  return (
    <Tag ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
