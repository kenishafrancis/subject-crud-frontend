import { useState } from "react";
import { toast } from "react-toastify";

function AddSubject({ refresh }) {
  const [form, setForm] = useState({
    name: "",
    code: "",
    credits: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/subjects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      toast.success("Subject added successfully");
      setForm({ name: "", code: "", credits: "" });
      refresh();
    } else {
      toast.error("Failed to add subject");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 space-y-3">
      <input
        name="name"
        placeholder="Subject Name"
        value={form.name}
        onChange={handleChange}
        className="border p-2 w-full"
        required
      />
      <input
        name="code"
        placeholder="Subject Code"
        value={form.code}
        onChange={handleChange}
        className="border p-2 w-full"
        required
      />
      <input
        name="credits"
        type="number"
        placeholder="Credits"
        value={form.credits}
        onChange={handleChange}
        className="border p-2 w-full"
        required
      />
      <button className="bg-blue-500 text-white px-4 py-2">
        Add Subject
      </button>
    </form>
  );
}

export default AddSubject;
