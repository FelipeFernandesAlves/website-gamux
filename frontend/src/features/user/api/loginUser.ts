import api from "@/shared/services/api"
import type { AxiosResponse } from "axios"

export interface loginUserRequest {
	username: string
	password: string
}

export interface loginUserResponse {
	token: string
}

export const LoginUser = async (userData: loginUserRequest): Promise<AxiosResponse<loginUserResponse>> => {
	const response = await api.post("/auth/login", userData)
	return response
}