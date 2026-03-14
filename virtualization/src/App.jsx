
import './App.css'
import Vt from './components/Vt'

function App() {
 
  const list = Array.from({length : 1000},  (_, index) => {
    return `ITem ${index}`
  })

  return (
    <>
      <Vt list={list} height={300} itemsHeight={30} />
    </>
  )
}

export default App
