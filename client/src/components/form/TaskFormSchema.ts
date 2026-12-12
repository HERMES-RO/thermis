import z from "zod/v3";

export const formSchema = z.object({
  task_name: z.string().nonempty("Please Enter Task Name"),
  description: z.string(),
  priority: z.string(),
  assignee_to: z.string().optional(),
  task_type: z.string().optional(),
});