import api from "@/shared/services/api";
import type { UserData } from "../types/UserData";
import type { ApiError } from "@/shared/types/ApiError";

interface GetUserByTokenResponse extends UserData {}

interface GetUserByTokenRequest {
	token: string;
}

export const getUserByToken = async (request: GetUserByTokenRequest): Promise<GetUserByTokenResponse | ApiError> => {
	const response = await api.get("/auth/profile", {
		headers: {
			Authorization: `Bearer ${request.token}`,
		},
	});
	return response.data;
}