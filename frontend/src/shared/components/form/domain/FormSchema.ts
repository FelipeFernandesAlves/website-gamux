import { FormField } from "./FormField"

interface FormValidationResponse {
	isValid: boolean
	errors: Record<string, string[]>
}

export class FormSchema {
	formFields: FormField[]

	constructor(formFields: FormField[]) {
		this.formFields = formFields
	}

	parseErrors(formData: Record<string, any>): FormValidationResponse {
		const validationResponse: FormValidationResponse = { isValid: true, errors: {} }

		if (this.formFields) {
			this.formFields.forEach(async (field) => {
				if (field) {
					const isHidden = field.getVisibility(formData).includes(field.name)
					const errors = field.validate(formData)
					if (!isHidden && errors.length > 0) {
						validationResponse.isValid = false
						validationResponse.errors[field.name] = errors
					}
				}
			})
		}

		return validationResponse
	}

	async parseErrorsAsync(formData: Record<string, any>): Promise<FormValidationResponse> {
		const validationResponse: FormValidationResponse = { isValid: true, errors: {} }

		if (this.formFields) {
			const validationPromises = this.formFields.map(async (field) => {
				if (field) {
					const isHidden = field.getVisibility(formData).includes(field.name)
					const errors = await field.validateAsync(formData)
					if (!isHidden && errors.length > 0) {
						validationResponse.isValid = false
						validationResponse.errors[field.name] = errors
					}
				}
			})		

			return Promise.all(validationPromises).then(() => validationResponse)
		}

		return Promise.resolve(validationResponse)
	}

	parseVisibility(formData: Record<string, any>): Record<string, boolean> {
		const visibility: Record<string, boolean> = {}

		this.formFields.forEach((field) => {
			visibility[field.name] = true
		})

		this.formFields.forEach((field) => {
			if (field) {
				const hiddenFields = field.getVisibility(formData)
				hiddenFields.forEach((fieldName) => {
					visibility[fieldName] = false
				})
			}
		})

		return visibility
	}

	parseProcess(formData: Record<string, any>): Record<string, any> {
		let processedData: Record<string, any> = formData

		if (this.formFields) {
			this.formFields.forEach((field) => {
				processedData = field.process(processedData)
			})
		}

		return processedData
	}
}