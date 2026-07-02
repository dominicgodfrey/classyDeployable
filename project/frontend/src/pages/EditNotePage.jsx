import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { getNote, updateNote } from "../services/notesService";

const GRADES = ["A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D+", "D", "D-", "F"];

function validate(title, course, content, grade, stars) {
  const errors = {};

  if (!course.trim()) {
    errors.course = "Course code is required";
  } else if (course.trim().length > 120) {
    errors.course = "Course code cannot exceed 120 characters";
  }

  if (!title.trim()) {
    errors.title = "Course title is required";
  } else if (title.trim().length > 120) {
    errors.title = "Course title cannot exceed 120 characters";
  }

  if (!grade) {
    errors.grade = "Grade is required";
  }

  if (!stars) {
    errors.stars = "Stars are required";
  }

  if (!content.trim()) {
    errors.content = "Review is required";
  } else if (content.trim().length > 5000) {
    errors.content = "Review cannot exceed 5000 characters";
  }

  return errors;
}

export default function EditNotePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [status, setStatus] = useState("loading");
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");

  const [course, setCourse] = useState("");
  const [title, setTitle] = useState("");
  const [grade, setGrade] = useState("");
  const [stars, setStars] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    getNote(id)
      .then(note => {
        setCourse(note.course || "");
        setTitle(note.title || "");
        setGrade(note.grade || "");
        setStars(note.stars ? String(note.stars) : "");
        setContent(note.content || "");
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validate(title, course, content, grade, stars);
    setErrors(validationErrors);
    setSubmitError("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      await updateNote(id, {
        title: title.trim(),
        course: course.trim(),
        grade,
        stars: Number(stars),
        content: content.trim(),
      });

      navigate(`/notes/${id}`);
    } catch (err) {
      setSubmitError(`Could not update the review: ${err.message}`);
    }
  }

  if (status === "loading") {
    return <p>Loading review...</p>;
  }

  if (status === "error") {
    return <p>Could not load review.</p>;
  }

  return (
    <section>
      <h2>Edit Review</h2>

      {submitError && <p role="alert">{submitError}</p>}

      <form onSubmit={handleSubmit}>
        <p>
          <label htmlFor="edit-course">Course Code</label>
          <input
            id="edit-course"
            type="text"
            value={course}
            onChange={e => setCourse(e.target.value)}
          />
          {errors.course && <span>{errors.course}</span>}
        </p>

        <p>
          <label htmlFor="edit-title">Course Title</label>
          <input
            id="edit-title"
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          {errors.title && <span>{errors.title}</span>}
        </p>

        <p>
          <label htmlFor="edit-grade">Grade</label>
          <select
            id="edit-grade"
            value={grade}
            onChange={e => setGrade(e.target.value)}
          >
            <option value="">Select a grade…</option>
            {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
          {errors.grade && <span>{errors.grade}</span>}
        </p>

        <p>
          <label htmlFor="edit-stars">Stars</label>
          <select
            id="edit-stars"
            value={stars}
            onChange={e => setStars(e.target.value)}
          >
            <option value="">Rate out of 5…</option>
            {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} ★</option>)}
          </select>
          {errors.stars && <span>{errors.stars}</span>}
        </p>

        <p>
          <label htmlFor="edit-content">Review</label>
          <textarea
            id="edit-content"
            value={content}
            onChange={e => setContent(e.target.value)}
          />
          {errors.content && <span>{errors.content}</span>}
        </p>

        <button type="submit">Save Changes</button>
      </form>

      <p>
        <Link to={`/notes/${id}`}>Cancel</Link>
      </p>
    </section>
  );
}
