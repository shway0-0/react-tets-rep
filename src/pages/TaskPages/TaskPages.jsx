import { useEffect, useState } from "react"
import tasksApi from "@/shared/api/tasksApi"

const TaskPages = (props) => {
    const {params} = props

    const taskId = params.id

    const [task, setTask] = useState(null)
    const [isLoading, setIsloading] = useState(true)
    const [hasError, setHasError] = useState(false)

    useEffect(() => {
        tasksApi.getById(taskId).then((taskData) => {
            setTask(taskData)
            setHasError(false)
        })
        .catch(() => {
            setHasError(true)
        })
        .finally(() => {
            setIsloading(false)
        })
    }, [])

    if (isLoading){
        return <div>Loading...</div>
    }

    if (hasError || task.error){
        return <div>Task not found 0_0</div>
    }

    return (
        <div>
            <h1>{task.title}</h1>
            <p>{task.isDone ? 'задача выполнена' : 'задача не выполнена'}</p>
        </div>
    )
}

export default TaskPages