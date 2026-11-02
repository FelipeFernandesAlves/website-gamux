import { ComboTagInput, type ComboTagInputProps, type TagItem } from "../ComboTagInput"
import { FormFieldWrapper } from "./FormFieldWrapper"

interface FormComboTagProps extends Omit<ComboTagInputProps, 'onChange' | 'tags'> {
	name: string
	label: string
	fetchSuggestions: (query: string) => Promise<TagItem[]>;
	description?: string
}

export const FormComboTagInput: React.FC<FormComboTagProps> = ({name, label, description, className, fetchSuggestions, ...props}) => {
	return (
		<FormFieldWrapper label={label} name={name} description={description} required={props.required} id={props.id}>
			{({ value, onChange }) => (
				<ComboTagInput 
					{...props}
					onChange={onChange}
					tags={Array.isArray(value) ? value : []}
					fetchSuggestions={fetchSuggestions}
				/>
			)}
		</FormFieldWrapper>
	)
}