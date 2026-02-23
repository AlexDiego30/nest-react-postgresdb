import { useState } from "react";

interface TaskFormProps {
  onAdd: (title: string) => void;
}

export default function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title);
    setTitle("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-4 flex gap-2 items-center"
    >
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="✍️ Escribe una nueva tarea..."
        className="flex-1 p-2 rounded-lg border border-[#d7cdff] 
                   bg-[#1a1833]/70 text-[#fff1ff] placeholder-[#e2e2e2]/70 
                   focus:outline-none focus:ring-2 focus:ring-[#d7cdff] shadow-sm"
      />
      <button
        type="submit"
        className="px-4 py-2 rounded-lg font-semibold
                   bg-gradient-to-r from-[#d7cdff] to-[#fff1ff] 
                   text-[#1a1833] hover:scale-105 transition-transform shadow-md"
      >
        ➕ Agregar
      </button>
    </form>
  );
}
