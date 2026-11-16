import { useState, useEffect } from "react"
import AddTaskForm from "./AddTaskForm"
import SearchTaskForm from "./SearchTaskForm"
import TodoInfo from "./TodoInfo"
import TodoList from "./TodoList"

const Todo = () => {

    const [tasks, setTasks] = useState(() => {
      const saveTasks = localStorage.getItem('tasks')

      if (saveTasks){
        return JSON.parse(saveTasks)
      }
      return []
    })

    const [newTaskTitle, setNewTaskTitle] = useState('')

    const [searchQery, setSearchQery] = useState('')

    const deleteAllTasks = () => {
      const isConfirmed = confirm("Are you shure you want to delete all tasks?")
      if (isConfirmed){
        setTasks([])
      }
    }

    const deleteTask = (taskId) => {
      setTasks(
        tasks.filter(task => task.id !== taskId)
      )
    }

    const tjggleTaskComplete = (taskId, isDone) => {
      setTasks(
        tasks.map(task => {
          if (task.id === taskId){
            return {...task, isDone}
          }
          return task
        })
      )
    }

    const addTask = () => {
      if (newTaskTitle.trim().length > 0){
        const newTask = {
          id: crypto?.randomUUID() ?? Date.now().toString(),
          title: newTaskTitle,
          isDone: false
        }

        setTasks([...tasks, newTask])
        setNewTaskTitle('')
        setSearchQery('')
      }
    }

    useEffect(() => {
      localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])

    const clearSearchQuery = searchQery.trim().toLocaleLowerCase()
    const filteredTasks = clearSearchQuery.length > 0 
      ? tasks.filter(({title}) => title.toLocaleLowerCase().includes(clearSearchQuery))
      : null

    return (
    <div className="todo">
      <h1 className="todo__title">To Do List</h1>
      <AddTaskForm 
        addTask={addTask}
        newTaskTitle={newTaskTitle}
        setNewTaskTitle={setNewTaskTitle}
      />
      <SearchTaskForm 
        searchQery={searchQery}
        setSearchQery={setSearchQery}
      />
      <TodoInfo 
        total={tasks.length}
        done={tasks.filter(({ isDone }) => isDone).length}
        onDeleteAllButtonClick = {deleteAllTasks}
      />
      <TodoList 
        tasks={tasks}
        filteredTasks={filteredTasks}
        onDeleteTaskButtonClick = {deleteTask}
        onTaskCompleteChange = {tjggleTaskComplete}
      />
    </div>
    )
}

export default Todo