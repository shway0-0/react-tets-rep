import { createContext, useMemo } from "react";
import useTasks from "./useTask";
import useIncompleteTasksScroll from "./useIncompleteTaskScroll";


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

    const value = useMemo(() => ({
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
        appearingTaskId,
        firstIncompleteTaskRef,
        firstIncompleteTaskId
    }), [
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
        appearingTaskId,
        firstIncompleteTaskRef,
        firstIncompleteTaskId
    ])
        
    return (
        <TasksContext.Provider value={value}>
            {children}
        </TasksContext.Provider>
    )
}