 import { app_axios_interface } from "@/axios/axiosInstance";
import type {
  tasksAPI_type,
  tasksType,
  updateTaskPlayload,
} from "@/types/tasks/tasks.type";

const task_base_url = "task_board";
type ApiEnvelop<T> = {message:string; data:T};

export const get_tasks = async ():Promise<tasksAPI_type[]> => {
    const tasks_list_response = await app_axios_interface.get<ApiEnvelop<tasksAPI_type[]>>(
      `${task_base_url}`,
    );

    return tasks_list_response.data.data;
};

export const add_task = async (values: tasksAPI_type):Promise<void> => {

 await app_axios_interface.post(`${task_base_url}/create`, values);

};

export const get_task_type_data = async ():Promise<tasksType[]> => {
    const task_type_list = await app_axios_interface.get<ApiEnvelop<tasksType[]>>(
      `${task_base_url}/task_type`,
    );

    return task_type_list.data.data  ;

};

export const update_task = async (
  task_id: string,
  value: updateTaskPlayload,
) => {
    const update_task = await app_axios_interface.patch(
      `${task_base_url}/update/tasks/${task_id}`,
      value,
    );

    return  update_task.data;

};

export const delete_task = async (taskid: string):Promise<void> => {
    await app_axios_interface.delete(`${task_base_url}/delete_task/${taskid}`);
};
