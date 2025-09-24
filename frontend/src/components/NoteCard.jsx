import { useState } from "react";
import UpdateNote from "./UpdateNote";

function NoteCard({ note, setNotes }) {
  const [isEditing, setIsEditing] = useState(false);

  const deleteNote = async () => {
    await fetch(`http://localhost:5000/api/notes/${note._id}`, {
      method: "DELETE",
    });
    setNotes((prev) => prev.filter((n) => n._id !== note._id));
  };

  return (
    <div className="border p-4 rounded shadow">
      {isEditing ? (
        <UpdateNote note={note} setNotes={setNotes} setIsEditing={setIsEditing} />
      ) : (
        <>
          <h2 className="text-xl font-semibold">{note.title}</h2>
          <p className="text-gray-600">{note.content}</p>
          <div className="mt-2 space-x-2">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-yellow-500 text-white px-3 py-1 rounded"
            >
              Edit
            </button>
            <button
              onClick={deleteNote}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default NoteCard;
