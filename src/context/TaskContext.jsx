import { createContext, useState, useEffect, useContext } from 'react';
import { v4 as uuidv4 } from 'uuid';
import React from 'react';

const KanbanContext = createContext();

export const useKanban = () => useContext(KanbanContext);

const defaultData = {
  todo: {
    title: 'To Do',
    items: [
    ]
  },
  inProgress: {
    title: 'In Progress',
    items: []
  },
  done: {
    title: 'Done',
    items: []
  }
};

export const KanbanProvider = ({ children }) => {
  const [columns, setColumns] = useState(() => {
    const saved = localStorage.getItem('kanban-board');
    return saved ? JSON.parse(saved) : defaultData;
  });

  useEffect(() => {
    localStorage.setItem('kanban-board', JSON.stringify(columns));
  }, [columns]);

  const addTask = (columnId, task) => {
    const newTask = { id: uuidv4(), ...task };
    setColumns(prev => ({
      ...prev,
      [columnId]: {
        ...prev[columnId],
        items: [...prev[columnId].items, newTask]
      }
    }));
  };

  const updateTask = (columnId, taskId, updatedFields) => {
     setColumns(prev => {
        const column = prev[columnId];
        const updatedItems = column.items.map(item => 
           item.id === taskId ? { ...item, ...updatedFields } : item
        );
        return {
           ...prev,
           [columnId]: { ...column, items: updatedItems }
        };
     });
  };

  const deleteTask = (columnId, taskId) => {
    setColumns(prev => ({
      ...prev,
      [columnId]: {
        ...prev[columnId],
        items: prev[columnId].items.filter(item => item.id !== taskId)
      }
    }));
  };

  return (
    <KanbanContext.Provider value={{ columns, setColumns, addTask, deleteTask, updateTask }}>
      {children}
    </KanbanContext.Provider>
  );
};