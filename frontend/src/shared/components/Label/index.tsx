import { cn } from "@/lib/utils";
import type React from "react";

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

export const Label: React.FC<LabelProps> = ({ children, className, ...props }) => {
	return (
		<label className={cn("text-secondary text-[1.2em] rounded-sm font-semibold", className)} {...props} >
			{children}
		</label>
	)
}