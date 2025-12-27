import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import { useKanban } from '../context/TaskContext';
import TaskCard from './TaskCard';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import TaskModal from './Column'; 
import React from 'react';

const KanbanBoard = () => {
  const { columns, setColumns, deleteTask } = useKanban();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [targetColumn, setTargetColumn] = useState('todo');

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const { source, destination } = result;

    if (source.droppableId !== destination.droppableId) {
      const sourceColumn = columns[source.droppableId];
      const destColumn = columns[destination.droppableId];
      const sourceItems = [...sourceColumn.items];
      const destItems = [...destColumn.items];
      const [removed] = sourceItems.splice(source.index, 1);
      destItems.splice(destination.index, 0, removed);
      
      setColumns({
        ...columns,
        [source.droppableId]: { ...sourceColumn, items: sourceItems },
        [destination.droppableId]: { ...destColumn, items: destItems }
      });
    } else {
      const column = columns[source.droppableId];
      const copiedItems = [...column.items];
      const [removed] = copiedItems.splice(source.index, 1);
      copiedItems.splice(destination.index, 0, removed);

      setColumns({
        ...columns,
        [source.droppableId]: { ...column, items: copiedItems }
      });
    }
  };

  const openAddModal = (colId) => {
      setSelectedTask(null);
      setTargetColumn(colId);
      setModalOpen(true);
  }

  const openEditModal = (task, colId) => {
      setSelectedTask({...task, columnId: colId});
      setTargetColumn(colId);
      setModalOpen(true);
  }

  return (
   
    <div className="flex flex-col h-full bg-gray-900">
      
      
      <div className="p-8 pb-4 flex-shrink-0">
        <h1 className="text-3xl font-bold text-white">Task Pulse</h1>
      </div>
      
      <DragDropContext onDragEnd={onDragEnd}>
       
        <div className="flex-1 overflow-hidden px-8 pb-8">
          <div className="flex flex-col md:flex-row gap-6 h-full">
            {Object.entries(columns).map(([columnId, column]) => (
              
              <div key={columnId} className="flex flex-col bg-gray-900 min-w-[300px] w-full md:w-1/3 rounded-lg border border-gray-700 overflow-hidden">
                
               
                <div className="flex-shrink-0 flex justify-between items-center bg-gray-800 p-4 border-b border-gray-700">
                  <h2 className="font-semibold text-lg flex items-center gap-2 text-white">
                     <div className={`w-3 h-3 rounded-full ${columnId === 'todo' ? 'bg-yellow-400': columnId === 'inProgress' ? 'bg-blue-400' : 'bg-green-400'}`}></div>
                     {column.title} 
                     <span className="text-gray-500 text-sm ml-2">{column.items.length}</span>
                  </h2>
                  {columnId === 'todo' && (
                    <button onClick={() => openAddModal(columnId)} className="text-gray-400 hover:text-white transition-colors">
                      <Plus size={20} />
                    </button>
                  )}
                </div>

                <Droppable droppableId={columnId}>
                  {(provided, snapshot) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                    
                      className={`flex-1 p-4 overflow-y-auto custom-scroll ${
                        snapshot.isDraggingOver ? 'bg-gray-800/50' : ''
                      }`}
                    >
                      {column.items.map((item, index) => (
                        <TaskCard 
                          key={item.id} 
                          item={item} 
                          index={index} 
                          columnId={columnId}
                          onDelete={deleteTask}
                          onEdit={(task) => openEditModal(task, columnId)}
                        />
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </div>
        </div>
      </DragDropContext>

      {modalOpen && (
        <TaskModal 
            isOpen={modalOpen} 
            onClose={() => setModalOpen(false)} 
            columnId={targetColumn}
            taskToEdit={selectedTask}
        />
      )}
    </div>
  );
};

export default KanbanBoard;