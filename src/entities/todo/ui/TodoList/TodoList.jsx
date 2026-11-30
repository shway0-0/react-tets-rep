import TodoItem from "../TodoItem/TodoItem"
import { memo, useContext, useMemo } from "react"
import { TasksContext } from "../../model/TasksContext"
import { SearchContext } from "../../model/SearchContext"

const TodoList = (props) => {

    const { tasks } = useContext(TasksContext)
    const { searchQery } = useContext(SearchContext)

    const {
      styles,
    } = props

    const filteredTasks = useMemo(() => {
      const query = searchQery.trim().toLocaleLowerCase()
      if (!query) {
        return null
      }
      return tasks.filter(({ title }) =>
        title.toLocaleLowerCase().includes(query))
    }, [tasks, searchQery])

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
            searchQery={searchQery}
          />
        ))}
      </ul>
    )
}

export default memo(TodoList)