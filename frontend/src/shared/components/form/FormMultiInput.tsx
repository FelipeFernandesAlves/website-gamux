import { useFormContext } from "./hooks/useFormContext";
import { FormErrorBox } from "./components/FormErrorBox";
import React, { useEffect } from "react";
import { cn } from "@/lib/utils";
import { Label } from "../Label";
import { Description, Field } from "@headlessui/react";
import { MultiInput, type MultiInputProps } from "../MultiInput";
import type { MultiInputItem } from "../MultiInput/MultiInputField";

interface FormMultiInputProps extends MultiInputProps {
	label: string
	name: string
	description?: string
}

export const FormMultiInput: React.FC<FormMultiInputProps> = ({ label, name, description, ...props }) => {
	const { formData, setFieldValue, errors, fieldVisibility } = useFormContext();
	const error = errors[name]

	const RequiredIcon: React.FC = () => {
		if (!props.required) return
		return (
			<span className="text-[#C00F0C] font-bold">*</span>
		)
	}

	const visibility = fieldVisibility[name] ?? true
	
	useEffect(() => {
		if (!formData[name]) {
			setFieldValue(name, new Map<String, MultiInputItem>())
		}
	}, [])

	return (
		<Field className={cn("flex flex-col gap-2", visibility ? "" : "hidden")}>
			<div className="flex flex-col gap-0">
				<Label htmlFor={props.id} className="text-lg">{label} <RequiredIcon /></Label>
				<Description className="text-secondary text-sm opacity-75">{description}</Description>
			</div>
			<FormErrorBox error={error} /> 

			<MultiInput 
				fields={formData[name]}
				onChange={(e) => { setFieldValue(name, e) }}
				{...props}
			/>
		</Field>
	)
}