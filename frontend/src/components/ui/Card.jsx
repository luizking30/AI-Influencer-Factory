import clsx from 'clsx'

export default function Card({ title, action, className, children }) {
  return (
    <div className={clsx('bg-white rounded-xl shadow-sm border border-gray-200', className)}>
      {(title || action) && (
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          {title && <h3 className="font-semibold text-gray-900">{title}</h3>}
          {action}
        </div>
      )}
      <div className="p-4">{children}</div>
    </div>
  )
}
