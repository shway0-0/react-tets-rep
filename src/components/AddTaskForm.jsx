import Field from "./Field"
import Button from "./Button"
import { useContext, useState } from "react"
import { TasksContext } from "../context/TasksContext"

const AddTaskForm = () => {

    const {
      addTask,
      newTaskTitle,
      setNewTaskTitle,
      newTaskInputRef
    } = useContext(TasksContext)

    const [error, setEror] = useState('')

    const onSubmit = (event) => {
      event.preventDefault()
      if (!isNewTaskTitleEmpty){
        addTask(clearNewTaskTitle)
      }
    }

    const onInput = (event) => {
      const {value} = event.target
      const clearValue = value.trim()
      const hasOnlySpaced = value.length > 0 && clearValue.length === 0

      setNewTaskTitle(value)
      setEror(hasOnlySpaced ? 'The task cannot be empty' : '')
    }

    const clearNewTaskTitle = newTaskTitle.trim()
    const isNewTaskTitleEmpty = clearNewTaskTitle.length === 0

    return (
      <form className="todo__form" onSubmit={onSubmit}>
        <Field 
          className='todo__field'
          label='New task title'
          id='new-task'
          value={newTaskTitle}
          error={error}
          onInput={onInput}
          ref={newTaskInputRef}
        />
        <Button
          type='sybmit'
          isDisablet={isNewTaskTitleEmpty}
        >
          Add
        </Button>
      </form>
    )
}

export default AddTaskForm