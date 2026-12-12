import { useUpdateTask } from "@/hooks/useTasks";
import type { tasksAPI_type, updateTaskPlayload } from "@/types/tasks/tasks.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "../ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Input } from "../ui/input";
import { formSchema } from "./TaskFormSchema";

const UpdateTaskForm = ({task}:{task:tasksAPI_type})=>{

    const updateTask = useUpdateTask();

  const initaial_from = useForm<tasksAPI_type>({
    resolver: zodResolver(formSchema),
    defaultValues: {
     task_name: task.task_name ?? "",
      description: task.description ?? "",
      priority: task.priority ?? "high",
      assignee_to: task.assignee_to ?? "",
      task_type: task.task_type?.id ?? "",
    },
  });

  const Submit_task = async (values:updateTaskPlayload) => {
 if(!task.id) return;

    updateTask.mutate({taskId:task.id,values}, {onError:(error)=>console.log(error),onSuccess:()=>initaial_from.reset()})

    if(updateTask.isPending){
      return <div>Loding...</div>
    }
  };
  return (
    <Form {...initaial_from} >
      <form onSubmit={initaial_from.handleSubmit(Submit_task)} className="flex flex-col gap-3">
        <FormField
          control={initaial_from.control}
          name="task_name"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="text-left text-sm">Task Name</FormLabel>
              <FormControl itemType="text">
                <Input placeholder="Task Name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={initaial_from.control}
          name="description"
          render={({ field }) => (
            <FormItem className="flex flex-col gap-1">
              <FormLabel className="text-left text-sm" >Description</FormLabel>
              <FormControl itemType="text">
                <Input placeholder="description" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={initaial_from.control}
          name="priority"
          render={({ field }) => (
            <FormItem className="flex flex-col gap-1">
              <FormLabel className="text-left text-sm">Priority</FormLabel>
              <FormControl className="rounded-lg bg-gray">
               <select {...field} className="h-9 px-2" >
                <option value='high'>High</option>
                <option value='medium'>Medium</option>
                <option value='low'>Low</option>
                

               </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* <FormField
          control={initaial_from.control}
          name="task_type"
          render={({ field }) => (
            <FormItem className="flex flex-col gap-1">
              <FormLabel className="text-left text-sm">task_type</FormLabel>
              <FormControl>
                <Input placeholder="task_type" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        /> */}
        {/* <FormField
          control={initaial_from.control}
          name="status"
          render={({ field }) => (
            <FormItem className="flex flex-col gap-1">
              <FormLabel className="text-left text-sm">status</FormLabel>
              <FormControl>
                <Input placeholder="status" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        /> */}

        <Button type="submit" disabled={updateTask.isPending} className="mt-4 rounded-lg"> Update </Button>
      </form>
    </Form>
  );
}

export default UpdateTaskForm;