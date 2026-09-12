export const UserRole = {
	ADMIN: 0,
	STAFF: 1,
	USER: 2,
}

export type UserRole = (typeof UserRole)[keyof typeof UserRole]

export interface UserData {
	role: UserRole
	username: string
	name: string
	email: string
	avatarUrl?: string
}

export const isRoleSufficient = (userRole: UserRole, requiredRole: UserRole): boolean => {
	return userRole.valueOf() <= requiredRole.valueOf();
}