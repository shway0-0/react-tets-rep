import { useContext } from "react"
import Field from "@/shared/ui/Field"
import { SearchContext } from "@/entities"

const SearchTaskForm = (props) => {

    const {
      searchQery,
      setSearchQery
    } = useContext(SearchContext)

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