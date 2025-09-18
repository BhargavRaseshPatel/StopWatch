import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [timer, setTimer] = useState(0)
  const [visibleStartButton, setVisibleStartButton] = useState(true)
  const timeRunning = useRef(null);

  const handleStart = () => {
    timeRunning.current = setInterval(() => {
      setTimer((previousTime) => {
        const latestTime = previousTime + 100;
        return latestTime
      })
    }, 100);
    setVisibleStartButton(false)
  }

  const handleStop = () => {
    clearInterval(timeRunning.current)
    setTimer((previousTime) => { return previousTime })
    setVisibleStartButton(true)
  }

  const handleReset = () => {
    setTimer(0)
  }

  return (
    <>
      <h1>Stopwatch</h1>
      <p>Time: {(Math.floor(timer / 60000)).toString().padStart(2, '0')}:{(Math.floor((timer % 60000) / 1000)).toString().padStart(2, '0')}</p>
      <div style={{display : 'flex'}}>
      <button style={{ display: visibleStartButton ? 'flex' : 'none' }} onClick={handleStart}>Start</button>
      <button style={{ display: !visibleStartButton ? 'flex' : 'none' }} onClick={handleStop}>Stop</button>
      <button onClick={handleReset} style={{ marginLeft: '8px' }}>Reset</button>
      </div>
    </>
  )
}

export default App
