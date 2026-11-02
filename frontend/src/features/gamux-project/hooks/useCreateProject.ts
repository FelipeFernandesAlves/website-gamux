import type { ApiError } from "@/shared/types/ApiError";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { CreateProject, type CreateProjectRequest, type CreateProjectResponse } from "../api/createProject";

export interface UseCreateProjectReturn {
	createProject: (data: CreateProjectRequest) => Promise<CreateProjectResponse | ApiError>;
}

export const useCreateProject = (onSuccess: (response: CreateProjectResponse) => void) => {
	const queryClient = useQueryClient();

	const mutation = useMutation({
		mutationFn: async (projectData: CreateProjectRequest): Promise<CreateProjectResponse> => {
			const response = await CreateProject(projectData);
			return response.data;
		},
		onSuccess: (response: CreateProjectResponse) => {
			queryClient.invalidateQueries({ queryKey: ['projects'] });
			onSuccess(response);
		},
	});

	/**
	   * Executa a criação do projeto aguardando o retorno da API.
	   * @returns Record<string, string> com os erros de cada campo, ou null se for bem-sucedido.
	*/
	const createProject: UseCreateProjectReturn['createProject'] = async (data: CreateProjectRequest) => {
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

	return { createProject };
};