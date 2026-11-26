import Router from "./routing"
import TasksPages from "@/pages/TasksPages"
import TaskPages from "@/pages/TaskPages"
import './styles'

const App = () => {
  const routes = {
    '/': TasksPages,
    '/tasks/:id': TaskPages,
    '*': () => <div>404 page not found</div>
    }

  return (
    <Router routes={routes} />
  )
}

export default App
