import { cn } from "../../../lib/utils"

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export function H1({ children, className = "", ...props }: HeadingProps) {
    return (
        <h1 {...props} className={cn("font-title text-secondary text-5xl font-semibold", className)}>{children}</h1>
    )
}

export function H2({ children, className = "", ...props }: HeadingProps) {
    return(
        <h2 {...props} className={cn("font-title text-secondary text-3xl font-semibold", className)}>{children}</h2>
    )
}

export function H3({ children, className = "", ...props }: HeadingProps) {
    return(
        <h3 {...props} className={cn("font-title text-secondary text-xl font-semibold", className)}>{children}</h3>
    )
}

export function H4({ children, className = "", ...props }: HeadingProps) {
    return(
        <h4 {...props} className={cn("font-title text-secondary text-lg font-semibold", className)}>{children}</h4>
    )
}

export function H5({ children, className = "", ...props }: HeadingProps) {
    return(
        <h3 {...props} className={cn("font-title text-secondary text-sm font-medium", className)}>{children}</h3>
    )
}
