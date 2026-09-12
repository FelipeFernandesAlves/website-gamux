import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CreateUser, type CreateUserRequest, type CreateUserResponse } from '../api/createUser';
import type { ApiError } from '@/shared/types/ApiError';
import { AxiosError } from 'axios';

export interface UseCreateUserReturn {
	createUser: (data: CreateUserRequest) => Promise<CreateUserResponse | ApiError>;
}

export const useCreateUser = (onSuccess: (response: CreateUserResponse) => void) => {
	const queryClient = useQueryClient();

	const mutation = useMutation({
		mutationFn: async (userData: CreateUserRequest): Promise<CreateUserResponse> => {
			const response = await CreateUser(userData);
			return response.data;
		},
		onSuccess: (response: CreateUserResponse) => {
			queryClient.invalidateQueries({ queryKey: ['users'] });
			onSuccess(response);
		},
	});

	/**
	   * Executa a criação do usuário aguardando o retorno da API.
	   * @returns Record<string, string> com os erros de cada campo, ou null se for bem-sucedido.
	*/
	const createUser: UseCreateUserReturn['createUser'] = async (data: CreateUserRequest) => {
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

	return { createUser };
};