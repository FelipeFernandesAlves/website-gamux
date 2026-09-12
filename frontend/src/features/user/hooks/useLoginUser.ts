import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { ApiError } from '@/shared/types/ApiError';
import { AxiosError } from 'axios';
import { LoginUser, type loginUserRequest, type loginUserResponse } from '../api/loginUser';

export interface UseLoginUserReturn {
	loginUser: (data: loginUserRequest) => Promise<loginUserResponse | ApiError>;
}

export const useLoginUser = (onSuccessCallback: (response: loginUserResponse) => void) => {
	const queryClient = useQueryClient();

	const mutation = useMutation({
		mutationFn: async (userData: loginUserRequest): Promise<loginUserResponse> => {
			const response = await LoginUser(userData);
			return response.data;
		},
		onSuccess: (response: loginUserResponse) => {
			queryClient.invalidateQueries({ queryKey: ['users'] });
			onSuccessCallback(response);
		},
	});

	/**
	   * Executa a criação do usuário aguardando o retorno da API.
	   * @returns Record<string, string> com os erros de cada campo, ou null se for bem-sucedido.
	*/
	const loginUser: UseLoginUserReturn['loginUser'] = async (data: loginUserRequest) => {
		try {
			return await mutation.mutateAsync(data);
		} catch (error) {
			if (error instanceof AxiosError) {
				const apiError = error.response?.data as ApiError;
				return apiError;
			}
			return error as ApiError;
		}
	};

	return { loginUser };
};