import axios from "./Axios";
import React, { createContext, useState, useEffect } from "react";

export const ProductContext = createContext();

export default function Context(props) {
  /*---- Getting data from local storage ---- */
  const [products, setProducts] = useState(JSON.parse(localStorage.getItem('products')) || null);

  
  /*---- Getting data from API ---- */
  // const [products, setProducts] = useState([]);

  // const getProducts = async () => {
  //   try {
  //     const { data } = await axios("/products");
  //       setProducts(data);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  // useEffect(() => {
  //   getProducts();
  // }, []);



  return (
    <ProductContext.Provider value={[products, setProducts]}>
      {props.children}
    </ProductContext.Provider>
  );
}
