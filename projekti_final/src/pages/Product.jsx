import { Link } from "react-router-dom";
import { useProducts } from "../context/ProductsContext";

export default function Products() {
  const { products } = useProducts();

  return (
    <div className="products-page">
      <h1>Produktet</h1>
      <div className="product-grid">
        {products.map((p) => (
          <Link to={`/product/${p.id}`} key={p.id} className="product-card">
            <img src={p.image} />
            <h3>{p.title}</h3>
            <p>${p.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
