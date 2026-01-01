import { Link } from "react-router-dom"

type ButtonSize = "sm" | "md" | "lg"
type ButtonVariant = "primary" | "secondary"

type Props = {
  children: React.ReactNode
  to?: string
  variant?: ButtonVariant
  size?: ButtonSize
}

export default function Button({
  children,
  to,
  variant = "primary",
  size = "md",
}: Props) {
  const base =
    "inline-flex items-center justify-center rounded-full font-semibold transition focus:outline-none focus:ring-2 focus:ring-brand-primary"

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-7 py-3 text-base",
    lg: "px-9 py-4 text-lg",
  }

  const variants = {
    primary: "bg-brand-primary text-white hover:bg-brand-dark",
    secondary:
      "border border-gray-300 text-gray-800 hover:border-brand-primary hover:text-brand-primary",
  }

  const className = `${base} ${sizes[size]} ${variants[variant]}`

  return to ? (
    <Link to={to} className={className}>
      {children}
    </Link>
  ) : (
    <button type="button" className={className}>
      {children}
    </button>
  )
}
