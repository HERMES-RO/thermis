import { add_task, delete_task, get_task_type_data, get_tasks, update_task } from "@/apis/tasks/tasks.api"
import type { tasksAPI_type, tasksType, updateTaskPlayload } from "@/types/tasks/tasks.type"
import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query"

export const GetTaskQuery = () =>{
    return queryOptions({
        queryKey:["get_tasks"],
        queryFn:get_tasks,
        
    })
}

export const AddTaskQuery = () =>{
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn:(value:tasksAPI_type) => add_task(value),
        onSettled:()=>queryClient.invalidateQueries({queryKey:["get_tasks"]}),
  })
  
}
export const GetTaskTypeQuery = ()=>{
    return queryOptions({
        queryKey:["get_task_type"],
        queryFn:get_task_type_data
    })
}

export const DeleteTaskQuery = ()=>{
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn:(taskId:string)=>delete_task(taskId),
        onSuccess: ()=>queryClient.invalidateQueries({queryKey:["get_tasks"]})
    })
}

export const useUpdateTask = ()=>{
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn:({taskId,values}:{
            taskId:string;
            values:updateTaskPlayload;
        })=>
update_task(taskId,values),
onMutate:()=>
    queryClient.cancelQueries({queryKey:["get_tasks"]}),
onSettled:()=>queryClient.invalidateQueries({queryKey:["get_tasks"]})

    })
}