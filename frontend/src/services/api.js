import axios from "axios";

const API = "http://localhost:5050/api/tasks";

export const getTasks = () => axios.get(API);
export const getTrash = () => axios.get(`${API}/trash`);
export const createTask = (data) => axios.post(API, data);
export const updateTask = (id, data) => axios.put(`${API}/${id}`, data);
export const deleteTask = (id) => axios.delete(`${API}/${id}`);
export const restoreTask = (id) => axios.put(`${API}/restore/${id}`);
export const emptyTrash = () => axios.delete(`${API}/empty/trash`);

