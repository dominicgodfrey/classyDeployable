import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { getNote, voteNote } from "../services/notesService";
import { useAuth } from "../context/useAuth";

export default function NoteDetail() {
  const { user } = useAuth();
  const { id } = useParams();
  const [note, setNote]     = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    getNote(id)
      .then(n => { setNote(n); setStatus("ready"); })
      .catch(() => setStatus("error"));
  }, [id]);

  async function handleVote(value) {
    try {
      const updated = await voteNote(note._id, value);
      setNote(updated);
    } catch {
      // keep current state on failure
    }
  }

  if (status === "loading") return <p>Loading…</p>;
  if (status === "error")   return <p>Review not found.</p>;

  const authorId =
    typeof note.author === "object" ? note.author?._id : note.author;

  const canEdit =
    user && (authorId === user._id || user.role === "instructor");

  return (
    <article className="note-detail">
      <h2>{note.course}</h2>
      <p>
        <strong>Course Title:</strong> {note.title}
      </p>
      <p>
        <strong>Rating:</strong> ★ {note.stars}/5
      </p>
      <p>
        <strong>Grade:</strong> {note.grade}
      </p>
      <p>
        <strong>Review:</strong> {note.content}
      </p>
      <p>👍 {note.likeCount || 0} · 👎 {note.dislikeCount || 0}</p>

      {user && (
        <p className="vote-buttons">
          <button
            type="button"
            aria-pressed={note.myVote === 1}
            onClick={() => handleVote(1)}
          >
            {note.myVote === 1 ? "Liked ✓" : "Like"}
          </button>
          <button
            type="button"
            aria-pressed={note.myVote === -1}
            onClick={() => handleVote(-1)}
          >
            {note.myVote === -1 ? "Disliked ✓" : "Dislike"}
          </button>
        </p>
      )}

      {canEdit && (
        <p>
          <Link to={`/notes/${note._id}/edit`}>Edit this review</Link>
        </p>
      )}

      <Link to="/">Back to all reviews</Link>
    </article>
  );
}