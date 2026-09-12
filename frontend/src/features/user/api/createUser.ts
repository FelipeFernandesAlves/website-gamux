import api from "@/shared/services/api"
import type { AxiosResponse } from "axios"

export interface CreateUserRequest {
	username: string
	name: string
	email: string
	password: string
}

export interface CreateUserResponse {
	token: string
}

export const CreateUser = async (userData: CreateUserRequest): Promise<AxiosResponse<CreateUserResponse>> => {
	const response = await api.post("/auth/register", userData, {
		headers: {
			"Content-Type": "multipart/form-data"
		}
	})
	return response
}