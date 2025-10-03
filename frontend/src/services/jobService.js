// import api from "../api";

// // ✅ Fetch jobs with filters
// export const getJobs = (filters = {}) => {
//   const params = {
//     job_type: filters.type === "all" ? "" : filters.type,
//     location: filters.location || "",
//     q: filters.q || "",   // frontend search query
//   };
//   return api.get("/", { params });
// };
// const api = axios.create({
//   baseURL: "http://localhost:5000/jobs", // ✅ should point to Flask route
// });
// export const createJob = (data) => api.post("/", data);
// export const updateJob = (id, data) => api.put(`/${id}`, data);
// export const deleteJob = (id) => api.delete(`/${id}`);


import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/jobs", // make sure this matches Flask
});

// Jobs API services
export const getJobs = (filters) => api.get("/", { params: filters });
export const getJob = (id) => api.get(`/${id}`);
export const createJob = (data) => api.post("/", data);
export const updateJob = (id, data) => api.put(`/${id}`, data);
export const deleteJob = (id) => api.delete(`/${id}`);

