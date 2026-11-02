import { FormFieldWrapper } from "./FormFieldWrapper";
import { StrokeInput } from "../Input";
import type { ClassValue } from "clsx";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
	label: string;
	name: string;
	description?: string;
}

export const FormInput: React.FC<FormInputProps> = ({ label, name, description, required, ...props }) => {
	const isRadio = props.type === "radio" || props.type === "checkbox";
	const radioBoxCn: ClassValue = "flex flex-row-reverse justify-end items-center gap-2";

	return (
		<FormFieldWrapper 
			name={name} 
			label={label} 
			description={description} 
			required={required} 
			id={props.id}
			className={isRadio ? (radioBoxCn as string) : ""}
		>
			{({ value, onChange, formData, setFieldValueCheckbox }) => {
				const isChecked = isRadio && (formData[name] ? formData[name].includes(props.value) : false);

				return (
					<StrokeInput
						{...props}
						id={props.id}
						name={name}
						value={props.value ?? value ?? ''}
						className={isRadio ? "w-4 h-4" : ""}
						checked={isChecked}
						onChange={(e) => {
							if (props.type === "checkbox") {
								setFieldValueCheckbox(name, e.target.value, e.target.checked);
							} else {
								onChange(e.target.value);
							}
						}}
					/>
				)
			}}
		</FormFieldWrapper>
	)
}