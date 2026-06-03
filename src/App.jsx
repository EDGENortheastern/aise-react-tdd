import './App.css'
import { useState } from 'react'

function App() {
  const [name, setName] = useState('')
  const [greeting, setGreeting] = useState('')
  const handleGreet = () => {
    setGreeting(`Hello, ${name}!`)
  }
  console.log(name)
  return (
    <main>
      <label htmlFor="name">Name </label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        type="text"
        id="name"
      />
      <button onClick={handleGreet}>
        Greet
      </button>
      <p>{greeting}</p>
    </main>
  )
}

export default App
