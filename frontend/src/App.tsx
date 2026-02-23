import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { getTasks, createTask, toggleTask, deleteTask } from "./api/taskApi";

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(Array.isArray(res.data) ? res.data : res.data.data || []);
    } catch (error) {
      console.error("Error al cargar tareas:", error);
      setTasks([]);
    }
  };

  const handleAdd = async (title: string) => {
    try {
      await createTask(title);
      fetchTasks();
    } catch (error) {
      console.error("Error al crear tarea:", error);
    }
  };

  const handleToggle = async (id: number, completed: boolean) => {
    try {
      await toggleTask(id, completed);
      fetchTasks();
    } catch (error) {
      console.error("Error al actualizar tarea:", error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteTask(id);
      fetchTasks();
    } catch (error) {
      console.error("Error al eliminar tarea:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 
                    bg-gradient-to-br from-[#1a1833] via-[#d7cdff] to-[#fff1ff]">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-[#e2e2e2]/30">
        <h1 className="text-3xl font-extrabold text-[#1a1833] text-center mb-6 tracking-wide drop-shadow">
          ✅ Mis Tareas
        </h1>
        <TaskForm onAdd={handleAdd} />
        <div className="mt-4">
          <TaskList
            tasks={tasks}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
