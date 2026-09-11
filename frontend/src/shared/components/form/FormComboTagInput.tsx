import { Description, Field } from "@headlessui/react"
import { Label } from "../Label"
import { cn } from "@/lib/utils"
import { ComboTagInput, type ComboTagInputProps, type TagItem } from "../ComboTagInput"
import { useEffect } from "react"
import { FormErrorBox } from "./components/FormErrorBox"
import { useFormContext } from "./hooks/useFormContext"

interface FormComboTagProps extends Omit<ComboTagInputProps, 'onChange' | 'tags'> {
	name: string
	label: string
	fetchSuggestions: (query: string) => Promise<TagItem[]>;
	description?: string
}

export const FormComboTagInput: React.FC<FormComboTagProps> = ({name, label, description, className, fetchSuggestions, ...props}) => {
	const { formData, setFieldValue, errors, fieldVisibility } = useFormContext();
	const error = errors[name]

	const RequiredIcon: React.FC = () => {
		if (!props.required) return
		return (
			<span className="text-[#C00F0C] font-bold">*</span>
		)
	}

	const visibility = fieldVisibility[name] ?? true
	
	useEffect(() => {
		if (!formData[name])
			setFieldValue(name, [])
	}, [])

	return (
		<Field className={cn(visibility ?? "hidden", className, "")}>
			<Label htmlFor={props.id}>{label} <RequiredIcon /></Label>
			<Description className="text-secondary text-sm opacity-75">{description}</Description>
			<ComboTagInput 
				onChange={(e) => {setFieldValue(name, e)}}
				tags={formData[name]}
				fetchSuggestions={fetchSuggestions}
				{...props}
			/>
			<FormErrorBox error={error} />
		</Field>
	)
}