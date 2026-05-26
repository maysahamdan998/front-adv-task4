import React from "react";
import { useNavigate } from "react-router-dom";
import "./ProductCard.css";

interface ProductCardProps {
  product: {
    id: string | number;
    title: string;
    price: string | number;
    imageUrl: string;
    addedAt?: string;
  };
  onDeleteClick: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onDeleteClick }) => {
  const navigate = useNavigate();

  return (
    <div className="fx-product-card" onClick={() => navigate(`/products/${product.id}`)}>
      <div className="fx-card-image-wrapper">
        <img 
          src={product.imageUrl || "/mobile.png"} 
          alt={product.title} 
          className="fx-product-img" 
          
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            if (target.src !== window.location.origin + "/images/mobile.png") {
              target.src = "/images/mobile.png";
            }
          }}
        />
      </div>


      <div className="fx-card-hover-overlay">
        <h4 className="fx-card-hover-title">{product.title}</h4>
        <div className="fx-overlay-actions">
          
          <button 
            type="button"
            className="fx-action-btn edit" 
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/products/edit/${product.id}`);
            }}
          >
            Edit
          </button>
          
          <button 
            type="button"
            className="fx-action-btn delete" 
            onClick={(e) => {
              e.stopPropagation();
              onDeleteClick();
            }}
          >
            delete
          </button>

        </div>
      </div>
    </div>
  );
};

export default ProductCard;