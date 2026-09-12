import { useFormComponent } from "./hooks/useFormComponent"
import { FormContext } from "./hooks/useFormContext"
import { FormHeader } from "./components/FormHeader"
import { FormActionBox } from "./components/FormActionBox"
import { cn } from "@/lib/utils"
import type { FormHTMLAttributes } from "react"

interface FormComponentProps extends FormHTMLAttributes<HTMLFormElement> {
	onSubmit: (formContent: Record<string, any>) => void
	actionButtonText?: string
	title?: string
	className?: string
	children?: React.ReactNode
	textLink?: React.ReactNode
}

export const FormComponent: React.FC<FormComponentProps> = ({ onSubmit, className, children, title, actionButtonText, textLink, ...props }) => {
	const { 
		formData,
		setFieldValue,
		setFieldValueCheckbox,
		handleSubmit,
		isValidating,
		errors,
		fieldVisibility,
		formPage,
		currentFormPageComponent,
		maxFormPage,
		onAdvanceButtonClick,
		onBackButtonClick,
	} = useFormComponent(children, onSubmit)

	return (
		<FormContext.Provider value={{ formData, setFieldValue, setFieldValueCheckbox, errors, fieldVisibility }}>
			<form onSubmit={handleSubmit} className={cn("text-black flex flex-col", className)} {...props}>
				<FormHeader
					title={title ? title : ""}
					formPage={formPage}
					maxFormPage={maxFormPage}
					errors={errors}
				/>
					
				{currentFormPageComponent}
				
				<FormActionBox
					actionButtonText={actionButtonText ? actionButtonText : ""}
					formPage={formPage}
					maxFormPage={maxFormPage}
					onAdvanceButtonClick={onAdvanceButtonClick}
					onBackButtonClick={onBackButtonClick}
					textLink={textLink}
					isValidating={isValidating}
				/>
			</form>
		</FormContext.Provider>
	)
}