import React from 'react';
import NoteList from './Component/NoteList';
import './App.css'

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Simple Note Taking App</h1>
        <p>Beginner-friendly React Notes Application</p>
      </header>
      <main>
        <NoteList />
      </main>
    </div>
  );
}

export default App;