import { useState, useRef, useCallback, useEffect, useMemo } from "react";
import tasksApi from "../api/tasksApi";

const useTasks = () => {

        const [tasks, setTasks] = useState([])
    
        const [newTaskTitle, setNewTaskTitle] = useState('')
        
        const [searchQery, setSearchQery] = useState('')
    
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
                setTasks(
                    tasks.filter(task => task.id !== taskId)
                )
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
        addTask
    }

}

export default useTasks 