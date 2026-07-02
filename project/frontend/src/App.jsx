import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  getNotes,
  createNote,
  deleteNote,
  voteNote,
} from "./services/notesService";


import HomePage from "./pages/HomePage";
import NewNotePage from "./pages/NewNotePage";
import NoteDetail from "./pages/NoteDetail";
import AboutPage from "./pages/AboutPage";
import NotFound from "./pages/NotFound";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage"
import EditNotePage from "./pages/EditNotePage";
import Layout from "./components/Layout";
import RequireAuth from "./components/RequireAuth"

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);


  async function handleVote(id, value) {
    try {
      const updated = await voteNote(id, value);

      setNotes(prev =>
        prev.map(note => (note._id === id ? updated : note))
      );
    } catch (err) {
      setError(`Could not record your vote: ${err.message}`);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteNote(id);
      setNotes(prev => prev.filter(n => n._id !== id));
    } catch(err) {
      setError(`Could not delete note: ${err.message}`);
    }
  }



  useEffect(() => {
    getNotes()
      .then(setNotes)
      .catch(() => setError("Could not load notes"))
      .finally(() => setLoading(false));
  }, []);

  async function addNote(noteData) {
    try {
      const created = await createNote(noteData);
      setNotes(prev => [created, ...prev]);
      return created._id;
    } catch(err) {
      setError(`Could not create note: ${err.message}`);
      return null;
    }
  }


  if (loading) {
    return <p>Loading.....</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<RequireAuth><HomePage notes={notes} onVote={handleVote} onDelete={handleDelete} /></RequireAuth>} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="notes/new" element={<RequireAuth><NewNotePage addNote={addNote}/></RequireAuth> } />
      <Route path="notes/:id/edit" element={<RequireAuth><EditNotePage /></RequireAuth>}/>
      <Route path="notes/:id" element={<RequireAuth><NoteDetail /></RequireAuth>} />
      <Route path="about" element={<RequireAuth><AboutPage /></RequireAuth>} />
      <Route path="404" element={<NotFound />} />
    </Route>
    <Route path="/post" element={<Navigate to="/notes/new" replace />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
  );
}