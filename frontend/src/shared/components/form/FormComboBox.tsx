import { AsyncCombobox, type AsyncComboboxProps, type ComboBoxOption } from "../AsyncComboBox";
import { FormFieldWrapper } from "./FormFieldWrapper"

interface FormComboTagProps extends Omit<AsyncComboboxProps, 'onChange' | 'tags' | 'onSelect'> {
	name: string
	label: string
	fetchOptions: (query: string) => Promise<ComboBoxOption[]>;
	description?: string
}

export const FormComboBox: React.FC<FormComboTagProps> = ({name, label, description, className, fetchOptions, ...props}) => {
	return (
		<FormFieldWrapper label={label} name={name} description={description} required={props.required} id={props.id}>
			{({ onChange }) => (
				<AsyncCombobox
					onChange={onChange}
					fetchOptions={fetchOptions}
				/>
			)}
		</FormFieldWrapper>
	)
}