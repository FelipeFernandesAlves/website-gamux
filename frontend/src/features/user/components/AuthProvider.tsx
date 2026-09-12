import { useEffect, useState, type ReactElement } from "react"
import { AuthContext } from "../hooks/useAuthContext"
import { UserRole, type UserData } from "../types/UserData"
import { getUserByToken } from "../api/getUserByToken"
import { isApiError } from "@/shared/types/ApiError"
import { useCookieManager } from "@/shared/hooks/useCookieManager"
import type { CookieOptions } from "react-router-dom"
import api from "@/shared/services/api"

export const AuthProvider = ({ children }: { children: ReactElement }) => {
	const [ accessToken, setAccessToken ] = useState<string | null>(null)
	const [ user, setUser ] = useState<UserData | null>(null)
	const { cookies, setCookies, removeCookies } = useCookieManager()

	const handleCookies = () => {
		const options: CookieOptions = {
			path: "/",
			sameSite: "strict",
		 	expires: new Date(Date.now() + 604800000), // 7 Days from now
			maxAge: 604800,
		}

		if (accessToken) {
			setCookies("token", accessToken, options)
		} else {
			removeCookies("token", options)
		}

		if (user) {
			setCookies("user", user, options)
		} else {
			removeCookies("user", options)
		}
	}

	const login = (newToken: string) => {
		setAccessToken(newToken);
	};

	const logout = () => {
		setAccessToken(null);
		setUser(null)

		api.interceptors.request.use(
			function (config) {
				config.headers.Authorization = ""
				return config
			}
		)
		
		handleCookies()
	};

	useEffect(() => {
		const token = cookies.token
		if (!token) {
			logout()
			return
		} 
		setAccessToken(token)
	}, [])

	useEffect(() => {
		if (!accessToken) {
			return
		}

		const fetchUser = async () => {
			if (!accessToken) {
				return
			}

			const res = await getUserByToken({ 'token': accessToken })
			
			if (isApiError(res)) {
				logout()
				return	
			} 
			
			if (typeof res.role === 'string')
				res.role = UserRole[res.role]

			setUser(res)
			api.interceptors.request.use(
				function (config) {
					config.headers.Authorization = `Bearer ${accessToken}`;
				    return config;
				},
				function (error) {
					return Promise.reject(error)
				}
			)
			handleCookies()
		}
		fetchUser()
	}, [accessToken])

	return (
		<AuthContext.Provider value={{ accessToken, user, login, logout, isAuthenticated: !!accessToken }}>
			{children}
		</AuthContext.Provider>
	)
}