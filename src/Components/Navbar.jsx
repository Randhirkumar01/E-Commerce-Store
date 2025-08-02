import React, { useContext } from "react";
import { ProductContext } from "../Utils/Context";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [products] = useContext(ProductContext);

  let distinct_categories =
    products &&
    products.reduce((acc, product) => [...acc, product.category], []);
  distinct_categories = [...new Set(distinct_categories)];

  const color = () => {
    // Generate a random color in rgba format
    return `rgba(${(Math.random() * 255).toFixed()}, ${(Math.random() * 255).toFixed()}, ${(Math.random() * 255).toFixed()}, 0.8)`
  }





  return (
    <nav className="bg-slate-300 h-full w-[20vmax] flex flex-col items-center gap-4 pt-4">
      <a
        href="/create"
        className="border hover:border-red-500 hover:text-red-500 px-4 py-1 bg-sky-200 rounded transition-all duration-300 text-slate-700 font-semibold"
      >
        Add New Product
      </a>
      <hr className="w-9/10 my-3" />
      <h1 className="text-2xl w-3/4 font-semibold">Category Filter</h1>
      <div className="w-3/4 text-md">
        {distinct_categories.map((category, index) => (
          <Link
            to={`/?category=${category}`}
            key={index}
            className="my-2 flex items-center px-2 py-1 rounded-md hover:border capitalize"
          >
          <span style={{backgroundColor:color()}} className="w-[0.8vmax] h-[0.8vmax] rounded-full mr-2"></span>
            {category}
          </Link>
        ))}
      </div>
    </nav>
  );
}
