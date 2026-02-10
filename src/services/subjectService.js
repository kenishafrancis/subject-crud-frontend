import axios from "axios";

const API_URL = "http://localhost:5000/subjects";

export const getSubjects = () => axios.get(API_URL);
export const addSubject = (data) => axios.post(API_URL, data);
export const updateSubject = (id, data) =>
  axios.put(`${API_URL}/${id}`, data);
export const deleteSubject = (id) =>
  axios.delete(`${API_URL}/${id}`);
