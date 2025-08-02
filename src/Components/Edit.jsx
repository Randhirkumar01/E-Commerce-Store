import { useContext, useEffect, useState } from "react";
import { ProductContext } from "../Utils/Context";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function Edit() {
  const [products, setProducts] = useContext(ProductContext);
  const navigate = useNavigate();
  const { id } = useParams();
  const [product, setProduct] = useState({
    image: "",
    title: "",
    price: "",
    category: "",
    description: ""
  });

  const changeHandler = (e) => {
    // console.log(e.target.name, e.target.value);
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  // Fetching the product details from local storage
  useEffect(() => {
    setProduct(products.filter((item) => item.id == id)[0]);
  }, [id]);

  const updateProductHandler = (e) => {
    e.preventDefault();

    if (
      product.image.trim().length < 5 ||
      product.title.trim().length < 5 ||
      product.category.trim().length < 5 ||
      product.price.trim().length < 1 ||
      product.description.trim().length < 5
    ) {
      toast.error("Please fill all the fields correctly");
      return;
    }
    const updatedProduct = products.findIndex((item) => item.id == id);
    const copyData = [...products];
    copyData[updatedProduct] = { ...products[updatedProduct], ...product };

    if (updatedProduct === -1) {
      toast.error("Product not found");
      return;
    }

    setProducts(copyData);
    localStorage.setItem("products", JSON.stringify(copyData));
    // Redirecting to back page
    navigate(-1);

    toast.success("Product updated successfully");
  };

  return (
    <form
      onSubmit={updateProductHandler}
      className="flex flex-col items-center justify-center h-full gap-2 w-screen"
    >
      <h1 className="text-2xl font-bold mb-4">Update Product Details</h1>
      <input
        type="url"
        placeholder="Image URL"
        className="border border-gray-300 hover:border-green-600 outline-yellow-600 bg-zinc-100 
          text-lg font-semibold rounded p-2 w-1/2"
        name="image"
        onChange={changeHandler}
        value={product && product.image}
        required
      />
      <input
        type="text"
        placeholder="Title"
        className="border border-gray-300 hover:border-green-600 text-lg font-semibold
          outline-yellow-600 bg-zinc-100 rounded p-2 w-1/2"
        name="title"
        onChange={changeHandler}
        value={product && product.title}
        required
      />
      <div className="flex gap-2 w-1/2">
        <input
          type="number"
          placeholder="Item Price"
          className="border border-gray-300 hover:border-green-600 text-lg font-semibold
            outline-yellow-600 bg-zinc-100 rounded p-2 w-1/2"
          name="price"
          onChange={changeHandler}
          value={product && product.price}
          required
        />
        <input
          type="text"
          placeholder="Item Category"
          className="border border-gray-300 hover:border-green-600 text-lg font-semibold
            outline-yellow-600 bg-zinc-100 rounded p-2 w-1/2"
          name="category"
          onChange={changeHandler}
          value={product && product.category}
          required
        />
      </div>
      <textarea
        placeholder="Item Description"
        rows="3"
        className="border border-gray-300 hover:border-green-600 text-lg font-semibold
           outline-yellow-600 bg-zinc-100 rounded p-2 w-1/2"
        name="description"
        onChange={changeHandler}
        value={product && product.description}
        required
      ></textarea>
      <button
        className="border hover:text-green-600 hover:scale-105 px-4 py-1 
        bg-zinc-100 rounded transition-all duration-300 text-slate-700 font-semibold"
      >
        Update
      </button>
    </form>
  );
}
