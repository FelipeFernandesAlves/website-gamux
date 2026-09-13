import { FormErrorBox } from "./FormErrorBox"
import { FormPageIcon } from "./FormPageIcon"


interface FormHeaderProps {
	title: string
	formPage: number
	maxFormPage: number
	errors: Record<string, string>
}

export const FormHeader: React.FC<FormHeaderProps> = ({ title, errors, formPage, maxFormPage }) => {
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
						<FormPageIcon key={i} filled={i <= formPage} />
					)
				})}

			</div>
		</div>
	)
}