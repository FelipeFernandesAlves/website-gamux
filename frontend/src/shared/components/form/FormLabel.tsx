import type React from "react";
import { useFormContext } from "./hooks/useFormContext";
import { FormErrorBox } from "./components/FormErrorBox";
import { cn } from "@/lib/utils";
import { Label } from "../Label";
import { RequiredIcon } from "./components/RequiredIcon";

interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
	name: string
	required?: boolean
}

export const FormLabel: React.FC<FormLabelProps> = ({ children, name, ...props }) => {
	const { errors, fieldVisibility } = useFormContext();
	const error = errors[name]

	let visibility = fieldVisibility[name] ?? true

	return (
		<div className={cn("flex flex-col", visibility ? "" : "hidden")}>
			<Label htmlFor={props.id}>{children} <RequiredIcon /></Label>
			<FormErrorBox error={error} />
		</div>
	)
}