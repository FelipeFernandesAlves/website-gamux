import { Description, Field } from "@headlessui/react";
import { DropzoneInput, type DropzoneInputProps } from "../DropzoneInput";
import { useFormContext } from "./hooks/useFormContext";
import { cn } from "@/lib/utils";
import { Label } from "../Label";
import { FormErrorBox } from "./components/FormErrorBox";
import { useEffect } from "react";

interface FormDropzoneInputProps extends Omit<DropzoneInputProps, 'files' | 'onChange'> {
	label: string
	name: string
	id?: string
	description?: string
	required?: boolean
}

export const FormDropzoneInput: React.FC<FormDropzoneInputProps> = ({label, name, description, className, ...props}) => {
	const { formData, setFieldValue, errors, fieldVisibility } = useFormContext();
	const error = errors[name]

	const RequiredIcon: React.FC = () => {
		if (!props.required) return
		return (
			<span className="text-[#C00F0C] font-bold">*</span>
		)
	}

	useEffect(() => {
		if (!formData[name])
			setFieldValue(name, [])
	}, [])

	return (
		<Field className={cn(fieldVisibility ?? "hidden", className, "flex flex-col gap-1")}>
			<Label htmlFor={props.id}>{label} <RequiredIcon /></Label>
			<Description className="text-secondary text-sm opacity-75">{description}</Description>

			<DropzoneInput
				files={formData[name]}
				onChange={(e) => {
					setFieldValue(name, e)
				}}
			/>

			<FormErrorBox error={error} />
		</Field>
	)
}