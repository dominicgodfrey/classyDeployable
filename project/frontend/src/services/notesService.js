import { request } from "./api";

export const getNotes   = ()          => request("/notes").then(r => r.data);
export const getNote    = (id)        => request(`/notes/${id}`).then(r => r.data);

export const createNote = (data) =>
  request("/notes", { method: "POST", body: JSON.stringify(data) }).then(r => r.data);

// value: 1=like, -1=dislike
export const voteNote = (id, value) =>
  request(`/notes/${id}/vote`, {
    method: "PATCH",
    body: JSON.stringify({ value }),
  }).then(r => r.data);

export const updateNote = (id, patch) =>
  request(`/notes/${id}`, { method: "PATCH", body: JSON.stringify(patch) }).then(r => r.data);

export const deleteNote = (id) =>
  request(`/notes/${id}`, { method: "DELETE" });
