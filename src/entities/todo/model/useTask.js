import { useState, useRef, useCallback, useEffect, useReducer } from "react";
import tasksApi from "@/shared/api/tasksApi";

const tasksReducer = (state, action) => {
    switch(action.type){
        case 'SET_ALL': {
            return Array.isArray(action.tasks) ? action.tasks : state
        }
        case 'ADD': {
            return [...state, action.task]
        }
        case 'TOGGLE_COMPLETE': {
            const {id, isDone} = action

            return state.map((task) => {
                return task.id === id ? {...task, isDone} : task
            })
        }
        case 'DELETE': {
            return state.filter((task) => task.id !== action.id)
        }
        case 'DELETE_ALL': {
            return []
        }
        default: {
            return state
        }
    }
}

const useTasks = () => {

        const [tasks, dispatch] = useReducer(tasksReducer, [])

        const [disappearingTaskId, setDisappearingTaskId] = useState(null)

        const [appearingTaskId, setAppearingTaskId] = useState(null)
    
        const newTaskInputRef = useRef(null)
    
        const deleteAllTasks = useCallback(() => {
          const isConfirmed = confirm("Are you shure you want to delete all tasks?")
          if (isConfirmed){
            tasksApi.deleteAll(tasks)
                .then(() => dispatch({type: 'DELETE_ALL'}))
          }
        }, [tasks])
    
        const deleteTask = useCallback((taskId) => {
          tasksApi.delete(taskId)
            .then(() => {
                setDisappearingTaskId(taskId)
                setTimeout(() => {
                    dispatch({type: 'DELETE', id: taskId})
                    setDisappearingTaskId(null)
                }, 400);
            })
        }, [])
    
        const tjggleTaskComplete = useCallback((taskId, isDone) => {
          tasksApi.toggleComplete(taskId, isDone)
            .then(() => {
                dispatch({type: 'TOGGLE_COMPLETE', id: taskId, isDone: isDone})
            })
        }, [])
    
        const addTask = useCallback((title, callbackAfterAdding) => {
        
            const newTask = {
              title,
              isDone: false
            }

            tasksApi.add(newTask)
                .then((addedTask) => {
                    dispatch({type: 'ADD', task: addedTask})
                    callbackAfterAdding()
                    newTaskInputRef.current.focus()
                    setAppearingTaskId(addedTask.id)
                    setTimeout(() => {
                        setAppearingTaskId(null)
                    }, 400);
                })
        }, [])

        useEffect(() => {
          newTaskInputRef.current.focus()

          tasksApi.getAll().then((serverTasks) => dispatch({type: 'SET_ALL', tasks: serverTasks}))
        }, [])       


    
    return {
        tasks,
        deleteTask,
        deleteAllTasks,
        tjggleTaskComplete,

        newTaskInputRef,
        addTask,
        disappearingTaskId,
        appearingTaskId
    }

}

export default useTasks 