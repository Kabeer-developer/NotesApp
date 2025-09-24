import { useState } from "react";

function UpdateNote({ note, setNotes, setIsEditing }) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const res = await fetch(`http://localhost:5000/api/notes/${note._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });
    const updatedNote = await res.json();
    setNotes((prev) =>
      prev.map((n) => (n._id === updatedNote._id ? updatedNote : n))
    );
    setIsEditing(false);
  };

  return (
    <form onSubmit={handleUpdate} className="space-y-2">
      <input
        className="border p-2 w-full"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="border p-2 w-full"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button className="bg-green-500 text-white px-3 py-1 rounded">
        Save
      </button>
    </form>
  );
}

export default UpdateNote;
