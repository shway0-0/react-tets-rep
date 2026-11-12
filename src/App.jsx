const userName = "jack"
const isLoggetIn = false

const App = () => {
  const tasks = ['погладить кота', 'сделать кофе']

  return (
    <>
      <h1 className="eshkere">to do list</h1>
      <p>{isLoggetIn ? `Hi, ${userName}`: 'Please log in'}</p>
      <ul>
        {tasks.map(task => <li key={task}>{task}</li>)}
      </ul>
    </>
  )
}


export default App