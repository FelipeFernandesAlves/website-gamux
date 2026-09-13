import { Description, Field } from "@headlessui/react";
import { DropzoneInput, type DropzoneInputProps } from "../DropzoneInput";
import { useFormContext } from "./hooks/useFormContext";
import { cn } from "@/lib/utils";
import { Label } from "../Label";
import { FormErrorBox } from "./components/FormErrorBox";
import { RequiredIcon } from "./components/RequiredIcon";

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

	return (
		<Field className={cn(fieldVisibility ?? "hidden", className, "flex flex-col gap-1")}>
			<Label htmlFor={props.id}>{label} <RequiredIcon /></Label>
			<Description className="text-secondary text-sm opacity-75">{description}</Description>

			<DropzoneInput
				files={formData[name]}
				onChange={(e) => {
					setFieldValue(name, e)
				}}
				{...props}
			/>

			<FormErrorBox error={error} />
		</Field>
	)
}