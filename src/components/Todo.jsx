import { useState, useEffect, useRef, useCallback, useMemo } from "react"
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
      localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])

  
    const filteredTasks = useMemo(() => {
      const clearSearchQuery = searchQery.trim().toLocaleLowerCase()

      return clearSearchQuery.length > 0 
      ? tasks.filter(({title}) => title.toLocaleLowerCase().includes(clearSearchQuery))
      : null}, [searchQery, tasks])

    useEffect(() => {
      newTaskInputRef.current.focus()
    }, [])

    const doneTasks = useMemo(() => {
      return tasks.filter(({ isDone }) => isDone).length
    }, [tasks])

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
        done={doneTasks}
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