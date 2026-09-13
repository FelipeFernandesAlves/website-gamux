import { cn } from "@/lib/utils"

interface FormPageIconProps {
	key: number
	filled: boolean
}

export const FormPageIcon: React.FC<FormPageIconProps> = ( { key, filled } ) => {
	return (
		<div
			key={key}
			className={cn("w-4 h-4 rounded-full border-[1.4px] border-[#215462] border-solid transition duration-800 delay-50", filled ? "bg-[#215462]" : "bg-transparent")}
		/>
	)
}
