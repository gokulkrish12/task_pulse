import { Draggable } from "@hello-pangea/dnd";
import { Edit2, Trash2 } from "lucide-react";
import React from "react";

const priorityColors = {
  Low: "bg-blue-100 text-blue-800",
  Medium: "bg-yellow-100 text-yellow-800",
  High: "bg-red-100 text-red-800",
};

const TaskCard = ({ item, index, columnId, onEdit, onDelete }) => {
  return (
    <Draggable draggableId={item.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`p-4 mb-3 rounded-lg shadow-sm border border-gray-700 bg-gray-800 hover:shadow-md transition-shadow ${
            snapshot.isDragging ? "shadow-lg ring-2 ring-blue-500" : ""
          }`}
          onClick={() => onEdit(item)}
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-gray-100">{item.title}</h3>
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(columnId, item.id);
                }}
                className="text-gray-400 hover:text-red-400"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>

          <p className="text-sm text-gray-400 mb-3 line-clamp-2">
            {item.description}
          </p>

          <div className="flex justify-between items-center">
            <span
              className={`text-xs px-2 py-1 rounded-full font-medium ${
                priorityColors[item.priority] || "bg-gray-700"
              }`}
            >
              {item.priority}
            </span>
          </div>

          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-gray-100">{item.title}</h3>

            {/* Modified to be always visible and turn red on hover */}
            <button
              onClick={(e) => {
                e.stopPropagation(); // Prevents opening the edit modal
                onDelete(columnId, item.id);
              }}
              className="text-gray-500 hover:text-red-400 transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;
