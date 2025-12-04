import { createContext, useState, useContext } from "react";
import productsData from "../../data/products.json";

const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {
  const [products] = useState(productsData);

  return (
    <ProductsContext.Provider value={{ products }}>
      {children}
    </ProductsContext.Provider>
  );
};

export const useProducts = () => useContext(ProductsContext);
