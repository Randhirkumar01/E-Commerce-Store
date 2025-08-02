import { useContext, useState } from "react";
import { ProductContext } from "../Utils/Context";
import { nanoid } from "nanoid";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Create() {
  const navigate = useNavigate();
  const [products, setProducts] = useContext(ProductContext);
  const [image, setImage] = useState("");
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const addProductHandler = (e) => {
    e.preventDefault();

    const product = {
      id: nanoid(),
      image,
      title,
      price,
      category,
      description
    };
    setProducts([...products, product]);
    localStorage.setItem("products", JSON.stringify([...products, product]));
    // Resetting the form fields
    setImage("");
    setTitle("");
    setPrice("");
    setCategory("");
    setDescription("");
    // Alerting the user
    toast.success("Product added successfully");
    // Redirecting to the show page
    navigate("/");
  };

  return (
    <form onSubmit={addProductHandler} className="flex flex-col items-center justify-center h-full gap-2 w-screen">
        <h1 className="text-2xl font-bold mb-4">Create New Product</h1>
        <input
          type="url"
          placeholder="Image URL"
          className="border border-gray-300 hover:border-green-600 outline-yellow-600 bg-zinc-100 
          text-lg font-semibold rounded p-2 w-1/2"
          onChange={(e) => setImage(e.target.value)}
          value={image}
          required
        />
        <input
          type="text"
          placeholder="Title"
          className="border border-gray-300 hover:border-green-600 text-lg font-semibold
          outline-yellow-600 bg-zinc-100 rounded p-2 w-1/2"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          required
        />
        <div className="flex gap-2 w-1/2">
          <input
            type="number"
            placeholder="Item Price"
            className="border border-gray-300 hover:border-green-600 text-lg font-semibold
            outline-yellow-600 bg-zinc-100 rounded p-2 w-1/2"
            onChange={(e) => setPrice(e.target.value)}
            value={price}
            required
          />
          <input
            type="text"
            placeholder="Item Category"
            className="border border-gray-300 hover:border-green-600 text-lg font-semibold
            outline-yellow-600 bg-zinc-100 rounded p-2 w-1/2"
            onChange={(e) => setCategory(e.target.value)}
            value={category}
            required
          />
        </div>
        <textarea
          placeholder="Item Description"
          rows="3"
          className="border border-gray-300 hover:border-green-600 text-lg font-semibold
           outline-yellow-600 bg-zinc-100 rounded p-2 w-1/2"
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          required
        ></textarea>
        <button
          className="border hover:text-green-600 hover:scale-105 px-4 py-1 
        bg-zinc-100 rounded transition-all duration-300 text-slate-700 font-semibold"
        >
          Create
        </button>
    </form>
  );
}
