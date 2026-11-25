import { createContext } from "react";
import useTasks from "../hooks/useTask";
import useIncompleteTasksScroll from "../hooks/useIncompleteTaskScroll";


export const TasksContext = createContext({})

export const TasksProvider = (props) => {
    const {children} = props

    const {
        tasks,
        filteredTasks,
        deleteTask,
        deleteAllTasks,
        tjggleTaskComplete,
        newTaskTitle,
        setNewTaskTitle,
        searchQery,
        setSearchQery,
        newTaskInputRef,
        addTask,
        disappearingTaskId,
        appearingTaskId
    } = useTasks()

    const {
        firstIncompleteTaskRef,
        firstIncompleteTaskId

        } = useIncompleteTasksScroll(tasks)
        
    return (
        <TasksContext.Provider
      value={{
        tasks,
        filteredTasks,
        firstIncompleteTaskRef,
        firstIncompleteTaskId,
        deleteTask,
        deleteAllTasks,
        tjggleTaskComplete,
        newTaskTitle,
        setNewTaskTitle,
        searchQery,
        setSearchQery,
        newTaskInputRef,
        addTask,
        disappearingTaskId,
        appearingTaskId
      }}
    >
    {children}
    </TasksContext.Provider>
    )
}