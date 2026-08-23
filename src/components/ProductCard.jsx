import { ArrowRightLeft, Heart, Share2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useStore } from "../controllers/StoreContext";
const money = (n) => `Rp ${n.toLocaleString("id-ID")}`;
export default function ProductCard({ product }) {
  const s = useStore();
  return (
    <article className="product-card">
      <div className="product-image">
        <Link to={`/product/${product.id}`}><img src={product.image} alt={product.name} /></Link>
        {product.badge && (
          <span className={product.badge === "New" ? "badge new" : "badge"}>
            {product.badge}
          </span>
        )}
        <div className="product-overlay">
          <button onClick={() => s.addToCart(product)}>Add to cart</button>
          <div>
            <span>
              <Share2 /> Share
            </span>
            <Link to="/comparison">
              <ArrowRightLeft /> Compare
            </Link>
            <button onClick={() => s.toggleWishlist(product)}>
              <Heart /> Like
            </button>
          </div>
        </div>
      </div>
      <div className="product-info">
        <Link to={`/product/${product.id}`}><h3>{product.name}</h3></Link>
        <p>{product.subtitle}</p>
        <div className="prices">
          <strong>{money(product.price)}</strong>
          {product.oldPrice && <del>{money(product.oldPrice)}</del>}
        </div>
      </div>
    </article>
  );
}
