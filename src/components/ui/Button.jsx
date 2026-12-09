import { forwardRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const VARIANTS = {
  primary: 'bg-[#800020] text-white hover:bg-[#5C1025] shadow-md shadow-[#800020]/15',
  outline: 'border border-[#800020] text-[#800020] bg-transparent hover:bg-[#800020] hover:text-white',
  ghost: 'text-[#332B28] hover:text-[#800020]',
}

/**
 * A single, reusable CTA button used across the site.
 * Renders as a <Link> when `to` is provided, an <a> when `href` is provided,
 * or a <button> otherwise.
 */
const Button = forwardRef(function Button(
  { children, variant = 'primary', to, href, className = '', ...props },
  ref
) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm tracking-wide uppercase transition-colors duration-300 font-sans'
  const classes = `${base} ${VARIANTS[variant]} ${className}`

  const content = (
    <motion.span
      className="inline-flex items-center gap-2"
      whileHover={{ x: 2 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.span>
  )

  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a ref={ref} href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button ref={ref} className={classes} {...props}>
      {content}
    </button>
  )
})

export default Button
