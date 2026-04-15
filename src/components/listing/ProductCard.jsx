import { Star } from "lucide-react";
import "../../css/components/listing/ProductCard.css";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-card-image-wrap">
        <img src={product.thumbnail} alt={product.title} className="product-card-image" />
      </div>

      <div className="product-card-body">
        <div className="product-card-category">{product.category}</div>
        <h3 className="product-card-title">{product.title}</h3>
        <p className="product-card-description">{product.description}</p>
        <div className="product-card-footer">
          <p className="product-card-price">${product.price.toFixed(2)}</p>
          <div className="product-card-rating">
            <Star size={13} fill="#f59e0b" stroke="#f59e0b" />
            <span>{product.rating.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
