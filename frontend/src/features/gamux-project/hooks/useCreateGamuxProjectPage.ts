import type { FormSelectItem } from "@/shared/components/Select";
import { useCreateProject } from "./useCreateProject";
import type { CreateProjectRequest, CreateProjectResponse } from "../api/createProject";
import { useLocation, useNavigate } from "react-router-dom";

interface useCreateGamuxProjectPageReturn {
	onSubmit: (formContent: Record<string, any>) => Promise<any>
	fetchUsers: (query: string) => Promise<any>
	projectTypes: Array<FormSelectItem>
	projectStatus: Array<FormSelectItem>
}

export const useCreateGamuxProjectPage: () => useCreateGamuxProjectPageReturn = () => {
	const navigate = useNavigate();
	const location = useLocation();

	const onSucess = (response: CreateProjectResponse) => {
		navigate(`project/${response.projectData.id}`, { replace: true })
	}

	const { createProject } = useCreateProject(onSucess)
	const onSubmit = async (formContent: Record<string, any>) => {
		console.log(formContent);
		const returnData: Record<string, any> = { errors: {} }

		const res = await createProject(formContent as CreateProjectRequest);
		if (res && 'detail' in res) {
			returnData.errors = res.fields || { _global: res.detail };
		}

		return returnData
	}

	// Requisitar da api
	const fetchUsers = async (query: string): Promise<any> => {
		const BANCO_DE_DADOS = [
			{ id: "1", name: "Isael" },
			{ id: "2", name: "Terada" },
			{ id: "3", name: "Felipe" },
			{ id: "4", name: "Matheus" },
		];

		return new Promise((resolve) => {
			setTimeout(() => {
				const resultados = BANCO_DE_DADOS.filter((item) =>
					item.name.toLowerCase().includes(query.toLowerCase())
				);
				resolve(resultados);
			}, 500);
		});
	};

	// Requisitar da api
	const projectTypes: Array<FormSelectItem> = [
		{ id: "1", name: "Jogo", value: "JOGO", description: "Um software jogável" },
		{ id: "2", name: "Outro", value: "null" },
	]

	// Requisitar da api
	const projectStatus: Array<FormSelectItem> = [
		{ id: "1", name: "Em Desenvolvimento", value: "EM_PROGRESSO", description: "Ainda em processo de densenvolvimento." },
		{ id: "3", name: "Protótipo", value: "PROTOTIPO", description: "Em uma versão de teste, talvez será finalizado." },
		{ id: "2", name: "Finalizado", value: "FINALIZADO", description: "Esse projeto já está pronto." },
		{ id: "4", name: "Em Aberto", value: "EM_ABERTO", description: "É complicado..." },
	]

	return {
		onSubmit,
		fetchUsers,
		projectTypes,
		projectStatus
	}
}