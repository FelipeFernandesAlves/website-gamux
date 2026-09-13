import { useEffect, useState, type ReactElement } from "react"
import { AuthContext } from "../hooks/useAuthContext"
import { UserRole, type UserData } from "../types/UserData"
import { getUserByToken } from "../api/getUserByToken"
import { isApiError } from "@/shared/types/ApiError"
import { useCookieManager } from "@/shared/hooks/useCookieManager"
import type { CookieOptions } from "react-router-dom"
import api from "@/shared/services/api"

const COOKIE_OPTIONS: CookieOptions = {
    path: "/",
    sameSite: "strict",
    expires: new Date(Date.now() + 604800000), // 7 Dias
    maxAge: 604800,
}

export const AuthProvider = ({ children }: { children: ReactElement }) => {
    const [accessToken, setAccessToken] = useState<string | null>(null)
    const [user, setUser] = useState<UserData | null>(null)
    const { cookies, setCookies, removeCookies } = useCookieManager()

    const logout = () => {
        setAccessToken(null)
        setUser(null)
        delete api.defaults.headers.common["Authorization"]
        removeCookies("token", { path: "/" })
        removeCookies("user", { path: "/" })
    }

    const login = (newToken: string) => {
        setAccessToken(newToken)
        setCookies("token", newToken, COOKIE_OPTIONS)
    }

    useEffect(() => {
        if (cookies.token) {
            setAccessToken(cookies.token)
        }
    }, [])

    useEffect(() => {
        if (accessToken) {
            api.defaults.headers.common["Authorization"] = `Bearer ${accessToken}`
        } else {
            delete api.defaults.headers.common["Authorization"]
        }
    }, [accessToken])

    useEffect(() => {
        if (!accessToken) return

        const fetchUser = async () => {
            const res = await getUserByToken({ token: accessToken })
            
            if (isApiError(res)) {
                logout()
                return  
            } 
            
            if (typeof res.role === 'string') {
                res.role = UserRole[res.role as keyof typeof UserRole]
            }

            setUser(res)
            setCookies("user", res, COOKIE_OPTIONS)
        }

        fetchUser()
    }, [accessToken])

    return (
        <AuthContext.Provider value={{ accessToken, user, login, logout, isAuthenticated: !!accessToken }}>
            {children}
        </AuthContext.Provider>
    )
}