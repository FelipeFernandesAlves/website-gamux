import type { AxiosResponse } from "axios";
import api from "@/shared/services/api";
import type { GamuxProjectData } from "../types/GamuxProjectData";

export interface CreateProjectRequest {
	name: string
	description: string
	tags: string[]
	genres: string[]
	status: string
	type: string
	teamLeaderUsername: string
	teamMembersUsernames: string[]
	logo: File | null
}

export interface CreateProjectResponse {
	projectData: GamuxProjectData
}

export const CreateProject = async (projectData: CreateProjectRequest): Promise<AxiosResponse<CreateProjectResponse>> => {	
	const response = await api.post("/private/projects/add", projectData, {
		headers: {
			"Content-Type": "multipart/form-data"
		}
	})
	return response
}