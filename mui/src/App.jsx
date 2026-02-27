import { useState } from 'react'
import './App.css'
import Main from './components/Main'
import UI from './components/UI.JSX'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <UI />
    </>
  )
}

export default App
