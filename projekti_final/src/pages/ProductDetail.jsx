import { useParams } from "react-router-dom";
import { useProducts } from "../context/ProductsContext";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { products } = useProducts();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id == id);

  return (
    <div className="product-detail">
      <img src={product.image} width="300" />
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <h2>${product.price}</h2>

      <button onClick={() => addToCart(product)}>Add to cart</button>
    </div>
  );
}
        