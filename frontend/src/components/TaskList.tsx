interface Task {
  id: number;
  title: string;
  completed: boolean;
}

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
}

export default function TaskList({ tasks, onToggle, onDelete }: TaskListProps) {
  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex justify-between items-center p-3 rounded-lg 
                     bg-[#1a1833]/60 border border-[#d7cdff]/40 
                     hover:bg-[#1a1833]/80 transition-colors shadow-sm"
        >
          {/* Texto de la tarea */}
          <span
            className={`flex-1 text-sm transition-colors ${
              task.completed
                ? "line-through text-[#77767c]"
                : "text-[#fff1ff]"
            }`}
          >
            {task.title}
          </span>

          {/* Acciones */}
          <div className="flex gap-3 items-center">
            {/* Checkbox toggle */}
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task.id, !task.completed)}
                className="hidden"
              />
              <span
                className={`w-5 h-5 flex items-center justify-center rounded-md border transition-colors
                  ${
                    task.completed
                      ? "bg-[#d7cdff] border-[#d7cdff] text-[#1a1833]"
                      : "border-[#e2e2e2] text-transparent"
                  }`}
              >
                ✓
              </span>
            </label>

            {/* Botón eliminar */}
            <button
              onClick={() => onDelete(task.id)}
              className="px-3 py-1 rounded-md text-sm font-semibold
                         bg-gradient-to-r from-[#d7cdff] to-[#fff1ff] text-[#1a1833]
                         hover:scale-105 transition-transform shadow-md"
            >
              🗑 Eliminar
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
