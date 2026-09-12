import { useAuthContext } from "@/features/user/hooks/useAuthContext"
import { isRoleSufficient, UserRole, type UserData } from "@/features/user/types/UserData"
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react"
import { ChevronDownIcon } from "@heroicons/react/24/outline"
import { Link } from "react-router-dom"
import type { ClassNameValue } from "tailwind-merge"

interface UserMenuProps {
	user: UserData
}

interface UserMenuLink {
	label: string
	href: string
	role?: UserRole
}

interface UserMenuButton {
	label: string
	callback: () => void
	role?: UserRole
}

export const UserMenu: React.FC<UserMenuProps> = ({ user }) => {
	const { logout } = useAuthContext()

	const links: UserMenuLink[] = [
		{ label: "create project", href: "/project/create", role: UserRole.STAFF }
	]

	const buttons: UserMenuButton[] = [
		{ label: "logout", callback: logout}
	]

	const itemClassname: ClassNameValue = "group flex w-full cursor-pointer p-2 font-semibold transition-color duration-100 text-left capitalize hover:bg-primary/60 hover:text-secondary hover:font-bold"

	return (
		<Menu>
        	<MenuButton className='cursor-pointer outline-none'>
	            <ChevronDownIcon className='text-secondary size-6 [&>path]:stroke-3' />
	        </MenuButton>

			<MenuItems anchor="bottom end" className="absolute transform translate-y-2 z-100 mt-2 w-56 divide-y divide-gray-100 rounded-md bg-secondary shadow-lg ring-1 ring-black/5 focus:outline-none">
				{links.map((link) => {
					if (isRoleSufficient(user.role, link.role ?? UserRole.USER))
						return (
							<MenuItem key={link.label}>
								<Link to={link.href} className={itemClassname}>
									{link.label}
								</Link>
							</MenuItem>
						)
				})}
				{buttons.map((button) => {
					if (isRoleSufficient(user.role, button.role ?? UserRole.USER))
						return (
							<MenuItem key={button.label}>
								<button onClick={button.callback} className={itemClassname}>
									{button.label}
								</button>	
							</MenuItem>
						)
				})}
			</MenuItems>
		</Menu>
	)
}