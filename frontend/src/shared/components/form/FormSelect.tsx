import { Select, type FormSelectItem } from "../Select"
import { FormFieldWrapper } from "./FormFieldWrapper"

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
	name: string
	label: string
	options	: FormSelectItem[]
	description?: string
	children?: React.ReactNode
}

export const FormSelect: React.FC<FormSelectProps> = ({ name, label, options, description, required, ...props }) => {
	return (
		<FormFieldWrapper name={name} label={label} description={description} required={required} id={props.id}>
			{({ value, onChange }) => (
				<Select
					{...props}
					value={value ?? props.value ?? ''}
					onChange={onChange}
					options={options}
				/>
			)}
		</FormFieldWrapper>
	)
}