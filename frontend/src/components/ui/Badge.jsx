import clsx from 'clsx'

const variants = {
  default: 'bg-gray-100 text-gray-700',
  primary: 'bg-blue-100 text-blue-700',
  success: 'bg-green-100 text-green-700',
  danger: 'bg-red-100 text-red-700',
  purple: 'bg-purple-100 text-purple-700',
  warning: 'bg-yellow-100 text-yellow-700',
}

export default function Badge({ variant = 'default', children, className }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium',
        variants[variant] ?? variants.default,
        className
      )}
    >
      {children}
    </span>
  )
}
