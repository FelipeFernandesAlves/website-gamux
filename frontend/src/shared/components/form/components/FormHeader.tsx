import { cn } from "@/lib/utils"


interface FormHeaderProps {
	title: string
	formPage: number
	maxFormPage: number
}

export const FormHeader: React.FC<FormHeaderProps> = ({ title, formPage, maxFormPage }) => {
	const formPageIcon = ( key: any, filled: boolean ) => {
		return (
			<div
				key={key}
				className={cn("w-4 h-4 rounded-full border-[1.4px] border-[#215462] border-solid transition duration-800 delay-50", filled ? "bg-[#215462]" : "bg-transparent")}
			/>
		)
	}

	return (
		<div className="w-full flex flex-col items-center gap-4">
			<div className="text-[1.4em] font-bold">{title}</div>

			<div className="flex gap-1">
				{ (maxFormPage > 1) && [...Array(maxFormPage)].map((_, i) => {
					return (
						formPageIcon(i, i <= formPage)
					)
				})}
			</div>
		</div>
	)
}