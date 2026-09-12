import type { FormOnSubmitReturn } from "@/shared/components/form/hooks/useFormComponent";
import { type CreateUserRequest, type CreateUserResponse } from "../api/createUser";
import { useCreateUser } from "./useCreateUser";
import { useLoginPage } from "./useLoginPage";

interface UseRegisterPageReturn {
	onSubmit: (formContent: Record<string, any>) => Record<string, any> | Promise<Record<string, any>>
}

export function useRegisterPage(): UseRegisterPageReturn {
	const { handleLogin } = useLoginPage();

	const onRegisterSuccess = (response: CreateUserResponse) => {
		handleLogin(response)
	}

	const { createUser } = useCreateUser(onRegisterSuccess);

	const onSubmit = async (formContent: Record<string, any>): Promise<FormOnSubmitReturn> => {
		const returnData: FormOnSubmitReturn = { errors: {} }
		const res = await createUser(formContent as CreateUserRequest);
		
		if (res && 'detail' in res) {
			returnData.errors = res.fields || { _global: res.detail };
		}

		return returnData
	}

	return {
		onSubmit
	}
}