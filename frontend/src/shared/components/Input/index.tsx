import { Input as HeadlessInput } from "@headlessui/react";
import { cn } from "../../../lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = ({ className, ...props }: InputProps) => {
    return (
        <HeadlessInput
            className={cn("bg-secondary text-[1.0em] text-background rounded-sm px-4 py-1.5", className)}
            {...props}
        />
    )
}

export const StrokeInput = ({ className, ...props }: InputProps) => {
    return (
        <HeadlessInput
            className={cn("bg-none border-2 border-border text-[1.0em] text-secondary rounded-sm px-4 py-2 outline-none", className)}
            {...props}
        />
    )
}

export const ClearInput = ({ className, ...props }: InputProps) => {
    return (
        <HeadlessInput
            className={cn("bg-transparent border-none text-[1.0em] text-secondary rounded-sm px-4 py-2", className)}
            {...props}
        />
    )
}
