import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return

    const timer = setInterval(() => {
      setSeconds(prev => prev + 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [running])

  const formatTime = () => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60

    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
  }

  const reset = () => {
    setRunning(false)
    setSeconds(0)
  }

  return (
    <main className="container">
      <section className="card">
        <span className="tag">React useEffect</span>
        <h1>React Stopwatch</h1>
        <p>Track time with a simple React stopwatch.</p>

        <div className="timer">{formatTime()}</div>

        <div className="status">
          <span className={running ? 'dot active' : 'dot'}></span>
          {running ? 'Stopwatch Running' : 'Stopwatch Paused'}
        </div>

        <div className="controls">
          <button className="start" onClick={() => setRunning(true)} disabled={running}>
            Start
          </button>
          <button className="stop" onClick={() => setRunning(false)} disabled={!running}>
            Stop
          </button>
          <button className="reset" onClick={reset}>
            Reset
          </button>
        </div>

        <div className="info">
          <h3>How it works</h3>
          <p>useEffect starts a one-second interval when the stopwatch runs.</p>
          <p>clearInterval cleans up the timer when stopped or when the component updates.</p>
        </div>
      </section>
    </main>
  )
}

export default App
