import axios from "axios";

let browserId = localStorage.getItem("browserId");

if (!browserId) {
  browserId = crypto.randomUUID();
  localStorage.setItem("browserId", browserId);
}

const api = axios.create({
  baseURL: `/api/${browserId}`,
});

// diary
export function getEntries() {
  return api.get("/entries").then((res) => res.data);
}

export function createEntry(data) {
  return api.post("/entries", data).then((res) => res.data);
}

export function updateEntry(id, data) {
  return api.patch(`/entries/${id}`, data).then((res) => res.data);
}

export function deleteEntry(id) {
  return api.delete(`/entries/${id}`);
}

// adaptations
export function getAdaptations() {
  return api.get("/adaptations").then((res) => res.data);
}

export function createAdaptation(data) {
  return api.post("/adaptations", data).then((res) => res.data);
}
