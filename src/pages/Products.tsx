import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apiService } from "../services/api";
import ProductCard from "../components/ProductCard/ProductCard"; 
import DeleteModal from "../components/DeleteModal/DeleteModal";
import "./Products.css";

const DEFAULT_IMAGE = "/images/mobile.png";

const Products: React.FC = () => {
  const navigate = useNavigate();
  
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | number | null>(null);

  const fetchProductsData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await apiService.getProducts(currentPage, searchQuery);
      
      if (response) {
        setProducts(response.data || response || []);
        
        const calculatedPages = response.meta?.last_page || response.last_page || response.totalPages || 10;
        setTotalPages(calculatedPages); 
      }
    } catch (err: any) {
      setError(err.message || "Failed to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchProductsData();
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [currentPage, searchQuery]);

  const openDeleteConfirmation = (id: string | number) => {
    setSelectedProductId(id);
    setIsModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (selectedProductId) {
      try {
        await apiService.deleteProduct(selectedProductId);
        await fetchProductsData();
      } catch (err: any) {
        setError(err.message || "Failed to delete product.");
      } finally {
        setIsModalOpen(false);
        setSelectedProductId(null);
      }
    }
  };

  const renderPaginationButtons = () => {
    const pages = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, "...", totalPages);
      } 
      else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } 
      else {
        pages.push(1, "...", currentPage, "...", totalPages);
      }
    }

    return pages.map((page, index) => (
      <button
        key={index}
        className={`fx-pagin-btn ${currentPage === page ? "active" : ""} ${page === "..." ? "disabled" : ""}`}
        onClick={() => typeof page === "number" && setCurrentPage(page)}
        disabled={page === "..."}
      >
        {page}
      </button>
    ));
  };

  return (
    <div className="fx-products-page-container">
      
      <div className="fx-products-top-bar">
        <input
          type="text"
          className="fx-search-input"
          placeholder="Search for a product..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1); 
          }}
        />
        <br />
        <button className="fx-btn-add-new" onClick={() => navigate("/products/add")}>
          ADD NEW PRODUCT
        </button>
      </div>


      {loading ? (
        <div className="fx-status-message">Loading products from API...</div>
      ) : error ? (
        <div className="fx-status-message fx-error-text">{error}</div>
      ) : products.length === 0 ? (
        <div className="fx-status-message">No products found.</div>
      ) : (
        <div className="fx-products-grid">
          {products
            .slice((currentPage - 1) * 8, currentPage * 8) 
            .map((product) => (
              <ProductCard
                key={product.id}
                product={{
                  id: product.id,
                  title: product.name || "No Title",
                  price: product.price || "0",
                  imageUrl: product.image_url || DEFAULT_IMAGE,
                  addedAt: product.created_at || product.updated_at
                }}
                onDeleteClick={() => openDeleteConfirmation(product.id)}
              />
            ))}
        </div>
      )}

      {!loading && totalPages > 1 && (
        <div className="fx-pagination-wrapper">
          <button 
            className="fx-pagin-arrow" 
            disabled={currentPage === 1} 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          >
            ‹
          </button>
          
          <div className="fx-pagination-numbers">
            {renderPaginationButtons()}
          </div>

          <button 
            className="fx-pagin-arrow" 
            disabled={currentPage === totalPages} 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          >
            ›
          </button>
        </div>
      )}

      <DeleteModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default Products;