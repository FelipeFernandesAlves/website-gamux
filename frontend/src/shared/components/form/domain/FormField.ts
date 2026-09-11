interface ValidationFunction {
	callback: (data: any, formData: Record<string, any>) => boolean | Promise<boolean>
	errorMessage: string
	referenceFieldName?: string | undefined
}

interface VisibilityFunction {
	callback: (formData: Record<string, any>) => boolean
	fieldName: string
}

export class FormField {
	private validationFunctions: ValidationFunction[]
	private visibilityFunctions: VisibilityFunction[]

	constructor() {
		this.validationFunctions = []
		this.visibilityFunctions = []
	}

	static new() {
		return new FormField()
	}

	equals(referenceField: string, message: string) {
		const newValidationFunction: ValidationFunction = {
			callback: (data: any, formData: Record<string, any>) => data === formData[referenceField],
			errorMessage: message
		}
		this.validationFunctions.push(newValidationFunction)
		return this
	}

	dependsOn(fieldName: string, referenceField: string, expectedValue: any) {
		const newVisibilityFunction: VisibilityFunction = {
			callback: (formData: Record<string, any>) => formData[referenceField] === expectedValue,
			fieldName: fieldName
		}
		this.visibilityFunctions.push(newVisibilityFunction)
		return this
	}

	required(message: string = "Preencha este campo") {
		const newValidationFunction: ValidationFunction = {
			callback: (data: any) => data !== undefined && data !== null && data !== "",
			errorMessage: message
		}
		this.validationFunctions.push(newValidationFunction)
		return this
	}

	min(value: number, message: string = "O valor deve ser maior ou igual a {0}") {
		const newValidationFunction: ValidationFunction = {
			callback: (data: any) => typeof data === "number" && data >= value,
			errorMessage: message
		}
		this.validationFunctions.push(newValidationFunction)
		return this
	}

	minLength(value: number, message: string = "O campo deve conter no mínimo {0} caracteres"): FormField {
		const newValidationFunction: ValidationFunction = {
			callback: (data: any) => typeof data === "string" && data.length >= value,
			errorMessage: message
		}
		this.validationFunctions.push(newValidationFunction)
		return this
	}

	max(value: number, message: string = "O valor deve ser menor ou igual a {0}") {
		const newValidationFunction: ValidationFunction = {
			callback: (data: any) => typeof data === "number" && data <= value,
			errorMessage: message
		}
		this.validationFunctions.push(newValidationFunction)
		return this
	}

	maxLength(value: number, message: string = "O campo deve conter no máximo {0} caracteres") {
		const newValidationFunction: ValidationFunction = {
			callback: (data: any) => typeof data === "string" && data.length <= value,
			errorMessage: message
		}
		this.validationFunctions.push(newValidationFunction)
		return this
	}

	email(message: string = "O campo deve ser um email válido") {
		const newValidationFunction: ValidationFunction = {
			callback: (data: any) => typeof data === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data),
			errorMessage: message
		}
		this.validationFunctions.push(newValidationFunction)
		return this
	}

	refine(callback: (data: any, formData: Record<string, any>) => boolean | Promise<boolean>, message: string) {
		const newValidationFunction: ValidationFunction = {
			callback: callback,
			errorMessage: message
		}
		this.validationFunctions.push(newValidationFunction)
		return this
	}

	validate(value: any, formData: Record<string, any>): string[] {
		const errors: string[] = []

		for (const validateFunction of this.validationFunctions) {
			const isValid = validateFunction.callback(value, formData)
			if (!isValid) {
				errors.push(validateFunction.errorMessage)
			}
		}

		return errors
	}

	async validateAsync(value: any, formData: Record<string, any>): Promise<string[]> {
		const errors: string[] = []
		
		for (const validateFunction of this.validationFunctions) {
			const isValid = await validateFunction.callback(value, formData)
			if (!isValid) {
				errors.push(validateFunction.errorMessage)
			}
		}

		return Promise.resolve(errors)
	}

	getVisibility(formData: Record<string, any>): string[] {
		const hiddenFields: string[] = []
		for (const visibilityFunction of this.visibilityFunctions) {
			const isVisible = visibilityFunction.callback(formData)
			if (!isVisible) {
				hiddenFields.push(visibilityFunction.fieldName)
			}
		}
		return hiddenFields
	}
}