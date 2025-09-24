import './App.css'
import Navbar from './components/Navbar/Navbar'
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers'
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers'
import { Suspense } from 'react'

const playersPromise = fetch("/players.json")
.then((res)=>res.json())


function App() {
 

  return (
    <>
    <Navbar/>
    <Suspense fallback={<span className="loading loading-ball loading-xl"></span>
}>
    <AvailablePlayers playersPromise={playersPromise}  ></AvailablePlayers>
      
    </Suspense>
    <SelectedPlayers/>
    </>
  )
}

export default App
