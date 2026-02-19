import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import './Lockscreen.css'

function Lockscreen({ onUnlock }) {
  const [time, setTime] = useState(new Date())
  const [showHint, setShowHint] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const hintTimer = setTimeout(() => {
      setShowHint(false)
    }, 4000)
    return () => clearTimeout(hintTimer)
  }, [])

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    })
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <motion.div
      className="lockscreen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      onClick={onUnlock}
    >
      <div className="lockscreen-content">
        <motion.div
          className="time-display"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <h1 className="time">{formatTime(time)}</h1>
          <p className="date">{formatDate(time)}</p>
        </motion.div>

        <motion.div
          className="unlock-prompt"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="glass unlock-card">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2v20M2 12h20" />
            </svg>
            <p>Click anywhere to enter</p>
          </div>
        </motion.div>

        {showHint && (
          <motion.div
            className="zen-quote"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <p>"The quieter you become, the more you can hear."</p>
          </motion.div>
        )}
      </div>

      <div className="lockscreen-decoration">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>
    </motion.div>
  )
}

export default Lockscreen
