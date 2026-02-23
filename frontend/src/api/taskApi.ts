import axios from "axios";

const API_URL = "http://localhost:3000/tasks"; // apunta a /tasks directamente

export const getTasks = () => axios.get(API_URL);
export const createTask = (title: string) => axios.post(API_URL, { title });
export const deleteTask = (id: number) =>
  axios.delete(`http://localhost:3000/tasks/${id}`);
export const toggleTask = (id: number, completed: boolean) =>
    axios.patch(`${API_URL}/${id}`, { completed });
  