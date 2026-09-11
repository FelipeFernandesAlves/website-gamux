import { useEffect } from "react"
import { FormErrorBox } from "./components/FormErrorBox"
import { useFormContext } from "./hooks/useFormContext"
import { cn } from "@/lib/utils"
import { Label } from "../Label"
import { Select, type FormSelectItem } from "../Select"
import { Description, Field } from "@headlessui/react"

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
	name: string
	label: string
	options	: FormSelectItem[]
	description?: string
	children?: React.ReactNode
}

export const FormSelect: React.FC<FormSelectProps> = ({ name, label, options, description, children, ...props }) => {
	const { formData, setFieldValue, errors, fieldVisibility } = useFormContext();
	const error = errors[name]
	const visibility = fieldVisibility[name] ?? true

	const RequiredIcon: React.FC = () => {
		if (!props.required) return
		return (
			<span className="text-[#C00F0C] font-bold">*</span>
		)
	}

	useEffect(() => {
		if (!formData[name])
			setFieldValue(name, '')
	}, [])

	return (
		<Field className={cn(visibility ? "" : "hidden")}>
			<Label htmlFor={props.id} className="text-lg">{label} <RequiredIcon /></Label>
			<Description>{description}</Description>
			<FormErrorBox error={error} />

			<Select
				// className="w-full p-2 bg-transparent text-secondary border-2 border-border rounded-sm" 
				value={formData[name] ?? props.value ?? ''}
				onChange={(e) => {
					setFieldValue(name, e)
				}}
				options={options}
			>
			</Select>
		</Field>
	)
}