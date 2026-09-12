import type { FormOnSubmitReturn } from "@/shared/components/form/hooks/useFormComponent";
import { useLocation, useNavigate } from "react-router-dom";
import { type loginUserRequest, type loginUserResponse } from "../api/loginUser";
import { useLoginUser } from "./useLoginUser";
import { useAuthContext } from "./useAuthContext";
import { isApiError } from "@/shared/types/ApiError";

interface UseLoginPageReturn {
	onSubmit: (formContent: Record<string, any>) => Record<string, any> | Promise<Record<string, any>>
	handleLogin: (response: loginUserResponse) => void
}


export function useLoginPage(): UseLoginPageReturn {
	const { login } = useAuthContext()
	const navigate = useNavigate();
	const location = useLocation();

	const handleLogin = (response: loginUserResponse) => {
		const from = location.state?.from?.pathname || "/";
		navigate(from, { replace: true });
		login(response.token)
	}

	const { loginUser } = useLoginUser(handleLogin);
	const onSubmit = async (formContent: Record<string, any>): Promise<FormOnSubmitReturn> => {
		const returnData: FormOnSubmitReturn = { errors: {} }
		const res = await loginUser(formContent as loginUserRequest);

		if (isApiError(res)) {
			returnData.errors = res.fields || { _global: res.detail };
			returnData.errors = {...returnData.errors, _global: "Usuário ou senha inválidos"};
		}

		return returnData
	}

	return {
		onSubmit,
		handleLogin
	}
}