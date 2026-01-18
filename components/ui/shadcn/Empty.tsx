import * as React from "react"
import { cn } from "@/utils/helpers/cn"

export interface EmptyProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  icon?: React.ReactNode
}

const Empty = React.forwardRef<HTMLDivElement, EmptyProps>(
  ({ className, title, description, icon, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex min-h-[400px] flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center",
          className
        )}
        {...props}
      >
        {icon && (
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-stone-100 dark:bg-stone-800 mb-4">
            {icon}
          </div>
        )}
        {title && (
          <h3 className="mt-2 text-lg font-semibold text-stone-900 dark:text-stone-50">
            {title}
          </h3>
        )}
        {description && (
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            {description}
          </p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </div>
    )
  }
)
Empty.displayName = "Empty"

export { Empty }
