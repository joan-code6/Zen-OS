import { useState } from 'react'
import { motion } from 'framer-motion'
import './AppWindow.css'

function Calculator({ onClose }) {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [operation, setOperation] = useState(null)
  const [newNumber, setNewNumber] = useState(true)

  const handleNumber = (num) => {
    if (newNumber) {
      setDisplay(String(num))
      setNewNumber(false)
    } else {
      setDisplay(display === '0' ? String(num) : display + num)
    }
  }

  const handleOperation = (op) => {
    const current = parseFloat(display)
    if (previousValue === null) {
      setPreviousValue(current)
    } else if (operation) {
      const result = calculate(previousValue, current, operation)
      setDisplay(String(result))
      setPreviousValue(result)
    }
    setOperation(op)
    setNewNumber(true)
  }

  const calculate = (a, b, op) => {
    switch (op) {
      case '+': return a + b
      case '-': return a - b
      case '×': return a * b
      case '÷': return a / b
      default: return b
    }
  }

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const result = calculate(previousValue, parseFloat(display), operation)
      setDisplay(String(result))
      setPreviousValue(null)
      setOperation(null)
      setNewNumber(true)
    }
  }

  const handleClear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setNewNumber(true)
  }

  const handleDecimal = () => {
    if (!display.includes('.')) {
      setDisplay(display + '.')
      setNewNumber(false)
    }
  }

  const buttons = [
    { label: 'C', action: handleClear, className: 'btn-function' },
    { label: '÷', action: () => handleOperation('÷'), className: 'btn-operator' },
    { label: '×', action: () => handleOperation('×'), className: 'btn-operator' },
    { label: '-', action: () => handleOperation('-'), className: 'btn-operator' },
    { label: '7', action: () => handleNumber(7) },
    { label: '8', action: () => handleNumber(8) },
    { label: '9', action: () => handleNumber(9) },
    { label: '+', action: () => handleOperation('+'), className: 'btn-operator', rowSpan: 2 },
    { label: '4', action: () => handleNumber(4) },
    { label: '5', action: () => handleNumber(5) },
    { label: '6', action: () => handleNumber(6) },
    { label: '1', action: () => handleNumber(1) },
    { label: '2', action: () => handleNumber(2) },
    { label: '3', action: () => handleNumber(3) },
    { label: '=', action: handleEquals, className: 'btn-equals', rowSpan: 2 },
    { label: '0', action: () => handleNumber(0), colSpan: 2 },
    { label: '.', action: handleDecimal },
  ]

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
              <rect x="4" y="2" width="16" height="20" rx="2" />
            </svg>
            <span>Calculator</span>
          </div>
          <button className="close-btn" onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="calculator-body">
          <div className="calculator-display glass">
            <div className="display-value">{display}</div>
          </div>

          <div className="calculator-buttons">
            {buttons.map((btn, idx) => (
              <button
                key={idx}
                className={`calc-btn glass ${btn.className || ''}`}
                onClick={btn.action}
                style={{
                  gridColumn: btn.colSpan ? `span ${btn.colSpan}` : undefined,
                  gridRow: btn.rowSpan ? `span ${btn.rowSpan}` : undefined
                }}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Calculator
