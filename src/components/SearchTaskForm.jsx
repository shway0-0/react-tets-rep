import Field from "./Field"

const SearchTaskForm = (props) => {

    const {
      searchQery,
      setSearchQery
    } = props

    return (
      <form 
        className="todo__form"
        onSubmit={(event) => event.preventDefault()}
      >
        <Field
        className='todo__field' 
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