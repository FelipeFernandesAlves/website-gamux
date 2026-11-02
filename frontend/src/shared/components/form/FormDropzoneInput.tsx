import { DropzoneInput, type DropzoneInputProps } from "../DropzoneInput";
import { FormFieldWrapper } from "./FormFieldWrapper";

interface FormDropzoneInputProps extends Omit<DropzoneInputProps, 'files' | 'onChange'> {
	label: string
	name: string
	id?: string
	description?: string
	required?: boolean
}

export const FormDropzoneInput: React.FC<FormDropzoneInputProps> = ({label, name, description, className, ...props}) => {
	return (
		<FormFieldWrapper label={label} name={name} description={description} {...props}>
			{({ value, onChange }) => (
				<DropzoneInput
					{...props}
					files={value}
					onChange={onChange}
				/>
			)}
		</FormFieldWrapper>

		// <Field className={cn(fieldVisibility ?? "hidden", className, "flex flex-col gap-1")}>
		// 	<Label htmlFor={props.id}>{label} <RequiredIcon /></Label>
		// 	<Description className="text-secondary text-sm opacity-75">{description}</Description>

		// 	<DropzoneInput
		// 		files={formData[name]}
		// 		onChange={(e) => {
		// 			setFieldValue(name, e)
		// 		}}
		// 		{...props}
		// 	/>

		// 	<FormErrorBox error={error} />
		// </Field>
	)
}