import { useRef, useState } from 'react'

function App() {
  const [timer, setTimer] = useState(0)
  const [visibleStartButton, setVisibleStartButton] = useState(true)
  const timeRunning = useRef(null)

  const handleStart = () => {
    timeRunning.current = setInterval(() => {
      setTimer((previousTime) => {
        const latestTime = previousTime + 100
        return latestTime
      })
    }, 100)
    setVisibleStartButton(false)
  }

  const handleStop = () => {
    clearInterval(timeRunning.current)
    setTimer((previousTime) => {
      return previousTime
    })
    setVisibleStartButton(true)
  }

  const handleReset = () => {
    setTimer(0)
  }

  return (
    <>
      <style>{`
        body {
          margin: 0;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #0f1115;
          font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
          color: #f2f3f5;
        }

        h1 {
          text-align: center;
          margin: 48px 0 8px;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #666c7a;
        }

        p {
          text-align: center;
          margin: 0 0 28px;
          font-variant-numeric: tabular-nums;
          font-family: 'Courier New', monospace;
          font-size: 40px;
          font-weight: 700;
          color: #f2f3f5;
          letter-spacing: 0.02em;
        }

        button {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 46px;
          padding: 0 22px;
          border: none;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.02em;
          cursor: pointer;
          transition: filter 0.15s ease, transform 0.08s ease;
        }

        button:active {
          transform: scale(0.97);
        }

        button:hover {
          filter: brightness(1.1);
        }

        button:nth-of-type(1) {
          background: #2f7a52;
          color: #eafaf0;
        }

        button:nth-of-type(2) {
          background: #a13d3d;
          color: #fdecec;
        }

        button:nth-of-type(3) {
          background: #262a33;
          color: #b7bcc7;
        }
      `}</style>

      <h1>Stopwatch</h1>
      <p>
        Time: {Math.floor(timer / 60000)}:
        {Math.floor((timer % 60000) / 1000).toString().padStart(2, '0')}
      </p>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <button
          style={{ display: visibleStartButton ? 'flex' : 'none' }}
          onClick={handleStart}
        >
          Start
        </button>
        <button
          style={{ display: !visibleStartButton ? 'flex' : 'none' }}
          onClick={handleStop}
        >
          Stop
        </button>
        <button onClick={handleReset} style={{ marginLeft: '8px' }}>
          Reset
        </button>
      </div>
    </>
  )
}

export default App
