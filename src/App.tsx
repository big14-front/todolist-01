import './App.css'
import {TodoListItem} from './TodoListItem'

function App() {
  const tasks1 = [
    {id:1,
    title:'HTML&CSS',
    isDone: true},

    {id:2,
    title: 'JS',
    isDone: true},

    {id:3,
    title: 'REACT',
    isDone: false},
  ];
  return (
    <div className="app">
      <TodoListItem title="What to learn" tasks={tasks1}/>
    </div>
  )
}

export default App
