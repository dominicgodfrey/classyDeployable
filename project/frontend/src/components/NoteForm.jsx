import { useState } from 'react';
import { useNavigate } from "react-router-dom";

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

export default function NoteForm({addNote}) {
  const navigate = useNavigate();

  const [course,  setCourse]  = useState('');
  const [title, setTitle] = useState('');
  const [grade, setGrade] = useState('');
  const [stars, setStars] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState({})

  async function handleSubmit(e){
    e.preventDefault()

    const validationErrors = validate(title, course, content, grade, stars)
    setErrors(validationErrors)

    if(Object.keys(validationErrors).length > 0){
        return
    }

    const newId = await addNote({
      title: title.trim(),
      course: course.trim(),
      grade,
      stars: Number(stars),
      content: content.trim(),
    });

    setCourse("")
    setTitle("")
    setGrade("")
    setStars("")
    setContent("")
    setErrors({})

    navigate(`/notes/${newId}`);
  }

  return (
    <form onSubmit={handleSubmit}>
        <div>
            <label htmlFor="note-course">Course Code</label>
            <input type="text" id="note-course" value={course} onChange={e => setCourse(e.target.value)} placeholder='e.g. COSI 152A'/>
            {errors.course && <p>{errors.course}</p>}
        </div>
        <div>
            <label htmlFor="note-title">Course Title</label>
            <input type="text" id="note-title" value={title} onChange={e => setTitle(e.target.value)} placeholder='e.g. Web App Development'/>
            {errors.title && <p>{errors.title}</p>}
        </div>
        <div>
            <label htmlFor="note-grade">Grade</label>
            <select id="note-grade" value={grade} onChange={e => setGrade(e.target.value)}>
                <option value="">Select a grade…</option>
                {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
            {errors.grade && <p>{errors.grade}</p>}
        </div>
        <div>
            <label htmlFor="note-stars">Stars</label>
            <select id="note-stars" value={stars} onChange={e => setStars(e.target.value)}>
                <option value="">Rate out of 5…</option>
                {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} ★</option>)}
            </select>
            {errors.stars && <p>{errors.stars}</p>}
        </div>
        <div>
            <label htmlFor="note-content">Review</label>
            <textarea
                id="note-content"
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder="Share your thoughts on the course..."
            />
            {errors.content && <p>{errors.content}</p>}
            </div>
        <button type='submit'>Post Review</button>
    </form>
  )

}
