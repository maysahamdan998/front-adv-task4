import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { apiService } from "../../services/api"; 
import "./SignUp.css";

const SignUp: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setImagePreview(URL.createObjectURL(file)); 
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click(); 
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("name", `${firstName} ${lastName}`);
      formData.append("email", email);
      formData.append("password", password);
      
      if (selectedFile) {
        formData.append("profileImage", selectedFile);
      }

      await apiService.register(formData);
      
      navigate("/signin");
    } catch (err: any) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fx-auth-gradient-bg">
      <div className="fx-auth-card fx-signup-card">
        <div className="fx-auth-logo">
          <span className="fx-logo-text">focal<span className="fx-logo-x">X</span></span>
        </div>

        <h2 className="fx-auth-title">SIGN UP</h2>
        <p className="fx-auth-subtitle">Fill in the following fields to create an account.</p>

        {error && <div className="fx-auth-error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="fx-auth-form">
          <div className="fx-input-row">
            <div className="fx-input-group">
              <label>Name</label>
              <input 
                type="text" 
                placeholder="First Name" 
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                disabled={loading}
                required 
              />
            </div>
            <div className="fx-input-group">
              <label style={{ opacity: 0 }}>Last Name</label>
              <input 
                type="text" 
                placeholder="Last Name" 
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                disabled={loading}
                required 
              />
            </div>
          </div>

          <div className="fx-input-group">
            <label>Email</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required 
            />
          </div>

          <div className="fx-input-row">
            <div className="fx-input-group">
              <label>Password</label>
              <input 
                type="password" 
                placeholder="Enter password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                required 
              />
            </div>
            <div className="fx-input-group">
              <label>Re-enter Password</label>
              <input 
                type="password" 
                placeholder="Re-enter your password" 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
                required 
              />
            </div>
          </div>

          <div className="fx-input-group">
            <label>Profile Image</label>
            <input 
              type="file" 
              accept="image/*" 
              ref={fileInputRef} 
              onChange={handleImageChange} 
              style={{ display: "none" }} 
            />
            <div className="fx-profile-upload-box" onClick={triggerFileSelect}>
              {imagePreview ? (
                <img src={imagePreview} alt="Profile Preview" className="fx-profile-preview-img" />
              ) : (
                <div className="fx-upload-icon-wrapper">
                  <div className="fx-cloud-icon">↑</div>
                </div>
              )}
            </div>
          </div>

          <button type="submit" className="fx-btn-auth-submit" disabled={loading}>
            {loading ? "Creating Account..." : "SIGN UP"}
          </button>
        </form>

        <p className="fx-auth-footer">
          Do you have an account? <span className="fx-auth-link" onClick={() => navigate("/signin")}>Sign in</span>
        </p>
      </div>
    </div>
  );
};

export default SignUp;