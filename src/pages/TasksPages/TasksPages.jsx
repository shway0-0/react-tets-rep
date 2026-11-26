import Todo from "@/widgets/Todo"
import { TasksProvider } from "@/entities"


const TasksPages = () => {
    return (
        <TasksProvider>
            <Todo />
        </TasksProvider>

    )
}

export default TasksPages