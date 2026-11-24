import { useContext } from "react"
import Field from "../Field/Field"
import { TasksContext } from "../../context/TasksContext"

const SearchTaskForm = (props) => {

    const {
      searchQery,
      setSearchQery
    } = useContext(TasksContext)

    const {
      styles,
    } = props

    return (
      <form 
        className={styles.form}
        onSubmit={(event) => event.preventDefault()}
      >
        <Field
        className={styles.field} 
        label='Search task'
        id='search-task'
        type='search'
        value={searchQery}
        onInput={(event) => setSearchQery(event.target.value)}
        />
      </form>
    )
}

export default SearchTaskForm