import { cn } from "@/lib/utils"
import { FormSchema } from "./domain/FormSchema"

export interface FormPageProps {
	children?: React.ReactNode
	formSchema?: FormSchema
	className?: String
}

export const FormPage: React.FC<FormPageProps> = ({ children, className }) => {
	return (
		<div className={cn(className, "flex flex-col")}>
			{children}
		</div>
	)
}