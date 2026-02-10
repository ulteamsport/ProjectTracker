import { useState } from 'react';
import Navbar from './components/Navbar';
import KanbanBoard from './components/KanbanBoard';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <KanbanBoard />
      </main>
    </div>
  );
}

export default App;
