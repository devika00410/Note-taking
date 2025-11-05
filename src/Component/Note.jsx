import React, { useState } from 'react';
import './Note.css';

const Note = ({ note, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(note.text);

  const handleSave = () => {
    onEdit(note.id, editText);
    setIsEditing(false);
  };

  return (
    <div className="note">
      {isEditing ? (
        <div>
          <textarea value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="edit-textarea"/>
            
          <button onClick={handleSave} className="save-btn">Save</button>
          <button onClick={() => setIsEditing(false)} className="cancel-btn">Cancel</button>
        </div>
      ) : (
        <div>
          <p className="note-text">{note.text}</p>
          <div className="note-actions">
            <button onClick={() => setIsEditing(true)} className="edit-btn">Edit</button>
            <button onClick={() => onDelete(note.id)} className="delete-btn">Delete</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Note;