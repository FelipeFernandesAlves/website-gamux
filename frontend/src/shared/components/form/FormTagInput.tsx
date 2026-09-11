import { Description, Field } from "@headlessui/react";
import { TagInput, type TagInputProps } from "../TagInput";
import { useFormContext } from "./hooks/useFormContext";
import { cn } from "@/lib/utils";
import { FormErrorBox } from "./components/FormErrorBox";
import { Label } from "../Label";

interface FormTagInputProps extends TagInputProps {
	name: string
	label: string
	description?: string
	value?: string[]
	required?: boolean
}

export const FormTagInput: React.FC<FormTagInputProps> = ({name, label, description, value, className, ...props}) => {
	const { formData, setFieldValue, errors, fieldVisibility } = useFormContext();
	const error = errors[name]

	const RequiredIcon: React.FC = () => {
		if (!props.required) return
		return (
			<span className="text-[#C00F0C] font-bold">*</span>
		)
	}

	return (
		<Field className={cn(fieldVisibility ?? "hidden", className, "flex flex-col gap-1")}>
			<Label htmlFor={props.id}>{label} <RequiredIcon /></Label>
			<Description className="text-secondary text-sm opacity-75">{description}</Description>
			<TagInput 
				{...props}
				tags={value ?? formData[name] ?? []}
				onChange={(e) => {
					setFieldValue(name, e)
				}}
			/>
			<FormErrorBox error={error} />
		</Field>
	)
}