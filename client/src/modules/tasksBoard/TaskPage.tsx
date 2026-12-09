import AddtaskForm from "@/components/form/addtask.form";
import { TaskKanban } from "@/components/Kanban/Taskkanban";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Plus } from "lucide-react";

const TaskPage = () => {
  return (
    <>
      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-center justify-end">
        <Dialog>
        <div>
          <DialogTrigger
            render={
              <Button variant="outline" className="rounded-2xl bg-purple-500 text-white hover:bg-purple-600">
                <Plus /> Add Task
              </Button>
            }
            />
            </div>
          <DialogContent className="sm:max-w-sm rounded-lg" >
            <AddtaskForm />
          </DialogContent>
        </Dialog>
        </div>

        <TaskKanban />
      </div>
    </>
  );
};

export default TaskPage;
