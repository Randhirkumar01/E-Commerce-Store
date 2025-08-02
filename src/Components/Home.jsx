import { Link, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import { useContext, useEffect, useState } from "react";
import { ProductContext } from "../Utils/Context";
import Loading from "./Loading";
import axios from "../Utils/Axios";

export default function Home() {
  const [products] = useContext(ProductContext);
  const { search } = useLocation();
  const category = decodeURIComponent(search.split("=")[1]);

  const [filterProducts, setFilterProducts] = useState(null);

  /*----- Data called from API ----- */
  // const getCategory = async () => {
  //   try {
  //     const { data } = await axios.get(`/products/category/${category}`);
  //     setFilterProducts(data);
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };

  // useEffect(() => {
  //   if (!filterProducts || category == "undefined") setFilterProducts(products);
  //   if (category != "undefined") getCategory();
  // }, [category, products]);

  /*----- Data called from Local Storage ----- */
  useEffect(() => {
    if (!filterProducts || category == "undefined") setFilterProducts(products);
    if (category != "undefined") {
      setFilterProducts(products.filter((product) => product.category === category));
    }
  }, [category, products]);

  return products ? (
    <>
      <Navbar />
      <div
        className="h-full w-[80vmax] p-10 pt-[5%] flex flex-wrap gap-2.5
       overflow-y-auto overflow-x-hidden"
      >
        {filterProducts &&
          filterProducts.map((product, index) => (
            <Link
              to={`/products/${product.id}`}
              key={index}
              className="card p-4 border shadow-md rounded-md w-[19%] h-[22vmax]  flex flex-col
            justify-center items-center bg-white hover:scale-105 transition-all duration-300"
            >
              <div
                className="w-full h-3/4 bg-contain bg-no-repeat bg-center mb-2"
                style={{
                  backgroundImage: `url(${product.image})`
                }}
              ></div>
              <h1 className="hover:text-slate-700 w-full text-sm">
                {product.title}
              </h1>
            </Link>
          ))}
      </div>
    </>
  ) : (
    <Loading />
  );
}
