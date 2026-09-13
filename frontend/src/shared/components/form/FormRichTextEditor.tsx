import type { RichTextEditorProps } from "../RichText/RichTextEditor";
import { useFormContext } from "./hooks/useFormContext";
import { Description, Field } from "@headlessui/react";
import { cn } from "@/lib/utils";
import { FormErrorBox } from "./components/FormErrorBox";
import RichTextEditor from "../RichText/RichTextEditor";
import { Label } from "../Label";

interface FormRichTextEditorProps extends Omit<RichTextEditorProps, 'markdown'> {
	label: string
	name: string
	id?: string
	description?: string
	required?: boolean
}

export const FormRichTextEditor: React.FC<FormRichTextEditorProps> = ({ label, name, description, ...props }) => {
	const { formData, setFieldValue, errors, fieldVisibility } = useFormContext();
	const error = errors[name]

	const RequiredIcon: React.FC = () => {
		if (!props.required) return
		return (
			<span className="text-[#C00F0C] font-bold">*</span>
		)
	}

	const visibility = fieldVisibility[name] ?? true

	return (
		<Field className={cn("flex flex-col gap-2", visibility ? "" : "hidden")}>
			<div className="flex flex-col gap-0">
				<Label htmlFor={props.id} className="text-lg">{label} <RequiredIcon /></Label>
				<Description className="text-secondary text-sm opacity-75">{description}</Description>
			</div>
			<FormErrorBox error={error} /> 

			<RichTextEditor
				{...props}
				markdown={formData[name] ?? ''}
				onChange={(e) => setFieldValue(name, e)}
			/>
		</Field>
	)
}