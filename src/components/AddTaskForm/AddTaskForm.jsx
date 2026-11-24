import Field from "../Field/Field"
import Button from "../Button/Button"
import { useContext } from "react"
import { TasksContext } from "../../context/TasksContext"

const AddTaskForm = (props) => {

    const {
      addTask,
      newTaskTitle,
      setNewTaskTitle,
      newTaskInputRef,
    } = useContext(TasksContext)

    const {
      styles,
    } = props

    const clearNewTaskTitle = newTaskTitle.trim()
    const isNewTaskTitleEmpty = clearNewTaskTitle.length === 0

    const error = isNewTaskTitleEmpty && newTaskTitle.length > 0 ? 'The task cannot be empty' : ''

    const onSubmit = (event) => {
      event.preventDefault()
      if (!isNewTaskTitleEmpty){
        addTask(clearNewTaskTitle)
      }
    }

    const onInput = (event) => {
      const {value} = event.target

      setNewTaskTitle(value)
    }

    return (
      <form className={styles.form} onSubmit={onSubmit}>
        <Field 
          className={styles.field}
          label='New task title'
          id='new-task'
          value={newTaskTitle}
          error={error}
          onInput={onInput}
          ref={newTaskInputRef}
        />
        <Button
          type='submit'
          isDisablet={isNewTaskTitleEmpty}
        >
          Add
        </Button>
      </form>
    )
}

export default AddTaskForm