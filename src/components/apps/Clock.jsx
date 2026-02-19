import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import './AppWindow.css'

function Clock({ onClose }) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const hours = time.getHours()
  const minutes = time.getMinutes()
  const seconds = time.getSeconds()

  const hourAngle = ((hours % 12) + minutes / 60) * 30
  const minuteAngle = (minutes + seconds / 60) * 6
  const secondAngle = seconds * 6

  const formatTime = () => {
    return time.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    })
  }

  const formatDate = () => {
    return time.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <motion.div
      className="app-window"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      transition={{ type: 'spring', damping: 25 }}
    >
      <div className="app-window-inner glass-strong">
        <div className="app-header">
          <div className="app-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
            </svg>
            <span>Clock</span>
          </div>
          <button className="close-btn" onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="clock-body">
          <div className="analog-clock">
            <svg viewBox="0 0 200 200" className="clock-face">
              <circle cx="100" cy="100" r="95" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" strokeWidth="2"/>
              
              {/* Hour markers */}
              {[...Array(12)].map((_, i) => {
                const angle = (i * 30 - 90) * (Math.PI / 180)
                const x1 = 100 + 85 * Math.cos(angle)
                const y1 = 100 + 85 * Math.sin(angle)
                const x2 = 100 + 75 * Math.cos(angle)
                const y2 = 100 + 75 * Math.sin(angle)
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="2"
                  />
                )
              })}

              {/* Hour hand */}
              <line
                x1="100"
                y1="100"
                x2={100 + 40 * Math.sin(hourAngle * Math.PI / 180)}
                y2={100 - 40 * Math.cos(hourAngle * Math.PI / 180)}
                stroke="rgba(232, 213, 196, 0.9)"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Minute hand */}
              <line
                x1="100"
                y1="100"
                x2={100 + 60 * Math.sin(minuteAngle * Math.PI / 180)}
                y2={100 - 60 * Math.cos(minuteAngle * Math.PI / 180)}
                stroke="rgba(232, 213, 196, 0.9)"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Second hand */}
              <line
                x1="100"
                y1="100"
                x2={100 + 70 * Math.sin(secondAngle * Math.PI / 180)}
                y2={100 - 70 * Math.cos(secondAngle * Math.PI / 180)}
                stroke="rgba(168, 85, 247, 0.8)"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Center dot */}
              <circle cx="100" cy="100" r="5" fill="rgba(232, 213, 196, 0.9)" />
            </svg>
          </div>

          <div className="digital-time">
            <div className="time-display-large">{formatTime()}</div>
            <div className="date-display">{formatDate()}</div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Clock
