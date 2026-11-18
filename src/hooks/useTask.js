import { useState, useRef, useCallback, useEffect, useMemo } from "react";
import useTasksLocalStorage from "./useTasksLocalStorage";

const useTasks = () => {

    const {
        savedTasks,
        saveTasks
    } = useTasksLocalStorage()

        const [tasks, setTasks] = useState(savedTasks ?? [])
    
        const [newTaskTitle, setNewTaskTitle] = useState('')
        
        const [searchQery, setSearchQery] = useState('')
    
        const newTaskInputRef = useRef(null)
    
        const deleteAllTasks = useCallback(() => {
          const isConfirmed = confirm("Are you shure you want to delete all tasks?")
          if (isConfirmed){
            setTasks([])
          }
        }, [])
    
        const deleteTask = useCallback((taskId) => {
          setTasks(
            tasks.filter(task => task.id !== taskId)
          )
        }, [tasks])
    
        const tjggleTaskComplete = useCallback((taskId, isDone) => {
          setTasks(
            tasks.map(task => {
              if (task.id === taskId){
                return {...task, isDone}
              }
              return task
            })
          )
        }, [tasks])
    
        const addTask = useCallback(() => {
          if (newTaskTitle.trim().length > 0){
            const newTask = {
              id: crypto?.randomUUID() ?? Date.now().toString(),
              title: newTaskTitle,
              isDone: false
            }
    
            setTasks((prevState) => [...prevState, newTask])
            setNewTaskTitle('')
            setSearchQery('')
            newTaskInputRef.current.focus()
          }
        }, [newTaskTitle])
    
        useEffect(() => {
          saveTasks(tasks)
        }, [tasks])
      
        const filteredTasks = useMemo(() => {
          const clearSearchQuery = searchQery.trim().toLocaleLowerCase()
    
          return clearSearchQuery.length > 0 
          ? tasks.filter(({title}) => title.toLocaleLowerCase().includes(clearSearchQuery))
          : null}, [searchQery, tasks])
    
        useEffect(() => {
          newTaskInputRef.current.focus()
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