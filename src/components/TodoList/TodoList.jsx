import TodoItem from "../TodoItem/TodoItem"
import { memo, useContext } from "react"
import { TasksContext } from "../../context/TasksContext"

const TodoList = (props) => {

    const {
      tasks,
      filteredTasks
    } = useContext(TasksContext)

    const {
      styles,
    } = props

    const hasTasks = tasks.length > 0
    const isEmptyFilteredTasks = filteredTasks?.length === 0 

    if (!hasTasks){
        return <div className={styles.emptyMessage}>There are no task yet</div>
    }

    if (hasTasks && isEmptyFilteredTasks){
      return <div className={styles.emptyMessage}>Tasks not found</div>
    }

    return (
        <ul className={styles.list}>
        {(filteredTasks ?? tasks).map((task) => (
          <TodoItem 
            className={styles.item}
            key={task.id}
            id={task.id}
            title={task.title}
            isDone={task.isDone}
          />
        ))}
      </ul>
    )
}

export default memo(TodoList)