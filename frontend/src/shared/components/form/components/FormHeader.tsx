import { cn } from "@/lib/utils"
import { FormErrorBox } from "./FormErrorBox"


interface FormHeaderProps {
	title: string
	formPage: number
	maxFormPage: number
	errors: Record<string, string>
}

export const FormHeader: React.FC<FormHeaderProps> = ({ title, errors, formPage, maxFormPage }) => {
	const formPageIcon = ( key: any, filled: boolean ) => {
		return (
			<div
				key={key}
				className={cn("w-4 h-4 rounded-full border-[1.4px] border-[#215462] border-solid transition duration-800 delay-50", filled ? "bg-[#215462]" : "bg-transparent")}
			/>
		)
	}

	if (!title && !(errors?._global)) {
		return
	}

	return (
		<div className="w-full flex flex-col gap-4">
			{
				title && <div className="text-[1.4em] font-bold">{title}</div>
			}

			<div className="flex gap-1">
				<FormErrorBox error={errors._global} />
				{ (maxFormPage > 1) && [...Array(maxFormPage)].map((_, i) => {
					return (
						formPageIcon(i, i <= formPage)
					)
				})}

			</div>
		</div>
	)
}