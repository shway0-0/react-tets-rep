import TodoItem from "./TodoItem"
import { memo } from "react"

const TodoList = (props) => {

    const {
      tasks = [],
      filteredTasks,
      firstIncompleteTaskRef,
      firstIncompleteTaskId,
      onDeleteTaskButtonClick,
      onTaskCompleteChange
    } = props

    const hasTasks = tasks.length > 0
    const isEmptyFilteredTasks = filteredTasks?.length === 0 

    if (!hasTasks){
        return <div className="todo__empty-message">There are no task yet</div>
    }

    if (hasTasks && isEmptyFilteredTasks){
      return <div className="todo__empty-message">Tasks not found</div>
    }

    return (
        <ul className="todo__list">
        {(filteredTasks ?? tasks).map((task) => (
          <TodoItem 
            className='todo__item'
            key={task.id}
            id={task.id}
            title={task.title}
            isDone={task.isDone}
            ref={task.id === firstIncompleteTaskId ? firstIncompleteTaskRef : null}
            onDeleteTaskButtonClick = {onDeleteTaskButtonClick}
            onTaskCompleteChange = {onTaskCompleteChange}
          />
        ))}
      </ul>
    )
}

export default memo(TodoList)