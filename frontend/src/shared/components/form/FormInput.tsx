import { useFormContext } from "./hooks/useFormContext";
import { FormErrorBox } from "./components/FormErrorBox";
import React, { useEffect } from "react";
import { cn } from "@/lib/utils";
import type { ClassValue } from "clsx";
import { Label } from "../Label";
import { StrokeInput } from "../Input";
import { Description, Field } from "@headlessui/react";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
	label: string
	name: string
	description?: string
}

export const FormInput: React.FC<FormInputProps> = ({ label, name, description, ...props }) => {
	const { formData, setFieldValue, setFieldValueCheckbox, errors, fieldVisibility } = useFormContext();
	const error = errors[name]

	const RequiredIcon: React.FC = () => {
		if (!props.required) return
		return (
			<span className="text-[#C00F0C] font-bold">*</span>
		)
	}

	const radioBoxCn: ClassValue = "flex flex-row-reverse justify-end items-center gap-2"
	const radioLabelCn: ClassValue = "text-sm"
	const radioCn: ClassValue = "w-4 h-4"

	const isRadio = props.type == "radio" || props.type == "checkbox"
	const isChecked = isRadio && (formData[name] ? formData[name].includes(props.value) : false)

	const visibility = fieldVisibility[name] ?? true
	
	useEffect(() => {
		if (!formData[name])
			setFieldValue(name, '')
	}, [])

	return (
		<Field className={cn(isRadio ? radioBoxCn : "flex flex-col gap-2", visibility ? "" : "hidden")}>
			<div className="flex flex-col gap-0">
				<Label htmlFor={props.id} className={cn("text-lg", isRadio ? radioLabelCn : "")}>{label} <RequiredIcon /></Label>
				<Description className="text-secondary text-sm opacity-75">{description}</Description>
				{!isRadio ? <FormErrorBox error={error} /> : <></>}
			</div>

			<StrokeInput
				{...props}
				id={props.id}
				name={name}
				value={props.value ?? formData[name] ?? ''}
				className={isRadio ? radioCn : ""}
				checked={isChecked}
				onChange={(e) =>  {
					if (props.type == "checkbox") {
						setFieldValueCheckbox(name, e.target.value, e.target.checked)
						return
					}
					setFieldValue(name, e.target.value)
				}}
				/>
		</Field>
	)
}