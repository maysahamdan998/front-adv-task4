import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiService } from "../../services/api";
import "./ProductDetails.css";

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imgSrc, setImgSrc] = useState<string>("");

  useEffect(() => {
    const fetchProductShow = async () => {
      if (!id) return;
      try {
        setLoading(true);
        setError(null);
        
        const response = await apiService.getProductById(id);
        
        if (response) {
          setProduct(response);
          setImgSrc(response.image_url || "https://via.placeholder.com/400x400.png?text=No+Image+Available");
        }
      } catch (err: any) {
        setError(err.message || "Failed to load product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProductShow();
  }, [id]);

  const formatDate = (dateString?: string) => {
    if (!dateString) return "Unknown Date";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString("en-GB", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  const handleImageError = () => {
    const DEFAULT_IMAGE = "https://via.placeholder.com/400x400.png?text=No+Image+Available";
    if (imgSrc !== DEFAULT_IMAGE) {
      setImgSrc(DEFAULT_IMAGE);
    }
  };

  if (loading) return <div className="fx-details-status">Loading product details...</div>;
  if (error) return <div className="fx-details-status fx-error-text">{error}</div>;
  if (!product) return <div className="fx-details-status">Product not found.</div>;

  return (
    <div className="fx-details-view-container">
      <button className="fx-details-circle-back" onClick={() => navigate("/products")}>
        ‹
      </button>

      <h1 className="fx-details-main-title">{product.name}</h1>

      <div className="fx-details-img-center-box">
        <img 
          src={imgSrc} 
          alt={product.name} 
          className="fx-details-center-img"
          onError={handleImageError}
        />
      </div>

      <div className="fx-details-bottom-row">
        <div className="fx-details-meta-item">
          <span className="fx-meta-label">Price:</span>
          <span className="fx-meta-value highlight">{product.price}$</span>
        </div>
        
        <div className="fx-details-meta-item">
          <span className="fx-meta-label">Added At:</span>
          <span className="fx-meta-value">{formatDate(product.created_at)}</span>
        </div>
      </div>

      <div className="fx-details-single-row">
        <div className="fx-details-meta-item">
          <span className="fx-meta-label">Updated At:</span>
          <span className="fx-meta-value">{formatDate(product.updated_at)}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;