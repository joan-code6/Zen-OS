import { useState } from 'react'
import { motion } from 'framer-motion'
import './AppWindow.css'

function Notes({ onClose }) {
  const [notes, setNotes] = useState([
    { id: 1, title: 'Welcome to Zen OS', content: 'This is your notes app. Stay organized, stay zen.', date: new Date().toLocaleDateString() },
    { id: 2, title: 'Quick Note', content: 'Beautiful glass morphism design...', date: new Date().toLocaleDateString() }
  ])
  const [selectedNote, setSelectedNote] = useState(notes[0])
  const [isEditing, setIsEditing] = useState(false)

  const handleContentChange = (e) => {
    setSelectedNote({ ...selectedNote, content: e.target.value })
  }

  const handleTitleChange = (e) => {
    setSelectedNote({ ...selectedNote, title: e.target.value })
  }

  const saveNote = () => {
    setNotes(notes.map(n => n.id === selectedNote.id ? selectedNote : n))
    setIsEditing(false)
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
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            </svg>
            <span>Notes</span>
          </div>
          <button className="close-btn" onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="notes-body">
          <div className="notes-sidebar glass">
            {notes.map(note => (
              <div
                key={note.id}
                className={`note-item ${selectedNote?.id === note.id ? 'active' : ''}`}
                onClick={() => setSelectedNote(note)}
              >
                <div className="note-item-title">{note.title}</div>
                <div className="note-item-date">{note.date}</div>
              </div>
            ))}
          </div>

          <div className="notes-content">
            {selectedNote && (
              <>
                <input
                  type="text"
                  className="note-title-input glass"
                  value={selectedNote.title}
                  onChange={handleTitleChange}
                  onFocus={() => setIsEditing(true)}
                />
                <textarea
                  className="note-content-input glass"
                  value={selectedNote.content}
                  onChange={handleContentChange}
                  onFocus={() => setIsEditing(true)}
                  placeholder="Start typing..."
                />
                {isEditing && (
                  <button className="save-btn glass" onClick={saveNote}>
                    Save Note
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Notes
