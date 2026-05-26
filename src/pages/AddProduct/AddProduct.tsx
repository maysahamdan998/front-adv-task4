import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiService } from "../../services/api"; 
import "./AddProduct.css";

const AddProduct: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditMode = !!id;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  
  const [productImage, setProductImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
  if (isEditMode && id) {
    const fetchProductData = async () => {
      try {
        const response = await apiService.getProductById(id);
        
        // استخلاص كائن المنتج الحقيقي سواء كان في الطبقة الأولى أو مغلفاً داخل response.data
        const product = response?.data || response?.item || response;

        if (product) {
          setTitle(product.name || product.title || "");
          setPrice(product.price ? `${product.price}$` : "");
          setImagePreview(product.image_url || product.imageUrl || null);
        } else {
          setError("Product data structure is invalid.");
        }
      } catch (err: any) {
        console.error("Fetch error details:", err); // لطباعة تفاصيل الخطأ الحقيقية في الـ Console للـ Inspection
        setError("Failed to load product details for editing.");
      }
    };
    fetchProductData();
  }
}, [id, isEditMode]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setProductImage(file);
      setImagePreview(URL.createObjectURL(file)); 
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title || !price) {
      setError("Product Name and Price are required.");
      return;
    }

    // التنظيف البرمجي: حذف أي مسافات أو رمز $ من النص ليبقى الرقم النقي فقط
    const cleanedPrice = price.replace(/[^0-9.]/g, "");

    if (!cleanedPrice || isNaN(Number(cleanedPrice))) {
      setError("Please enter a valid price number.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("name", title);
      formData.append("price", cleanedPrice); // إرسال السعر النقي النظيف إلى السيرفر
      
      if (productImage) {
        formData.append("image", productImage);
      }

      if (isEditMode && id) {
        await apiService.updateProduct(id, formData);
      } else {
        await apiService.addProduct(formData);
      }

      navigate("/products");
    } catch (err: any) {
      setError(err.message || "Failed to save product. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fx-add-product-container">
      
      <div className="fx-form-header-row">
        <button type="button" className="fx-circle-back-btn" onClick={() => navigate("/products")}>
          ‹
        </button>
        <h2 className="fx-page-title">{isEditMode ? "EDIT ITEM" : "ADD NEW ITEM"}</h2>
      </div>
      
      {error && <div className="fx-auth-error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="fx-add-product-form">
        
        <div className="fx-form-left-side">
          <div className="fx-form-group">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter the product name"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          <div className="fx-form-group">
            <label>Price</label>
            <input
              type="text"
              placeholder="Enter the product price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              disabled={loading}
              required
            />
          </div>
        </div>

        <div className="fx-form-right-side">
          <label className="fx-upload-label">Image</label>
          
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleImageChange}
            style={{ display: "none" }}
          />

          <div className="fx-product-image-upload-card" onClick={triggerFileSelect}>
            {imagePreview ? (
              <div className="fx-preview-container">
                <img src={imagePreview} alt="Product Preview" className="fx-product-box-preview" />
                <div className="fx-image-change-overlay">Click to change image</div>
              </div>
            ) : (
              <div className="fx-upload-placeholder-content">
                <img src="/images/Upload icon.png" alt="" />
              </div>
            )}
          </div>
        </div>

        <div className="fx-form-submit-full-row">
          <button type="submit" className="fx-btn-submit-product" disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </button>
        </div>

      </form>
    </div>
  );
};

export default AddProduct;