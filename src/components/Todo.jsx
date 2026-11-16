import { useState, useEffect, useRef } from "react"
import AddTaskForm from "./AddTaskForm"
import SearchTaskForm from "./SearchTaskForm"
import TodoInfo from "./TodoInfo"
import TodoList from "./TodoList"
import Button from "./Button"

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

    const newTaskInputRef = useRef(null)

    const firstIncompleteTaskRef = useRef(null)
    const firstIncompleteTaskId = tasks.find(({isDone}) => !isDone)?.id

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
        newTaskInputRef.current.focus()
      }
    }

    useEffect(() => {
      localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])

    const clearSearchQuery = searchQery.trim().toLocaleLowerCase()
    const filteredTasks = clearSearchQuery.length > 0 
      ? tasks.filter(({title}) => title.toLocaleLowerCase().includes(clearSearchQuery))
      : null

    useEffect(() => {
      newTaskInputRef.current.focus()
    }, [])

    const renderCount = useRef(0)

    useEffect(() => {
      renderCount.current++
    })

    return (
    <div className="todo">
      <h1 className="todo__title">To Do List</h1>
      <AddTaskForm 
        addTask={addTask}
        newTaskTitle={newTaskTitle}
        setNewTaskTitle={setNewTaskTitle}
        newTaskInputRef={newTaskInputRef}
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
      <Button
        onClick={(() => firstIncompleteTaskRef.current?.scrollIntoView({behavior: 'smooth'}))}
      >
        Show first incomplete task
      </Button>
      <TodoList 
        tasks={tasks}
        filteredTasks={filteredTasks}
        firstIncompleteTaskRef={firstIncompleteTaskRef}
        firstIncompleteTaskId={firstIncompleteTaskId}
        onDeleteTaskButtonClick = {deleteTask}
        onTaskCompleteChange = {tjggleTaskComplete}
      />
    </div>
    )
}

export default Todo