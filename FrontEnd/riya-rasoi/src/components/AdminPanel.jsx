import { useState } from "react";

function AdminPanel({ addFood }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.price) {
      alert("Please fill required fields");
      return;
    }

    addFood({
      ...form,
      price: Number(form.price),
      rating: 4.5, // default
    });

    alert("Food Added 🍽️");

    // reset form
    setForm({
      name: "",
      price: "",
      category: "",
      image: "",
      description: "",
    });
  };

  return (
    <div className="p-10 bg-white rounded-xl shadow-md max-w-md">
      <h2 className="text-2xl font-bold mb-6">Add New Food 🍛</h2>

      <div className="space-y-4">
        <input
          name="name"
          placeholder="Food Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />

        <input
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />

        {/* <input
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        /> */}

        <input
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />

        <button
          onClick={handleSubmit}
          className="bg-green-500 text-white w-full py-2 rounded hover:bg-green-600"
        >
          Add Item ➕
        </button>
      </div>
    </div>
  );
}

export default AdminPanel;
