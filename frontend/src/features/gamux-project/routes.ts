import type { RouteObject } from "react-router-dom";
import { StaticHeaderLayout } from "@shared/layouts";
import { lazy } from "react";

const GamuxProjectPage = lazy(() => import('./pages/GamuxProjectPage'))
const CreateGamuxProjectPage = lazy(() => import('./pages/CreateGamuxProjectPage'))

export const gamuxProjectRoutes:RouteObject[] = [ 
  {
    path: "/project",
    Component: StaticHeaderLayout,
    children: [
      {
        path: "/project/:projectId/:projectSlug",
        Component: GamuxProjectPage
      },
      {
        path: "/project/create",
        Component: CreateGamuxProjectPage
      }
    ]
  },
]