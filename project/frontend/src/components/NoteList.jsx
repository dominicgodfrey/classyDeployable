import NoteCard from './NoteCard'

export default function NoteList({ notes, onVote, onDelete }) {
  return (
    <section className="note-grid">
      {notes.map(note => (
        <NoteCard key={note._id} note = {note} onVote={onVote} onDelete={onDelete}/>
      ))}
    </section>
  )
}
