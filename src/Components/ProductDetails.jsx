import { useState, useEffect, useContext } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ImPriceTag } from "react-icons/im";
import Loading from "./Loading";
import { TbCategoryPlus } from "react-icons/tb";
import { ProductContext } from "../Utils/Context";
import { toast } from "react-toastify";

export default function ProductDetails() {
  const navigate = useNavigate();
  const [products, setProducts] = useContext(ProductContext);
  const [product, setProduct] = useState(null);
  const { id } = useParams();

  /*---- Getting data from API ---- */
  // const getSingleProduct = async () => {
  //   try {
  //     const { data } = await axios.get(`/products/${id}`);
  //     setProduct(data);
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };

  useEffect(() => {
    if (!product) {
      setProduct(products.filter((p) => p.id == id)[0]);
    }
  }, []);

  /*---- Deleting product ---- */
  const deleteHandler = (id) => {
    const filterProduct = products.filter((p) => p.id !== id);
    setProducts(filterProduct);
    localStorage.setItem("products", JSON.stringify(filterProduct));

    toast.success("Product deleted successfully");

    // Redirecting to home page
    navigate("/");
  };

  return product ? (
    <div className="w-[80vmax] h-full mx-auto flex justify-between items-center p-[10%] gap-10">
      <img
        src={`${product.image}`}
        alt="Product"
        className="object-contain w-[40%] h-[80%] rounded-lg shadow-lg"
      />
      <div className="flex flex-col justify-center gap-2">
        <h2 className="text-2xl font-semibold leading-tight">
          {product.title}
        </h2>
        <p className="text-lg text-red-500 flex items-center gap-3">
          <ImPriceTag />
          {product.price} <span className="text-gray-500">₹</span>
        </p>
        <p className="text-gray-600 flex items-center gap-2 capitalize">
          {" "}
          <TbCategoryPlus className="text-teal-600" />
          {product.category}
        </p>
        <p className="text-justify leading-tight">{product.description}</p>
        <div className="flex items-center justify-center gap-30 mt-8 text-slate-700 font-semibold text-lg">
          <Link
            to={`/edit/${product.id}`}
            className="px-6 py-1 bg-sky-200  border rounded-lg shadow-lg hover:text-teal-500 transition-all duration-300"
          >
            Edit
          </Link>
          <button
            onClick={() => deleteHandler(product.id)}
            className="px-4 py-1 bg-sky-200 border rounded-lg shadow-lg hover:text-red-500 transition-all duration-300"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  ) : (
    <Loading />
  );
}
