import App from "@/App";
import { CoreAuthGaurd } from "@/middleware/mainAuth.middelware";
import TaskPage from "@/modules/tasksBoard/TaskPage";

export const Core_routers = { 
element:<CoreAuthGaurd/>,
children:
[
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "task",
        element: <TaskPage />,
      },
    ],
  },
]
}