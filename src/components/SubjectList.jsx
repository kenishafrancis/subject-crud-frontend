import { useEffect, useState } from "react";
import AddSubject from "./AddSubject";
import { toast } from "react-toastify";

function SubjectList() {
  const [subjects, setSubjects] = useState([]);

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
  name: "",
  code: "",
  credits: ""
});


  const deleteSubject = async (id) => {
  const res = await fetch(`http://localhost:5000/subjects/${id}`, {
    method: "DELETE",
  });

  if (res.ok) {
    toast.success("Subject deleted");
    fetchSubjects();
  } else {
    toast.error("Delete failed");
  }
};
  
const startEdit = (subject) => {
  setEditingId(subject.id);
  setEditForm({
    name: subject.name,
    code: subject.code,
    credits: subject.credits,
  });
};

const updateSubject = async () => {
  const res = await fetch(
    `http://localhost:5000/subjects/${editingId}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editForm),
    }
  );

  if (res.ok) {
    toast.success("Subject updated");
    setEditingId(null);
    fetchSubjects();
  } else {
    toast.error("Update failed");
  }
};

    const fetchSubjects = () => {
    fetch("http://localhost:5000/subjects")
      .then((res) => res.json())
      .then((data) => setSubjects(data));
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  return (
    <div className="p-4 w-96">
      <h2 className="text-xl font-bold mb-4">Subjects</h2>

      <AddSubject refresh={fetchSubjects} />

      {subjects.map((sub) => (
  <div key={sub.id} className="border p-2 mb-2">
    {editingId === sub.id ? (
      <>
        <input
          value={editForm.name}
          onChange={(e) =>
            setEditForm({ ...editForm, name: e.target.value })
          }
          className="border p-1 mr-1"
        />

        <input
          value={editForm.code}
          onChange={(e) =>
            setEditForm({ ...editForm, code: e.target.value })
          }
          className="border p-1 mr-1"
        />

        <input
          type="number"
          value={editForm.credits}
          onChange={(e) =>
            setEditForm({ ...editForm, credits: e.target.value })
          }
          className="border p-1 mr-1"
        />

        <button
          onClick={updateSubject}
          className="text-green-600 mr-2"
        >
          Save
        </button>

        <button
          onClick={() => setEditingId(null)}
          className="text-gray-500"
        >
          Cancel
        </button>
      </>
    ) : (
      <>
        <b>{sub.name}</b> | {sub.code} | Credits: {sub.credits}

        <div className="mt-2">
          <button
            onClick={() => startEdit(sub)}
            className="text-blue-500 mr-3"
          >
            Edit
          </button>

          <button
            onClick={() => deleteSubject(sub.id)}
            className="text-red-500"
          >
            Delete
          </button>
        </div>
      </>
    )}
  </div>
))}


    </div>
  );
}

export default SubjectList;
