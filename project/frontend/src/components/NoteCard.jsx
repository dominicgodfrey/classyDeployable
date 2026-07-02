import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function NoteCard({ note, onVote, onDelete }) {
  const { user } = useAuth();
  const authorId =
    typeof note.author === "object" ? note.author?._id : note.author;
  const canEdit =
    user && (authorId === user._id || user.role === "instructor");

  return (
    <article className="note-card">
      <h2>
        <Link to={`/notes/${note._id}`}>{note.course}</Link>
      </h2>

      <p>{note.title}</p>

      <p>★ {note.stars}/5 · Grade: {note.grade}</p>

      <p>{note.content}</p>

      <p>👍 {note.likeCount || 0} · 👎 {note.dislikeCount || 0}</p>

      {user && (
        <div className="vote-buttons">
          <button
            type="button"
            aria-pressed={note.myVote === 1}
            onClick={() => onVote(note._id, 1)}
          >
            {note.myVote === 1 ? "Liked ✓" : "Like"}
          </button>
          <button
            type="button"
            aria-pressed={note.myVote === -1}
            onClick={() => onVote(note._id, -1)}
          >
            {note.myVote === -1 ? "Disliked ✓" : "Dislike"}
          </button>
        </div>
      )}

      {canEdit && (
        <button type="button" onClick={() => onDelete(note._id)}>
          Delete
        </button>
      )}
      
      {canEdit && (
        <Link to={`/notes/${note._id}/edit`}>
          Edit
        </Link>
      )}
    </article>
  );
}


