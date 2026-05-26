import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiService } from "../../services/api";
import "./ProductForm.css";

const ProductForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      apiService.getProductById(id).then(data => {
        setName(data.name || "");
        setPrice(data.price || "");
        setImagePreview(data.image_url || null);
      });
    }
  }, [id, isEditMode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    if (imageFile) formData.append("image", imageFile);

    try {
      if (isEditMode) await apiService.updateProduct(id, formData);
      else await apiService.addProduct(formData);
      navigate("/products");
    } catch (err) { alert("Error saving product"); }
    finally { setLoading(false); }
  };

  return (
    <div className="fx-add-item-container">
      <div className="fx-form-header">
        <button className="fx-circle-back" onClick={() => navigate("/products")}>
          <i className="fa-solid fa-chevron-left"></i>
          <img src="/images/Vector.png" alt="" />
        </button>
        <br />
        <h1 className="fx-page-title">ADD NEW ITEM</h1>
      </div>

      <form className="fx-item-form-grid" onSubmit={handleSubmit}>
        <div className="fx-form-left-side">
          <div className="fx-form-field">
            <label>Name</label>
            <input 
              type="text" 
              placeholder="Enter the product name" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
            />
          </div>
          <div className="fx-form-field">
            <label>Price</label>
            <input 
              type="number" 
              placeholder="Enter the product price" 
              value={price} 
              onChange={(e) => setPrice(e.target.value)} 
              required 
            />
          </div>
        </div>

        <div className="fx-form-right-side">
          <label className="fx-image-label">Image</label>
          <label htmlFor="file-upload" className="fx-upload-dropzone">
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="fx-preview-img" />
            ) : (
              <div className="fx-upload-placeholder">
                <div className="fx-cloud-icon-box">
                  <img src="/images/Upload icon.png" alt="" />
                  <i className="fa-solid fa-cloud-arrow-up"></i>
                </div>
              </div>
            )}
            <input 
              id="file-upload" 
              type="file" 
              hidden 
              onChange={(e) => {
                if(e.target.files?.[0]) {
                  setImageFile(e.target.files[0]);
                  setImagePreview(URL.createObjectURL(e.target.files[0]));
                }
              }} 
            />
          </label>
        </div>

        <div className="fx-form-footer">
          <button type="submit" className="fx-btn-save-item" disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;

