import { useAuthContext } from "@/features/user/hooks/useAuthContext"
import { isRoleSufficient, type UserRole } from "@/features/user/types/UserData"
import { Navigate, useLocation } from "react-router-dom"

interface ProtectedRouteProps {
	sufficientRole: UserRole
	redirectPath?: string
  	children?: React.ReactNode
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ sufficientRole, children, redirectPath = "/users/login" }) => {
	const { user } = useAuthContext()
	const location = useLocation()

	if (!user || !isRoleSufficient(user.role, sufficientRole)) {
		return <Navigate to={redirectPath} state={{ from: location }} replace />
	}
	
	return (
		<>
			{children}
		</>
	)
}