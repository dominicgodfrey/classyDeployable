import NoteList from "../components/NoteList";

export default function HomePage({
  notes,
  onVote,
  onDelete,
}) {
  return (
    <>
      <h2>Course Reviews</h2>

      {notes.length === 0 ? (
        <p>No reviews yet — post the first one!</p>
      ) : (
        <NoteList
          notes={notes}
          onVote={onVote}
          onDelete={onDelete}
        />
      )}
    </>
  );
}