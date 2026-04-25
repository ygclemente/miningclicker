import { useState } from 'react'


import './App.css'
import HomePage from './components/HomePage'
import GameView from './components/GameView'
import Store from './components/Store'
import Settings from './components/Settings'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <HomePage/>
      <GameView/>
      <Store/>
      <Settings/>
</>
  )
}

export default App
