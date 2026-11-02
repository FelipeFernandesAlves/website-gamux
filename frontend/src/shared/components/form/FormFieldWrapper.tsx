import { Description, Field } from "@headlessui/react";
import { Label } from "../Label";
import { FormErrorBox } from "./components/FormErrorBox";
import { RequiredIcon } from "./components/RequiredIcon";
import { useFormContext } from "./hooks/useFormContext";
import { cn } from "@/lib/utils";

interface FormFieldRenderProps {
	value: any
	onChange: (value: any) => void
	error: string
	formData: Record<string, any>
	setFieldValueCheckbox: (name: string, value: any, checked: boolean) => void
}

interface FormFieldWrapperProps {
	name: string
	label: string
	description?: string
	required?: boolean
	className?: string
	id?: string
	children: (props: FormFieldRenderProps) => React.ReactNode
}

export const FormFieldWrapper: React.FC<FormFieldWrapperProps> = ({ name, label, description, required, className, id, children }) => {
	const { formData, setFieldValue, setFieldValueCheckbox, errors, fieldVisibility } = useFormContext();
	
	const error = errors[name];
	const visibility = fieldVisibility[name] ?? true;
	const value = formData[name];

	const handleChange = (val: any) => setFieldValue(name, val);

	if (!visibility) return null; 

	return (
		<Field className={cn("flex flex-col gap-2", className)}>
			<div className="flex flex-col gap-0">
				<Label htmlFor={id}>{label} <RequiredIcon required={required} /></Label>
				
				{description && (
					<Description className="text-secondary text-sm opacity-75">
						{description}
					</Description>
				)}
			</div>
			
			{children({ 
				value, 
				onChange: handleChange, 
				error, 
				formData, 
				setFieldValueCheckbox 
			})}

			<FormErrorBox error={error} />
		</Field>
	);
}