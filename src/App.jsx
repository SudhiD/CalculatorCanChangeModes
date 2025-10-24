import './App.css'
import {FiSun,FiMoon} from "react-icons/fi";
import Calculator from './Calculator/Calculator'
import { useState } from 'react'

function App() {
const [mode,setMode] = useState(false)

  return (
    <div>
      <div>
        <button className='bg-gray-600 text-white dark:text-black dark:bg-white mb-4 ml-60 rounded-full' onClick={() =>{document.body.classList.toggle('dark'),setMode(!mode)}}>{mode ? <FiSun size={22}/> : <FiMoon size={22}/>}</button>
      </div>
      <Calculator/>
    </div>
  )
}

export default App
