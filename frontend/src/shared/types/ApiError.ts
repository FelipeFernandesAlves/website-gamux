export interface ApiError {
	detail: string
	instance: string
	status: number
	title: string
	fields?: Record<string, string>
}

export const isApiError = (error: any): error is ApiError => {
	error = error as ApiError;
	return error !== undefined && error.status !== undefined && error.status !== 200;
}