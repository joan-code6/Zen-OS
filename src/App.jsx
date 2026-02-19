import { useState } from 'react'
import Lockscreen from './components/Lockscreen'
import Homescreen from './components/Homescreen'
import './App.css'

function App() {
  const [isLocked, setIsLocked] = useState(true)
  const [currentApp, setCurrentApp] = useState(null)

  const handleUnlock = () => {
    setIsLocked(false)
  }

  const handleOpenApp = (appId) => {
    setCurrentApp(appId)
  }

  const handleCloseApp = () => {
    setCurrentApp(null)
  }

  return (
    <div className="zen-os">
      {isLocked ? (
        <Lockscreen onUnlock={handleUnlock} />
      ) : (
        <Homescreen 
          currentApp={currentApp}
          onOpenApp={handleOpenApp}
          onCloseApp={handleCloseApp}
        />
      )}
    </div>
  )
}

export default App
