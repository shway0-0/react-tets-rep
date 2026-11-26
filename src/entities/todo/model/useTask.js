import { useState, useRef, useCallback, useEffect, useMemo } from "react";
import tasksApi from "@/shared/api/tasksApi";

const useTasks = () => {

        const [tasks, setTasks] = useState([])
    
        const [newTaskTitle, setNewTaskTitle] = useState('')
        
        const [searchQery, setSearchQery] = useState('')

        const [disappearingTaskId, setDisappearingTaskId] = useState(null)

        const [appearingTaskId, setAppearingTaskId] = useState(null)
    
        const newTaskInputRef = useRef(null)
    
        const deleteAllTasks = useCallback(() => {
          const isConfirmed = confirm("Are you shure you want to delete all tasks?")
          if (isConfirmed){
            tasksApi.deleteAll(tasks)
                .then(() => setTasks([]))
          }
        }, [tasks])
    
        const deleteTask = useCallback((taskId) => {
          tasksApi.delete(taskId)
            .then(() => {
                setDisappearingTaskId(taskId)
                setTimeout(() => {
                    setTasks(
                        tasks.filter(task => task.id !== taskId)
                    )
                    setDisappearingTaskId(null)
                }, 400);
            })
        }, [tasks])
    
        const tjggleTaskComplete = useCallback((taskId, isDone) => {
          tasksApi.toggleComplete(taskId, isDone)
            .then(() => {
                setTasks(
                    tasks.map(task => {
                        if (task.id === taskId){
                            return {...task, isDone}
                        }
                    return task
                    })
                )
            })
        }, [tasks])
    
        const addTask = useCallback((title) => {
        
            const newTask = {
              title,
              isDone: false
            }

            tasksApi.add(newTask)
                .then((addedTask) => {
                    setTasks((prevState) => [...prevState, addedTask])
                    setNewTaskTitle('')
                    setSearchQery('')
                    newTaskInputRef.current.focus()
                    setAppearingTaskId(addedTask.id)
                    setTimeout(() => {
                        setAppearingTaskId(null)
                    }, 400);
                })
        }, [])

        const filteredTasks = useMemo(() => {
          const clearSearchQuery = searchQery.trim().toLocaleLowerCase()
    
          return clearSearchQuery.length > 0 
          ? tasks.filter(({title}) => title.toLocaleLowerCase().includes(clearSearchQuery))
          : null}, [searchQery, tasks])
    
        useEffect(() => {
          newTaskInputRef.current.focus()

          tasksApi.getAll().then(setTasks)
        }, [])       


    
    return {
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
    }

}

export default useTasks 