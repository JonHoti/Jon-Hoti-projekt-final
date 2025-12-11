import { Link } from "react-router-dom";
import { useProducts } from "../context/ProductsContext";

export default function Products() {
  const { products } = useProducts();

  // Grupi i produkteve sipas kategorisë
  const categories = products.reduce((acc, product) => {
    if (!acc[product.category]) acc[product.category] = [];
    acc[product.category].push(product);
    return acc;
  }, {});

  return (
    <div className="products-page">
      <h1>Produktet</h1>

      {/* Rendero çdo kategori me produktet e saj */}
      {Object.keys(categories).map((category) => (
        <div key={category} className="category-section">
          <h2 className="category-title">{category.toUpperCase()}</h2>

          <div className="product-grid">
            {categories[category].map((p) => (
              <Link to={`/product/${p.id}`} key={p.id} className="product-card">
                <img src={p.image} alt={p.title} />
                <h3>{p.title}</h3>
                <p>${p.price}</p>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

