import AddTaskForm from "./AddTaskForm"
import SearchTaskForm from "./SearchTaskForm"
import TodoInfo from "./TodoInfo"
import TodoList from "./TodoList"

const Todo = () => {

    const tasks = [
      {id:'task-1', title: "купить мололко", isDone: false},
      {id:'task-2', title: "погладить кота", isDone: true}
    ]

    const deleteAllTasks = () => {
      console.log("удаляем все задачи")
    }

    const deleteTask = (taskId) => {
      console.log(taskId)
    }

    const tjggleTaskComplete = (taskId, isDone) => {
      console.log(isDone)
    }

    const filterTasks = (text) => {
      console.log(`поиск: ${text}`)
    }

    const addTask = () => {
      console.log("задача добавленна")
    }

    return (
    <div className="todo">
      <h1 className="todo__title">To Do List</h1>
      <AddTaskForm 
        addTask={addTask}
      />
      <SearchTaskForm 
        onSearchInput = {filterTasks}
      />
      <TodoInfo 
        total={tasks.length}
        done={tasks.filter(({ isDone }) => isDone).length}
        onDeleteAllButtonClick = {deleteAllTasks}
      />
      <TodoList 
        tasks={tasks}
        onDeleteTaskButtonClick = {deleteTask}
        onTaskCompleteChange = {tjggleTaskComplete}
      />
    </div>
    )
}

export default Todo