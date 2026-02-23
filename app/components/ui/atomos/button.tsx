type ButtonProps = {
  children: React.ReactNode
  className?: string
}

export function Button({ children, className }: ButtonProps) {
  return (
    <button
      className={`py-2 px-6 rounded-lg font-medium transition-all ${className}`}
    >
      {children}
    </button>
  )
}