// import { useRef, useState } from 'react'

import Stopwatch from "./stopwatch.jsx"
import './index.css'

function App () {
  // const [time, setTime] = useState(0)
  // const intervalIdRef = useRef(null)
  // function handleStart () {

  //   intervalIdRef.current = setInterval(() => {
  //     setTime(time => time + 1)
  //   }, 1000)
  // }

  // function handleStop () {
  //   clearInterval(intervalIdRef.current);
    
  // }
  // function handleReset () {
  //   clearInterval(intervalIdRef.current)
  //   setTime(0)
  // }

  return (
    <>
    <Stopwatch/>
      {/* <h1>Stopwatch {time}</h1>
      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
      <button onClick={handleReset}>Reset</button> */}
    </>
  )
}

export default App
