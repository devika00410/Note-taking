import React, { useState } from 'react';
import Note from '../Component/Note';
import './NoteList.css';

const NoteList = () => {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');

  const addNote = () => {
    if (newNote.trim() !== '') {
      const note = {
        id: Date.now(),
        text: newNote,
        date: new Date().toLocaleDateString()
      };
      setNotes([...notes, note]);
      setNewNote('');
    }
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const editNote = (id, newText) => {
    setNotes(notes.map(note => 
      note.id === id ? { ...note, text: newText } : note
    ));
  };

  return (
    <div className="note-list">
      <h2>My Notes</h2>
      
      <div className="add-note">
        <textarea value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="Write your note here..."
          className="note-input"/>
        <button onClick={addNote} className="add-btn">Add Note</button>
      </div>

      <div className="notes-container">
        {notes.length === 0 ? (
          <p className="no-notes">No notes yet. Add your first note!</p>
        ) : (
          notes.map(note => (
            <Note key={note.id}
              note={note}
              onDelete={deleteNote}
              onEdit={editNote}/>
          ))
        )}
      </div>
    </div>
  );
};

export default NoteList;