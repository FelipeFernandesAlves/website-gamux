import React, { useEffect, useState } from "react";
import { FormPage, type FormPageProps } from "../FormPage";
import { FormSchema } from "../domain/FormSchema";
import type { FormField } from "../domain/FormField";

/**
 * Shape of the state and handlers exposed by the form hook.
 */
interface UseFormComponentReturn {
	formData: Record<string, any>
	setFieldValue: (name: string, value: any) => void
	setFieldValueCheckbox: (name: string, value: any, checked: boolean) => void
	handleSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void
	isValidating: boolean
	isLoading: boolean
	errors: Record<string, string>
	fieldVisibility: Record<string, boolean>
	formPage: number
	maxFormPage: number
	currentFormPageComponent?: React.ReactNode
	onAdvanceButtonClick: () => void
	onBackButtonClick: () => void
}

export interface FormOnSubmitReturn {
	errors: Record<string, string>
}

const getSchemaFields = (schema: FormSchema | undefined): FormField[] => {
	if (!schema) return [];
	return schema.formFields;
};

/**
 * Manages a multi-page form experience by keeping track of the current page,
 * field values, validation errors, conditional field visibility, field processing, and submission.
 *
 * @param formComponents React nodes that contain one or more FormPage components.
 * @param onSubmit Async callback executed when the form is submitted.
 * @returns State and handlers used by a form UI to render and control the flow.
 */
export function useFormComponent(formComponents: React.ReactNode, onSubmit: (formData: Record<string, any>) => Promise<FormOnSubmitReturn> | void): UseFormComponentReturn {
	const formComponentsArray = React.Children.toArray(formComponents) as React.ReactElement<FormPageProps>[]
	const formPageComponents = formComponentsArray.filter((component) => {
		return React.isValidElement(component) && component.type == FormPage
	})
	
	const initialFormData: Record<string, any> = {}
	formPageComponents.forEach((component) => {
		if (component.props.formSchema) {
			const fields = getSchemaFields(component.props.formSchema)
			fields.forEach((field) => {
				initialFormData[field.name] = field.initialValue
			})
		}
	})

	const [formPage, setFormPage] = useState(0)
	const [formData, setFormData] = useState<Record<string, any>>(initialFormData)
	const [errors, setErrors] = useState<Record<string, string>>({})
	const [fieldVisibility, setFieldVisibility] = useState<Record<string, boolean>>({})

	const [isValidating, setIsValidating] = useState(false)
	const [isLoading, _setIsLoading] = useState(false)
	
	const currentFormPageComponent = formPageComponents[formPage]
	const count = formPageComponents.length

	/**
	 * Re-evaluates field visibility whenever the form data changes and removes
	 * values from hidden fields so the submitted payload stays consistent.
	 */
	useEffect(() => {
		if (currentFormPageComponent && currentFormPageComponent.props.formSchema) {
			const newVisibility = currentFormPageComponent.props.formSchema.parseVisibility(formData)
			const oldVisibility = fieldVisibility
			setFieldVisibility(newVisibility)

			const updatedFormData = { ...formData }
			for (const field in newVisibility) {
				if (newVisibility[field] !== oldVisibility[field] && !newVisibility[field]) {
					delete updatedFormData[field]
					setFormData(updatedFormData)
				}
			}
		}
	}, [formData])

	/**
	 * Validates the current page against its form schema and stores the first
	 * validation error for each invalid field.
	 */
	const validateCurrentPage = async (): Promise<boolean> => {
		if (!currentFormPageComponent.props.formSchema) {
			return true
		}

		const pageErrors = await currentFormPageComponent.props.formSchema.parseErrorsAsync(formData);

		if (!pageErrors.isValid) {
			for (const field in pageErrors.errors) {
				if (pageErrors.errors[field].length > 0) {
					setErrors((prev) => ({ ...prev, [field]: pageErrors.errors[field][0]}))
				}
			}
			return false;
		}
		
		return true;
	}

	/**
	 * Advances to the next form page when the current page is valid.
	 */
	const onAdvanceButtonClick = async () => {
		setIsValidating(true)
		const isValid = await validateCurrentPage()
		if (isValid && formPage < count - 1)
			setFormPage(formPage + 1)

		setIsValidating(false)
	}

	/**
	 * Moves back to the previous form page when available.
	 */
	const onBackButtonClick = () => {
		if (formPage > 0) setFormPage(formPage - 1)
	}

	/**
	 * Updates a single field value and clears its previous validation error.
	 *
	 * @param name Field identifier.
	 * @param value New field value.
	 */
	const setFieldValue = (name: string, value: any) => {
		setFormData((prev) => ({ ...prev, [name]: value }))
		
		if (errors[name]) {
			setErrors((prev) => {
				const newErrors = { ...prev };
				delete newErrors[name];
				return newErrors;
			});
		}

		if (errors._global) {
			setErrors((prev) => {
				const newErrors = { ...prev };
				delete newErrors._global;
				return newErrors;
			});
		}
	}

	/**
	 * Updates a checkbox-style field by adding or removing the selected value.
	 *
	 * @param name Field identifier.
	 * @param value Option value to toggle.
	 * @param checked Indicates whether the option should be added or removed.
	 */
	const setFieldValueCheckbox = (name: string, value: any, checked: boolean) => {
		const currentValue = formData[name] || []
		let newValue: any[] = []

		if (checked) 
			newValue = [...currentValue, value]
		else 
			newValue = currentValue.filter((item: any) => item !== value)

		setFormData((prev) => ({ ...prev, [name]: newValue }));

		if (errors[name]) {
			setErrors((prev) => {
				const newErrors = { ...prev };
				delete newErrors[name];
				return newErrors;
			});
		}
	}

	/**
	 * Submits the current form data after validating the active page.
	 *
	 * @param e Form event triggered by the submit action.
	 */
	const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
		e.preventDefault()
		if (isValidating) return

		setIsValidating(true)
		if (await validateCurrentPage()) {
			let processedFormData = formData
			if (currentFormPageComponent && currentFormPageComponent.props.formSchema)
				processedFormData = currentFormPageComponent.props.formSchema.parseProcess(formData)

			const submitErrors = await onSubmit(processedFormData)
			if (!submitErrors || !submitErrors.errors) {
				setIsValidating(false)
				return	
			}

			if (Object.keys(submitErrors.errors).length > 0) {
				setErrors(submitErrors.errors)
				for (let i = 0; i < formPageComponents.length; i++) {
					const fields = getSchemaFields(formPageComponents[i].props.formSchema)
					if (fields.some((field: FormField) => submitErrors.errors[field.name])) {
						setFormPage(i)
						break
					}
				}
			}
		}
		setIsValidating(false)
	}
	
	return {
		formData,
		setFieldValue,
		fieldVisibility,
		handleSubmit,
		isValidating,
		isLoading,
		errors,
		formPage,
		currentFormPageComponent,
		onAdvanceButtonClick,
		onBackButtonClick,
		maxFormPage: count,
		setFieldValueCheckbox
	}
}