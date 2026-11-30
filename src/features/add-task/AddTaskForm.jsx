import Field from "@/shared/ui/Field"
import Button from "@/shared/ui/Button"
import { useContext, useState } from "react"
import { TasksContext } from "@/entities"

const AddTaskForm = (props) => {

    const {
      addTask,
      newTaskInputRef,
    } = useContext(TasksContext)

    const {
      styles,
    } = props

    const [newTaskTitle, setNewTaskTitle] = useState('')

    const clearNewTaskTitle = newTaskTitle.trim()
    const isNewTaskTitleEmpty = clearNewTaskTitle.length === 0

    const error = isNewTaskTitleEmpty && newTaskTitle.length > 0 ? 'The task cannot be empty' : ''

    const onSubmit = (event) => {
      event.preventDefault()
      if (!isNewTaskTitleEmpty){
        addTask(clearNewTaskTitle, 
          () => {
            setNewTaskTitle('')
          }
        )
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