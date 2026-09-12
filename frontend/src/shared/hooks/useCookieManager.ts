import type { UserData } from "@/features/user/types/UserData";
import { useCookies } from "react-cookie";
import type { CookieOptions } from "react-router-dom";

interface UseCookieWrapperReturn {
	cookies: Partial<CookieTypes>;
	setCookies: (name: keyof CookieTypes, value: any, options?: CookieOptions) => void;
	removeCookies: (name: keyof CookieTypes, options?: CookieOptions) => void;
}

interface CookieTypes {
	token: string | null
	user: UserData | null
}

export const useCookieManager = (): UseCookieWrapperReturn => {
	const [cookies, setCookies, removeCookies] = useCookies<keyof CookieTypes>(["token", "user"]);
	
	return {
		cookies, 
		setCookies: (name: keyof CookieTypes, value: any, options?: CookieOptions) => setCookies(name, value, options),
		removeCookies: (name: keyof CookieTypes, options?: CookieOptions) => removeCookies(name, options)
	}
}