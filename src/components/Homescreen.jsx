import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Calculator from './apps/Calculator'
import Clock from './apps/Clock'
import Notes from './apps/Notes'
import Weather from './apps/Weather'
import './Homescreen.css'

const INITIAL_APPS = [
  {
    id: 'calculator',
    name: 'Calculator',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="8" y1="6" x2="16" y2="6" />
        <line x1="8" y1="10" x2="16" y2="10" />
        <line x1="8" y1="14" x2="16" y2="14" />
        <line x1="8" y1="18" x2="16" y2="18" />
      </svg>
    ),
    color: 'rgba(99, 102, 241, 0.3)'
  },
  {
    id: 'clock',
    name: 'Clock',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    color: 'rgba(168, 85, 247, 0.3)'
  },
  {
    id: 'notes',
    name: 'Notes',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="16" y2="17" />
      </svg>
    ),
    color: 'rgba(236, 72, 153, 0.3)'
  },
  {
    id: 'weather',
    name: 'Weather',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
      </svg>
    ),
    color: 'rgba(59, 130, 246, 0.3)'
  }
]

function Homescreen({ currentApp, onOpenApp, onCloseApp }) {
  const [time, setTime] = useState(new Date())
  const [apps, setApps] = useState(INITIAL_APPS)
  const [editMode, setEditMode] = useState(false)
  const [draggingId, setDraggingId] = useState(null)

  const longPressTimer = useRef(null)
  const pointerDownPos = useRef(null)
  const isDragging = useRef(false)
  const appsRef = useRef(apps)
  appsRef.current = apps

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (date) =>
    date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })

  const exitEditMode = () => {
    setEditMode(false)
    setDraggingId(null)
    isDragging.current = false
  }

  // ── Pointer-based drag (works with Framer Motion) ──────────────
  const handleAppPointerDown = (e, id) => {
    e.stopPropagation()
    pointerDownPos.current = { x: e.clientX, y: e.clientY }
    isDragging.current = false

    if (editMode) {
      // In edit mode: capture pointer and start drag tracking
      e.currentTarget.setPointerCapture(e.pointerId)
      setDraggingId(id)
      return
    }

    // Normal mode: start long-press timer to enter edit mode
    longPressTimer.current = setTimeout(() => {
      setEditMode(true)
      setDraggingId(id)
      isDragging.current = true
    }, 600)
  }

  const handleAppPointerMove = (e, id) => {
    if (!editMode || draggingId !== id) return
    isDragging.current = true

    // Release pointer capture temporarily to hit-test underlying elements
    try { e.currentTarget.releasePointerCapture(e.pointerId) } catch (_) {}

    // Find the element under the cursor
    const el = document.elementFromPoint(e.clientX, e.clientY)
    const targetItem = el?.closest('[data-appid]')
    const targetId = targetItem?.dataset?.appid

    if (targetId && targetId !== draggingId) {
      setApps(prev => {
        const from = prev.findIndex(a => a.id === draggingId)
        const to = prev.findIndex(a => a.id === targetId)
        if (from === -1 || to === -1) return prev
        const next = [...prev]
        next.splice(to, 0, next.splice(from, 1)[0])
        return next
      })
    }

    // Re-capture so we keep receiving events
    try { e.currentTarget.setPointerCapture(e.pointerId) } catch (_) {}
  }

  const handleAppPointerUp = (e, id) => {
    clearTimeout(longPressTimer.current)
    if (editMode) {
      setDraggingId(null)
      return
    }
    // Open app only if pointer didn't move much (tap, not drag)
    const moved = pointerDownPos.current
      ? Math.hypot(e.clientX - pointerDownPos.current.x, e.clientY - pointerDownPos.current.y)
      : 0
    if (moved < 8 && !isDragging.current) {
      onOpenApp(id)
    }
  }

  const handleAppPointerCancel = () => {
    clearTimeout(longPressTimer.current)
    setDraggingId(null)
    isDragging.current = false
  }

  // ── Click on background exits edit mode ───────────────────────
  const handleBackgroundClick = (e) => {
    if (editMode && e.target === e.currentTarget) exitEditMode()
  }

  const renderApp = () => {
    switch (currentApp) {
      case 'calculator': return <Calculator onClose={onCloseApp} />
      case 'clock':      return <Clock onClose={onCloseApp} />
      case 'notes':      return <Notes onClose={onCloseApp} />
      case 'weather':    return <Weather onClose={onCloseApp} />
      default:           return null
    }
  }

  return (
    <div className="homescreen" onClick={handleBackgroundClick}>
      {/* Status bar */}
      <motion.div
        className="status-bar glass"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="status-left">
          <h2 className="os-name">Zen OS</h2>
        </div>
        <div className="status-center">
          <span className="status-time">{formatTime(time)}</span>
        </div>
        <div className="status-right">
          <div className="status-icons">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </div>
        </div>
      </motion.div>

      {/* Edit mode hint */}
      <AnimatePresence>
        {editMode && (
          <motion.div
            className="edit-mode-hint glass"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
          >
            <span>Drag to rearrange</span>
            <button className="done-btn" onClick={(e) => { e.stopPropagation(); exitEditMode() }}>Done</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* App Grid */}
      <div className="app-grid-container">
        <div className="app-grid">
          {apps.map((app) => (
            <motion.div
              key={app.id}
              data-appid={app.id}
              className={`app-item${editMode ? ' edit-mode' : ''}${draggingId === app.id ? ' dragging' : ''}`}
              style={{ '--app-color': app.color, touchAction: 'none' }}
              animate={editMode
                ? { rotate: [0, -2, 2, -2, 0], scale: draggingId === app.id ? 1.12 : 1 }
                : { rotate: 0, scale: 1 }
              }
              transition={editMode
                ? { rotate: { repeat: Infinity, duration: 0.45, ease: 'easeInOut' }, scale: { duration: 0.15 } }
                : { duration: 0.2 }
              }
              whileHover={!editMode ? { scale: 1.05 } : {}}
              whileTap={!editMode ? { scale: 0.95 } : {}}
              onPointerDown={(e) => handleAppPointerDown(e, app.id)}
              onPointerMove={(e) => handleAppPointerMove(e, app.id)}
              onPointerUp={(e) => handleAppPointerUp(e, app.id)}
              onPointerCancel={handleAppPointerCancel}
            >
              <div className="app-icon glass">
                {app.icon}
              </div>
              <span className="app-name">{app.name}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Dock */}
      <motion.div
        className="dock glass"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <div className="dock-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </div>
        <div className="dock-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </div>
        <div className="dock-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="7" width="20" height="14" rx="2" />
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          </svg>
        </div>
      </motion.div>

      {/* App Window */}
      <AnimatePresence>
        {currentApp && renderApp()}
      </AnimatePresence>
    </div>
  )
}

export default Homescreen
