interface ValidationFunction {
	callback: (formData: Record<string, any>) => boolean | Promise<boolean>
	errorMessage: string
	referenceFieldName?: string | undefined
}

interface VisibilityFunction {
	callback: (formData: Record<string, any>) => boolean
}

interface ProcessFunction {
	callback: (formData: Record<string, any>) => Record<string, any>
}

export class FormField {
	private validationFunctions: ValidationFunction[]
	private visibilityFunctions: VisibilityFunction[]
	private processFunctions: ProcessFunction[]

	public name: string
	public initialValue: any

	constructor() {
		this.validationFunctions = []
		this.visibilityFunctions = []
		this.processFunctions = []
		this.name = ""
	}

	static new(name: string, initialValue: any = ''): FormField {
		const field = new FormField()
		field.name = name
		field.initialValue = initialValue
		return field
	}

	equals(referenceField: string, message: string) {
		const newValidationFunction: ValidationFunction = {
			callback: (formData: Record<string, any>) => formData[this.name] === formData[referenceField],
			errorMessage: message
		}
		this.validationFunctions.push(newValidationFunction)
		return this
	}

	dependsOn(referenceField: string, expectedValue: any) {
		const newVisibilityFunction: VisibilityFunction = {
			callback: (formData: Record<string, any>) => formData[referenceField] === expectedValue
		}
		this.visibilityFunctions.push(newVisibilityFunction)
		return this
	}

	required(message: string = "Preencha este campo") {
		const newValidationFunction: ValidationFunction = {
			callback: (formData: Record<string, any>) => formData[this.name] !== undefined && formData[this.name] !== null && formData[this.name] !== "",
			errorMessage: message
		}
		this.validationFunctions.push(newValidationFunction)
		return this
	}

	min(value: number, message: string = "O valor deve ser maior ou igual a {0}") {
		const newValidationFunction: ValidationFunction = {
			callback: (formData: Record<string, any>) => typeof formData[this.name] === "number" && formData[this.name] >= value,
			errorMessage: message
		}
		this.validationFunctions.push(newValidationFunction)
		return this
	}

	minLength(value: number, message: string = "O campo deve conter no mínimo {0} caracteres"): FormField {
		const newValidationFunction: ValidationFunction = {
			callback: (formData: Record<string, any>) => typeof formData[this.name] === "string" && formData[this.name].length >= value,
			errorMessage: message
		}
		this.validationFunctions.push(newValidationFunction)
		return this
	}

	max(value: number, message: string = "O valor deve ser menor ou igual a {0}") {
		const newValidationFunction: ValidationFunction = {
			callback: (formData: Record<string, any>) => typeof formData[this.name] === "number" && formData[this.name] <= value,
			errorMessage: message
		}
		this.validationFunctions.push(newValidationFunction)
		return this
	}

	maxLength(value: number, message: string = "O campo deve conter no máximo {0} caracteres") {
		const newValidationFunction: ValidationFunction = {
			callback: (formData: Record<string, any>) => typeof formData[this.name] === "string" && formData[this.name].length <= value,
			errorMessage: message
		}
		this.validationFunctions.push(newValidationFunction)
		return this
	}

	email(message: string = "O campo deve ser um email válido") {
		const newValidationFunction: ValidationFunction = {
			callback: (formData: Record<string, any>) => typeof formData[this.name] === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData[this.name]),
			errorMessage: message
		}
		this.validationFunctions.push(newValidationFunction)
		return this
	}

	refine(callback: (formData: Record<string, any>) => boolean | Promise<boolean>, message: string) {
		const newValidationFunction: ValidationFunction = {
			callback: callback,
			errorMessage: message
		}
		this.validationFunctions.push(newValidationFunction)
		return this
	}

	ignore() {
		const newProcessFunction: ProcessFunction = {
			callback: (formData: Record<string, any>) => {
				const { [this.name]: _, ...rest } = formData
				return rest
			}
		}

		this.processFunctions.push(newProcessFunction)
		return this
	}

	changeName(newName: string) {
		const newProcessFunction: ProcessFunction = {
			callback: (formData: Record<string, any>) => {
				const { [this.name]: value, ...rest } = formData
				return { ...rest, [newName]: value }
			}
		}

		this.processFunctions.push(newProcessFunction)
		return this
	}

	select() {
		const newProcessFunction: ProcessFunction = {
			callback: (formData: Record<string, any>) => {
				const value = formData[this.name]
				return { ...formData, [this.name]: value?.value ?? value }
			}
		}
		this.processFunctions.push(newProcessFunction)
		return this
	}

	validate(formData: Record<string, any>): string[] {
		const errors: string[] = []

		for (const validateFunction of this.validationFunctions) {
			const isValid = validateFunction.callback(formData)
			if (!isValid) {
				errors.push(validateFunction.errorMessage)
			}
		}

		return errors
	}

	async validateAsync(formData: Record<string, any>): Promise<string[]> {
		const errors: string[] = []
		
		for (const validateFunction of this.validationFunctions) {
			const isValid = await validateFunction.callback(formData)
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
				hiddenFields.push(this.name)
			}
		}
		return hiddenFields
	}

	process(formData: Record<string, any>): Record<string, any> {
		let processedValue = formData
		for (const processFunction of this.processFunctions) {
			if (processFunction.callback) {
				processedValue = processFunction.callback(formData)
			}
		}
		return processedValue
	}
}