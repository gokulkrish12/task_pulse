import { KanbanProvider } from './context/TaskContext';
import KanbanBoard from './components/Board';
import React from 'react';

function App() {
  return (
    <KanbanProvider>
      <div className="h-screen overflow-hidden bg-gray-900 text-gray-100">
        <KanbanBoard />
      </div>
    </KanbanProvider>
  );
}

export default App;