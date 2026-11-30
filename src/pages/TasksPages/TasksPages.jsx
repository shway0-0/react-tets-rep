import Todo from "@/widgets/Todo"
import { TasksProvider } from "@/entities"
import { SearchProvider } from "../../entities/todo/model/SearchContext"


const TasksPages = () => {
    return (
        <TasksProvider>
            <SearchProvider>
                <Todo />
            </SearchProvider>
        </TasksProvider>

    )
}

export default TasksPages