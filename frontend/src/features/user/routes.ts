import type { RouteObject } from "react-router-dom";
import { lazy } from "react";
import { StaticHeaderLayout } from "@/shared/layouts";

const LoginPage = lazy(() => import('./pages/LoginPage'))
const RegisterPage = lazy(() => import('./pages/RegisterPage'))

export const userRoutes:RouteObject[] = [ 
	{
		path: "/users",
		Component: StaticHeaderLayout,
		children: [
			{
				path: "/users/login",
				Component: LoginPage
			},
			{
				path: "/users/register",
				Component: RegisterPage
			}
		]
	},
]

