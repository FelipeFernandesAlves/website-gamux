import { FormField } from "./FormField"

interface FormValidationResponse {
	isValid: boolean
	errors: Record<string, string[]>
}

export class FormSchema {
	formFields: Record<string, FormField>

	constructor(formFields: Record<string, FormField>) {
		this.formFields = formFields
	}

	parseErrors(formData: Record<string, any>): FormValidationResponse {
		const keys = this.formFields ? Object.keys(this.formFields) : []
		const validationResponse: FormValidationResponse = { isValid: true, errors: {} }

		if (this.formFields && keys.length > 0) {
			keys.forEach(async (key) => {
				const validator = this.formFields[key]
				if (validator) {
					const isHidden = validator.getVisibility(formData).includes(key)
					const errors = validator.validate(formData[key], formData)
					if (!isHidden && errors.length > 0) {
						validationResponse.isValid = false
						validationResponse.errors[key] = errors
					}
				}
			})
		}

		return validationResponse
	}

	async parseErrorsAsync(formData: Record<string, any>): Promise<FormValidationResponse> {
		const keys = this.formFields ? Object.keys(this.formFields) : []
		const validationResponse: FormValidationResponse = { isValid: true, errors: {} }

		if (this.formFields && keys.length > 0) {
			const validationPromises = keys.map(async (key) => {
				const validator = this.formFields[key]
				if (validator) {
					const isHidden = validator.getVisibility(formData).includes(key)
					const errors = await validator.validateAsync(formData[key], formData)
					if (!isHidden && errors.length > 0) {
						validationResponse.isValid = false
						validationResponse.errors[key] = errors
					}
				}
			})		

			return Promise.all(validationPromises).then(() => validationResponse)
		}

		return Promise.resolve(validationResponse)
	}

	parseVisibility(formData: Record<string, any>): Record<string, boolean> {
		const visibility: Record<string, boolean> = {}
		const keys = this.formFields ? Object.keys(this.formFields) : []

		keys.forEach((key) => {
			visibility[key] = true
		})

		keys.forEach((key) => {
			const validator = this.formFields[key]
			if (validator) {
				const hiddenFields = validator.getVisibility(formData)
				hiddenFields.forEach((fieldName) => {
					visibility[fieldName] = false
				})
			}
		})

		return visibility
	}
}