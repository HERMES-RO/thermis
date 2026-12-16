import Login from "@/auth/login";
import GuestGaurd from "@/middleware/guestAuth.middelware";
import type { RouteObject } from "react-router-dom";
export const Guest_routers:RouteObject = {
  element:<GuestGaurd/>,
  children:[
  {
    path: "/login",
    element: <Login />,
  },
]
}
